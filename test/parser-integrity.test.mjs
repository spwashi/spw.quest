import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compareWorkbench, verifyParserReleases } from "../scripts/parser-integrity.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sha = (kind, bytes, encoding) => createHash(kind).update(bytes).digest(encoding);

test("every published parser matches the workbench release manifest and the shell pin", async () => {
  const result = await verifyParserReleases(repo);
  assert.deepEqual(result.errors, []);
  assert.ok(result.ok && result.releases.length);
  assert.ok(result.releases.some((entry) => entry.name === result.pinned));
});

test("a changed bundle, mismatched revision and bad alias are reported", async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "quest-parser-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const name = "2026.11.13", revision = "a".repeat(40), bytes = Buffer.from("parser");
  await mkdir(path.join(root, "parser", name), { recursive: true });
  await mkdir(path.join(root, "static"), { recursive: true });
  const entry = (file, extra = {}) => ({
    path: file, bytes: bytes.length, sha256: sha("sha256", bytes, "hex"),
    integrity: `sha384-${sha("sha384", bytes, "base64")}`, ...extra,
  });
  const manifest = {
    schema: "spw.parser-release/2", name, workbench: { revision }, grammar: "0.3.0",
    default: { path: "parser.js" }, files: [entry("reader.min.js"), entry("full.min.js"), entry("parser.js", { alias: "full.min.js" })],
  };
  await writeFile(path.join(root, "parser/index.json"), JSON.stringify({ schema: "spw.parser-index/2", releases: [{ name, revision }] }));
  await writeFile(path.join(root, "parser", name, "manifest.json"), JSON.stringify(manifest));
  for (const file of ["reader.min.js", "full.min.js", "parser.js"]) await writeFile(path.join(root, "parser", name, file), bytes);
  await writeFile(path.join(root, "parser/latest.js"), bytes);
  await writeFile(path.join(root, "static/shell.js"), `self.SHELL = ${JSON.stringify({ pinned: { release: name, path: `/parser/${name}/reader.min.js`, sha256: sha("sha256", bytes, "hex"), bytes: bytes.length } })};`);
  assert.equal((await verifyParserReleases(root)).ok, true);
  await writeFile(path.join(root, "parser", name, "parser.js"), "changed");
  const result = await verifyParserReleases(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("SHA-256")));
  assert.ok(result.errors.some((error) => error.includes("alias does not match")));
  assert.ok(result.errors.some((error) => error.includes("latest.js")));
  manifest.workbench.revision = "b".repeat(40);
  await writeFile(path.join(root, "parser", name, "manifest.json"), JSON.stringify(manifest));
  assert.ok((await verifyParserReleases(root)).errors.some((error) => error.includes("revision does not match")));
});

test("an optional checkout comparison distinguishes ancestry and uncommitted work", async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "quest-workbench-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  git("init", "-q");
  await writeFile(path.join(dir, "one"), "first");
  git("add", "one");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "first");
  const first = git("rev-parse", "HEAD");
  await writeFile(path.join(dir, "one"), "second");
  git("add", "one");
  git("-c", "user.name=Test", "-c", "user.email=test@example.invalid", "commit", "-qm", "second");
  const head = git("rev-parse", "HEAD");
  await writeFile(path.join(dir, "one"), "uncommitted");
  const result = compareWorkbench(dir, [
    { name: "old", revision: first }, { name: "now", revision: head }, { name: "other", revision: "0".repeat(40) },
  ]);
  assert.equal(result.revision, head);
  assert.equal(result.dirty, true);
  assert.deepEqual(result.comparisons.map((entry) => entry.relation), ["ancestor", "current", "not-in-checkout"]);
});
