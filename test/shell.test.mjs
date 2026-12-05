// sw.js run in a sandbox with a cache store and a network made of this
// repository's files (scripts/resolve.mjs), so the shell's install, update and
// offline answers are checked without a browser. A browser check is still the
// proof for registration and the reload offer: see AGENTS.md.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { resolveAddress, typeOf } from "../scripts/resolve.mjs";

const root = fileURLToPath(new URL("../", import.meta.url)).replace(/\/$/, "");
const ORIGIN = "https://spw.quest";

class MemoryCache {
  entries = new Map();
  static key(request) {
    const url = new URL(typeof request === "string" ? request : request.url, ORIGIN);
    url.hash = "";
    return url.href;
  }
  async put(request, response) {
    this.entries.set(MemoryCache.key(request), { body: await response.arrayBuffer(), status: response.status, headers: [...response.headers] });
  }
  async match(request) {
    const kept = this.entries.get(MemoryCache.key(request));
    return kept ? new Response(kept.body.slice(0), { status: kept.status, headers: kept.headers }) : undefined;
  }
  async addAll() { throw new Error("the shell keeps files one by one"); }
}

/** A shell in a sandbox: its handlers, its caches, and a switch for the network. */
async function shell({ serve = null, existing = [] } = {}) {
  const stores = new Map(existing.map((name) => [name, new MemoryCache()]));
  const handlers = {};
  const messages = [];
  const state = { online: true, fetched: [], extended: 0 };
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new MemoryCache());
      return stores.get(name);
    },
    async keys() { return [...stores.keys()]; },
    async delete(name) { return stores.delete(name); },
    async match(request) {
      for (const store of stores.values()) {
        const hit = await store.match(request);
        if (hit) return hit;
      }
      return undefined;
    },
  };
  async function fetch(request) {
    const url = new URL(typeof request === "string" ? request : request.url, ORIGIN);
    state.fetched.push(url.pathname);
    if (!state.online) throw new TypeError("Failed to fetch");
    const custom = serve?.(url);
    const answer = custom || await resolveAddress(root, url.pathname);
    const response = answer instanceof Response ? answer
      : answer?.file ? new Response(await readFile(answer.file), { headers: { "Content-Type": typeOf(answer.file) } })
      : new Response("Not found", { status: 404 });
    Object.defineProperty(response, "type", { value: "basic" });
    return response;
  }
  const self = {
    location: new URL(`${ORIGIN}/sw.js`),
    addEventListener(type, handler) { handlers[type] = handler; },
    clients: { claim: async () => {}, matchAll: async () => [{ postMessage: (data) => messages.push(data) }] },
    skipWaiting: () => { state.skipped = true; },
  };
  const context = vm.createContext({ self, caches, fetch, crypto: globalThis.crypto, Response, Request, URL, Headers, Uint8Array, Array, Promise, console });
  context.importScripts = (address) => vm.runInContext(readFileSync(address), context);
  const sources = { "/static/shell.js": await readFile(path.join(root, "static/shell.js"), "utf8") };
  function readFileSync(address) {
    if (!(address in sources)) throw new Error(`importScripts ${address} is not part of the shell`);
    return sources[address];
  }
  vm.runInContext(await readFile(path.join(root, "sw.js"), "utf8"), context);

  const extend = async (type, extra = {}) => {
    let done;
    handlers[type]({ ...extra, waitUntil(promise) { done = promise; } });
    await done;
  };
  const request = async (address, { navigate = false, method = "GET" } = {}) => {
    const url = new URL(address, ORIGIN);
    let answer = null;
    const waits = [];
    handlers.fetch({ request: { url: url.href, method, mode: navigate ? "navigate" : "cors", headers: new Headers() }, respondWith(promise) { answer = promise; }, waitUntil(promise) { state.extended += 1; waits.push(promise); } });
    if (!answer) return "network";
    const response = await answer;
    await Promise.all(waits);
    return response;
  };
  return { state, stores, messages, install: () => extend("install"), activate: () => extend("activate"), request, message: (data) => handlers.message({ data }), context };
}

const SHELL = JSON.parse((await readFile(path.join(root, "static/shell.js"), "utf8")).replace(/^[\s\S]*?self\.SHELL = /, "").replace(/;\s*$/, ""));

test("install keeps the offline page, faces, manifest, icons and the pinned reader", async () => {
  const sw = await shell();
  await sw.install();
  const kept = sw.stores.get(`spw-quest-shell-${SHELL.version}`);
  assert.ok(kept, "the shell's cache is named for its version");
  for (const address of [SHELL.offline, ...SHELL.files, SHELL.pinned.path]) {
    assert.ok(await kept.match(address), `${address} is kept at install`);
  }
});

test("install fails rather than keep a reader that does not match its pin", async () => {
  const sw = await shell({ serve: (url) => (url.pathname === SHELL.pinned.path ? new Response("tampered") : null) });
  await assert.rejects(sw.install(), /does not match the pin/);
});

test("activate clears earlier shells and any older spw.quest caches, and keeps saved pages", async () => {
  const sw = await shell({ existing: ["spw-quest-shell-v4", "spw-quest-pages-v4", "spw-quest-pages", "another-site"] });
  await sw.install();
  await sw.activate();
  assert.deepEqual([...sw.stores.keys()].sort(), ["another-site", "spw-quest-pages", `spw-quest-shell-${SHELL.version}`].sort());
});

test("a page opened online opens again offline, whatever its query", async () => {
  const sw = await shell();
  await sw.install();
  await sw.activate();
  const online = await sw.request("/learn", { navigate: true });
  assert.equal(online.status, 200);
  await new Promise((resolve) => setTimeout(resolve, 10)); // the page is kept after it is answered
  sw.state.online = false;
  const offline = await sw.request("/learn?word=lantern", { navigate: true });
  assert.equal(offline.status, 200);
  assert.match(await offline.text(), /<title>[^<]*learn/i);
  const asFile = await sw.request("/learn.html", { navigate: true });
  assert.match(await asFile.text(), /<title>[^<]*learn/i, "/learn.html and /learn are one page");
});

test("a server error falls back to a kept page without caching the error", async () => {
  let failing = false;
  const sw = await shell({ serve: (url) => failing && url.pathname === "/learn" ? new Response("Unavailable", { status: 503 }) : null });
  await sw.install();
  assert.equal((await sw.request("/learn", { navigate: true })).status, 200);
  failing = true;
  const answer = await sw.request("/learn?word=lantern", { navigate: true });
  assert.equal(answer.status, 200);
  assert.match(await answer.text(), /<title>[^<]*learn/i);
  assert.ok(sw.state.extended > 0, "cache writes extend the fetch event");
});

test("non-navigation query variants keep separate responses", async () => {
  const sw = await shell({ serve: (url) => url.pathname === "/custom.json" ? new Response(url.search, { headers: { "Content-Type": "application/json" } }) : null });
  await sw.install();
  assert.equal(await (await sw.request("/custom.json?version=one")).text(), "?version=one");
  assert.equal(await (await sw.request("/custom.json?version=two")).text(), "?version=two");
  sw.state.online = false;
  assert.equal(await (await sw.request("/custom.json?version=one")).text(), "?version=one");
  assert.equal(await (await sw.request("/custom.json?version=two")).text(), "?version=two");
});

test("a page never opened falls back to the offline page", async () => {
  const sw = await shell();
  await sw.install();
  sw.state.online = false;
  const answer = await sw.request("/pivot", { navigate: true });
  assert.match(await answer.text(), /Offline, and this page was not saved/);
});

test("a page's scripts opened online answer offline, and immutable files answer from the cache first", async () => {
  const sw = await shell();
  await sw.install();
  await sw.request("/static/browser.js");
  await sw.request("/static/engine.js");
  await new Promise((resolve) => setTimeout(resolve, 10));
  sw.state.online = false;
  assert.equal((await sw.request("/static/engine.js")).status, 200);
  sw.state.online = true;
  sw.state.fetched.length = 0;
  const face = SHELL.files.find((file) => file.startsWith("/fonts/"));
  assert.equal((await sw.request(face)).status, 200);
  assert.ok(!sw.state.fetched.includes(face), "a kept face is not fetched again");
});

test("other origins and other methods go to the network untouched", async () => {
  const sw = await shell();
  assert.equal(await sw.request("https://factshift.center/?spw=x", { navigate: true }), "network");
  assert.equal(await sw.request("/build", { method: "POST" }), "network");
});

test("the reload offer's message moves a waiting shell in", async () => {
  const sw = await shell();
  sw.message({ type: "skip-waiting" });
  assert.equal(sw.state.skipped, true);
});
