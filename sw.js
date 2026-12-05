// spw.quest's shell, for a file host. A classic script (no import, no export).
// static/shell.js, written by the export, names what it keeps: the shell's
// version, the offline page, the files kept at install, the reader the guide
// pins, and the addresses whose bytes never change. This file changes only when
// its rules do; a new shell.js is enough to bring an installed app a new shell.
//
// - Install keeps the shell: the offline page, the faces, the manifest and its
//   icons, and the pinned reader, stored only after its SHA-256 matches the pin.
//   Install fails rather than keep a reader that does not match.
// - A page is network first. A good answer is kept under its address, with the
//   query and any .html dropped (a file host answers every query with the same
//   file, and the page's own script reads the query), and served from there
//   on a network failure or server error; a page never opened falls back to /offline.
// - A same-origin file is network first too, and kept after a good answer, so a
//   page opened online keeps its scripts offline. At an immutable address (the
//   faces, peer scripts, dated parser releases) a kept file answers first.
// - Anything else, another origin or a method other than GET, goes to the
//   network untouched.
// The page's own script registers this file and offers the reload when a new
// shell is waiting; "skip-waiting" is the only message it sends here.

importScripts("/static/shell.js");

const { version, offline, files, pinned, immutable } = self.SHELL;
const SHELL_CACHE = `spw-quest-shell-${version}`;
const PAGES_CACHE = "spw-quest-pages";
const HTML = { Accept: "text/html" };
const MATCH = { ignoreVary: true };

const hexOf = async (buffer) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", buffer)), (b) => b.toString(16).padStart(2, "0")).join("");
const isHtml = (response) => (response.headers.get("content-type") || "").startsWith("text/html");

/** Keep only what a cache can hold honestly: ok, same-origin, with a body. */
const storable = (response) => Boolean(response && response.ok && response.type === "basic" && response.body);

/** A host may redirect /offline.html to /offline; a kept copy must not carry that redirect into a navigation. */
const settled = async (response) => (response.redirected
  ? new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers: response.headers })
  : response);

/** The address a kept answer is filed under: no query, no fragment, and /x.html or /x/index.html read as /x or /x/. */
function keyOf(url) {
  let pathname = url.pathname;
  if (pathname.endsWith("/index.html")) pathname = pathname.slice(0, -"index.html".length);
  else if (pathname.endsWith(".html")) pathname = pathname.slice(0, -".html".length);
  return `${self.location.origin}${pathname}`;
}

async function keep(cacheName, key, response) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(key, await settled(response));
  } catch {
    // A full or refused cache leaves the answer unkept; the reader still has it.
  }
}

async function fetchShellFile(address, init = {}) {
  const response = await fetch(address, { cache: "no-cache", ...init });
  if (!response.ok) throw new Error(`spw.quest shell: ${address} answered ${response.status}`);
  return settled(response);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    const reader = await fetch(pinned.path, { cache: "no-store" });
    if (!reader.ok) throw new Error("spw.quest shell: the pinned reader did not load");
    const bytes = await reader.clone().arrayBuffer();
    if (bytes.byteLength !== pinned.bytes || (await hexOf(bytes)) !== pinned.sha256) {
      throw new Error("spw.quest shell: the file at the pinned address does not match the pin");
    }
    await shell.put(keyOf(new URL(pinned.path, self.location.origin)), await settled(reader));
    // /offline is the address; a host that only answers the file's own name still installs.
    const page = await fetchShellFile(offline, { headers: HTML }).catch(() => fetchShellFile(`${offline}.html`, { headers: HTML }));
    await shell.put(keyOf(new URL(offline, self.location.origin)), page);
    await Promise.all(files.map(async (file) => shell.put(keyOf(new URL(file, self.location.origin)), await fetchShellFile(file))));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Earlier shells, and older spw.quest caches this origin once kept.
    for (const name of await caches.keys()) {
      if (name.startsWith("spw-quest-") && name !== SHELL_CACHE && name !== PAGES_CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "skip-waiting") self.skipWaiting();
});

async function offlinePage() {
  const shell = await caches.open(SHELL_CACHE);
  return (await shell.match(keyOf(new URL(offline, self.location.origin)), MATCH))
    || new Response("spw.quest is offline, and this page was not saved.", { status: 503, headers: { "Content-Type": "text/plain; charset=UTF-8" } });
}

async function navigate(request, url, writes) {
  const key = keyOf(url);
  const saved = async () => {
    const pages = await caches.open(PAGES_CACHE);
    return (await pages.match(key, MATCH)) || (await caches.match(key, MATCH));
  };
  try {
    const response = await fetch(request);
    if (response.status >= 500) return (await saved()) || response;
    if (storable(response) && isHtml(response)) writes.push(keep(PAGES_CACHE, key, response.clone()));
    return response;
  } catch {
    return (await saved()) || offlinePage();
  }
}

async function shellFile(request, key, writes) {
  const hit = await caches.match(key, MATCH);
  if (hit) return hit;
  const response = await fetch(request);
  if (storable(response)) writes.push(keep(SHELL_CACHE, key, response.clone()));
  return response;
}

async function pinnedReader(request, key, writes) {
  const shell = await caches.open(SHELL_CACHE);
  const hit = await shell.match(key, MATCH);
  if (hit) return hit;
  const response = await fetch(request);
  if (!storable(response)) return response;
  const bytes = await response.clone().arrayBuffer();
  const sha256 = await hexOf(bytes);
  if (bytes.byteLength === pinned.bytes && sha256 === pinned.sha256) {
    writes.push(keep(SHELL_CACHE, key, response.clone()));
    return response;
  }
  self.clients.matchAll().then((clients) => {
    for (const client of clients) client.postMessage({ type: "pin-mismatch", release: pinned.release, sha256 });
  });
  return response;
}

async function file(request, url, writes) {
  // Assets with different queries are different requests; only page queries
  // are omitted from keys because this edition renders them in the browser.
  const key = `${url.origin}${url.pathname}${url.search}`;
  if (immutable.some((prefix) => url.pathname.startsWith(prefix))) {
    const hit = await caches.match(key, MATCH);
    if (hit) return hit;
  }
  try {
    const response = await fetch(request);
    if (storable(response)) writes.push(keep(PAGES_CACHE, key, response.clone()));
    return response;
  } catch (error) {
    const hit = await caches.match(key, MATCH);
    if (hit) return hit;
    throw error;
  }
}

const SHELL_KEYS = new Set([offline, ...files].map((address) => keyOf(new URL(address, self.location.origin))));

self.addEventListener("fetch", (event) => {
  const request = event.request;
  // Fail open: anything this shell does not name goes to the network untouched.
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const writes = [];
  const key = keyOf(url);
  const answer = request.mode === "navigate" ? navigate(request, url, writes)
    : !url.search && url.pathname === pinned.path ? pinnedReader(request, key, writes)
      : !url.search && SHELL_KEYS.has(key) ? shellFile(request, key, writes)
        : file(request, url, writes);
  event.respondWith(answer);
  event.waitUntil(answer.then(() => Promise.all(writes)).catch(() => {}));
});
