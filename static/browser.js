import { buildFrom, buildSurface, formatScript, focusLines, safeName, stepSurface, withWord, carriedWord, STEPS } from "./engine.js";

const STEP_NAMES = new Set(["write", "act", "hold", "name", "point", "ask", "grow"]);
// A file host may answer /build as /build.html or /read/steps/act as …/act.html; read every form as the address.
const path = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "").replace(/\/+$/, "") || "/";
const params = new URLSearchParams(location.search);

// The old panel addresses remain useful on a file host: each one has its own page.
if (path === "/read" && STEP_NAMES.has(params.get("step"))) {
  const step = params.get("step");
  params.delete("step");
  location.replace(`/read/steps/${step}${params.size ? `?${params}` : ""}${location.hash}`);
}
const stepName = path.match(/^\/read\/steps\/([a-z]+)$/)?.[1];
if (STEP_NAMES.has(stepName) && (params.has("line") || params.has("word"))) {
  const index = STEPS.findIndex((step) => step.id === stepName);
  const word = carriedWord(params.get("word"));
  const step = withWord(STEPS[index], word);
  const line = (params.has("line") ? params.get("line") : step.try).slice(0, 400);
  const template = document.createElement("template");
  template.innerHTML = stepSurface(step, { index, line, heading: "h1", word });
  const section = document.querySelector(`section.step#${stepName}`);
  if (section) section.replaceWith(template.content.firstElementChild);
}
if (path === "/card" && params.has("line")) {
  const { cardReading, renderCard } = await import("./card-engine.js");
  const next = new DOMParser().parseFromString(renderCard(cardReading(params.get("line"))), "text/html");
  const main = document.querySelector("main");
  if (main && next.querySelector("main")) main.replaceChildren(...next.querySelector("main").childNodes);
}
if (path === "/learn" && params.has("word")) {
  const word = carriedWord(params.get("word"));
  if (word) for (const item of STEPS) {
    const field = document.querySelector(`#form-${item.id} textarea[name="line"]`);
    if (!field) continue;
    field.value = withWord(item, word).try;
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

function asFragment(text) {
  let binary = "";
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function download(text, filename) {
  const url = URL.createObjectURL(new Blob([text && !text.endsWith("\n") ? `${text}\n` : text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = safeName(filename);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function refreshApart(text, filename, at) {
  const values = new URLSearchParams({ script: text, filename });
  const focused = focusLines(text).indexOf(Number(at) - 1);
  if (focused >= 0) values.set("line", String(focused + 1));
  const state = buildFrom(values);
  const template = document.createElement("template");
  template.innerHTML = buildSurface(state.slots, state.script, state.filename, state);
  const current = document.querySelector("#build .apart");
  const replacement = template.content.querySelector(".apart");
  if (current && replacement) current.replaceWith(replacement);
}

const form = document.querySelector("form[data-file]");
const field = form?.querySelector('textarea[name="script"]');
const filename = form?.querySelector('input[name="filename"]');
if (form && field && filename) {
  if (path === "/build") {
    // Existing inline code opens #spw64 before this module runs. Query links
    // use the same parser/slot logic as the editor, entirely in the browser.
    if (params.has("script") || params.has("kind") || ["word", "mark", "concept", "scene", "mode", "definition"].some((key) => params.has(key))) {
      const state = buildFrom(params);
      field.value = state.script;
      filename.value = state.filename;
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
    refreshApart(field.value, filename.value, form.elements.at?.value);
  }
  form.addEventListener("submit", (event) => {
    const action = event.submitter?.value || "read";
    if (!["read", "format", "download"].includes(action)) return;
    event.preventDefault();
    if (action === "download") { download(field.value, filename.value); return; }
    if (path !== "/build") {
      location.href = `/build#spw64=${asFragment(field.value)}`;
      return;
    }
    if (action === "format") {
      field.value = formatScript(field.value);
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
    refreshApart(field.value, filename.value, form.elements.at?.value);
    document.querySelector("#apart")?.scrollIntoView({ block: "start" });
  }, true);
}

// A static host cannot issue a per-request redirect; do the line handoff on
// this small page without sending the expression to a server endpoint.
if (path === "/canvas") {
  let line = params.get("line") || "";
  if (!line && params.has("s")) {
    try {
      const data = await (await fetch("/specimens.json")).json();
      line = data.specimens?.find((item) => item.id === params.get("s"))?.line || "";
    } catch { /* the page retains its explanation when the shelf is unavailable */ }
  }
  if (line && line.length <= 400) location.replace(`https://factshift.center/?spw=${encodeURIComponent(line)}`);
}
