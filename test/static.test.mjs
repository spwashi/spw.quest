import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildFrom, buildSurface, formatScript, focusLines, stepSurface, STEPS } from "../static/engine.js";
import { resolveAddress } from "../scripts/resolve.mjs";

const root = fileURLToPath(new URL("../", import.meta.url)).replace(/\/$/, "");
const read = (name) => readFile(path.join(root, name), "utf8");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const files = async (dir = root) => (await Promise.all((await readdir(dir, { withFileTypes: true }))
  .filter((entry) => !entry.name.startsWith(".") && entry.name !== "node_modules")
  .map(async (entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? files(full) : [path.relative(root, full)];
  }))).flat();
const edition = JSON.parse(await read("edition.json"));
const ROOMS = ["/", "/learn", "/build", "/install", "/offline", "/read", "/card", "/canvas", "/specimens", "/constructs", "/pivot", "/physics", "/embed", "/shelf/", "/shelf/plans/", "/forms/", "/arcs/", "/bench/", "/parser/"];

test("every generated file matches edition.json; hand edits belong at the source", async () => {
  const listed = Object.keys(edition.files);
  assert.ok(listed.length > 50, "edition.json lists the generated files");
  for (const file of listed) {
    const bytes = await readFile(path.join(root, file)).catch(() => null);
    assert.ok(bytes, `${file} is listed in edition.json but missing`);
    assert.equal(sha256(bytes), edition.files[file], `${file} differs from the export; change it in spwashi.com and export again`);
  }
});

test("the files this repository owns are not generated", () => {
  for (const owned of ["README.md", "AGENTS.md", "LICENSE", "NOTICE.md", "sw.js", "canvas.html", "static/browser.js", "static/example.js", "scripts/serve.mjs", "scripts/resolve.mjs", "package.json"]) {
    assert.ok(!(owned in edition.files), `${owned} is owned here, yet the export lists it`);
  }
});

test(".gitattributes marks exactly the generated files as generated", { skip: !existsSync(path.join(root, ".git")) && "not a git checkout" }, async () => {
  const owned = (await files()).filter((file) => !(file in edition.files) && file !== "edition.json");
  const generated = (list) => new Set(execFileSync("git", ["check-attr", "linguist-generated", "--", ...list], { cwd: root, encoding: "utf8" })
    .split("\n").filter((line) => line.endsWith(": set")).map((line) => line.slice(0, line.indexOf(": linguist-generated"))));
  const marked = generated([...Object.keys(edition.files), "edition.json"]);
  assert.deepEqual([...Object.keys(edition.files), "edition.json"].filter((file) => !marked.has(file)), [], "a generated file is not marked");
  assert.deepEqual([...generated(owned)], [], "a file this repository owns is marked generated");
});

test("each room and reading panel answers at its address", async () => {
  for (const address of [...ROOMS, ...STEPS.map((step) => `/read/steps/${step.id}`)]) {
    const answer = await resolveAddress(root, address);
    assert.ok(answer?.file, `${address} has no file`);
    assert.match(await readFile(answer.file, "utf8"), /<!doctype html>/i, address);
  }
  for (const step of STEPS) assert.match(await read(`read/steps/${step.id}.html`), new RegExp(`id="${step.id}"`));
  assert.deepEqual(await resolveAddress(root, "/shelf"), { redirect: "/shelf/" });
});

test("every root-relative link, source and form action on a page has a file", async () => {
  const missing = [];
  for (const file of (await files()).filter((name) => name.endsWith(".html"))) {
    const html = await read(file);
    for (const [, value] of html.matchAll(/\s(?:href|src|action)="(\/(?!\/)[^"]*)"/g)) {
      const { pathname } = new URL(value.replace(/&amp;/g, "&"), "https://spw.quest");
      if (!(await resolveAddress(root, pathname))) missing.push(`${file} → ${pathname}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("pages that read their query carry the adapter; the guide opens examples before the note boots", async () => {
  for (const file of ["index.html", "learn.html", "build.html", "read.html", "card.html", "canvas.html", ...STEPS.map((step) => `read/steps/${step.id}.html`)]) {
    assert.match(await read(file), /<script type="module" src="\/static\/browser\.js"><\/script>/, file);
  }
  const guide = await read("index.html");
  assert.ok(guide.indexOf('src="/static/example.js"') < guide.indexOf("(function noteBoot"), "the example opens before the note boots");
});

test("every page but the framed card prefetches a room the reader rests on, and never prerenders", async () => {
  for (const file of (await files()).filter((name) => name.endsWith(".html") && name !== "canvas.html")) {
    const rules = (await read(file)).match(/<script type="speculationrules">([^<]*)<\/script>/);
    if (file === "embed.html") { assert.equal(rules, null, file); continue; }
    assert.ok(rules, `${file} has no speculation rules`);
    const parsed = JSON.parse(rules[1]);
    assert.deepEqual(Object.keys(parsed), ["prefetch"], `${file} speculates only by prefetch`);
    assert.equal(parsed.prefetch[0].eagerness, "moderate", file);
  }
});

test("the editor reconstructs a shared script and a changed slot without a request", () => {
  const state = buildFrom(new URLSearchParams({ script: "?tree[small]{leaves}", mode: "large" }));
  assert.equal(state.script, "?tree[large]{leaves}");
  assert.match(buildSurface(state.slots, state.script, state.filename, state), /\?tree\[large\]\{leaves\}/);
  assert.ok(focusLines(state.script).length);
  assert.match(formatScript("!hello  [world]"), /!hello\[world\]/);
});

test("a reading panel uses the line supplied by its address", () => {
  const step = STEPS.find((item) => item.id === "act");
  const html = stepSurface(step, { index: STEPS.indexOf(step), line: "?tree", heading: "h1" });
  assert.match(html, /\?tree/);
  assert.match(html, /id="reading-act"/);
});

test("the indexed releases and latest parser are present with matching bytes", async () => {
  const index = JSON.parse(await read("parser/index.json"));
  assert.ok(index.releases.length);
  for (const { name } of index.releases) {
    const manifest = JSON.parse(await read(`parser/${name}/manifest.json`));
    assert.equal(manifest.name, name);
    assert.match(await read(`parser/${name}/index.html`), /<!doctype html>/i);
  }
  assert.equal(sha256(await readFile(path.join(root, "parser/latest.js"))), sha256(await readFile(path.join(root, "parser", index.releases[0].name, "parser.js"))));
});

test("the site ships no deployment implementation and no unpublished parser release", async () => {
  const all = await files();
  assert.ok(!all.some((name) => /(^|\/)(wrangler\.jsonc?|src\/index\.js|\.wrangler|_headers)(\/|$)/.test(name)));
  assert.ok(!all.some((name) => /-pre\./.test(name) || name.endsWith("prereleases.json")));
  assert.doesNotMatch(await read("parser/index.html"), /prerelease/i);
});

test("the adapter opens query scripts and handles Format locally", async () => {
  const previous = { document: globalThis.document, location: globalThis.location };
  const listeners = {};
  const field = { value: "initial", dispatchEvent() {} };
  const filename = { value: "initial.spw" };
  const form = {
    elements: {},
    querySelector(selector) { return selector.startsWith("textarea") ? field : filename; },
    addEventListener(type, callback) { listeners[type] = callback; },
  };
  // A host may answer /build as /build.html; the adapter reads both as /build.
  globalThis.location = { pathname: "/build.html", search: "?script=%3Ftree%5Bsmall%5D&mode=large", hash: "" };
  globalThis.document = {
    querySelector(selector) {
      if (selector === "form[data-file]") return form;
      if (selector === "#build .apart") return { replaceWith() {} };
      if (selector === "#apart") return { scrollIntoView() {} };
      return null;
    },
    createElement(tag) {
      assert.equal(tag, "template");
      return { innerHTML: "", content: { querySelector() { return {}; } } };
    },
  };
  try {
    await import("../static/browser.js");
    assert.equal(field.value, "?tree[large]");
    field.value = "!hello  [world]";
    let prevented = false;
    listeners.submit({ submitter: { value: "format" }, preventDefault() { prevented = true; } });
    assert.ok(prevented);
    assert.equal(field.value, "!hello[world]\n");
  } finally {
    globalThis.document = previous.document;
    globalThis.location = previous.location;
  }
});
