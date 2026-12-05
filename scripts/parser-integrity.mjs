#!/usr/bin/env node
// Check the workbench's published release contract against the files on disk.
// This reads only the edition; it does not need or inspect a workbench checkout.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NAME = /^\d{4}\.\d{2}\.\d{2}(?:-patch\.[1-9]\d*)?$/;
const FILE = /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/;
const digest = (algorithm, bytes, encoding) => createHash(algorithm).update(bytes).digest(encoding);

export async function verifyParserReleases(root = DEFAULT_ROOT) {
  const errors = [];
  const releases = [];
  const read = async (rel) => {
    try { return await readFile(path.join(root, rel)); }
    catch { errors.push(`${rel}: missing or unreadable`); return null; }
  };
  const json = async (rel) => {
    const bytes = await read(rel);
    if (!bytes) return null;
    try { return JSON.parse(bytes.toString("utf8")); }
    catch { errors.push(`${rel}: invalid JSON`); return null; }
  };
  const index = await json("parser/index.json");
  if (index?.schema !== "spw.parser-index/2" || !Array.isArray(index?.releases) || !index.releases.length) {
    errors.push("parser/index.json: expected a nonempty spw.parser-index/2 release list");
    return { ok: false, releases, errors };
  }
  const seen = new Set();
  for (const release of index.releases) {
    const name = release?.name;
    if (typeof name !== "string" || !NAME.test(name) || seen.has(name)) {
      errors.push(`parser/index.json: invalid or duplicate release ${String(name)}`);
      continue;
    }
    seen.add(name);
    const prefix = `parser/${name}`;
    const manifest = await json(`${prefix}/manifest.json`);
    if (!manifest) continue;
    if (manifest.schema !== "spw.parser-release/2" || manifest.name !== name) errors.push(`${prefix}: manifest identity does not match the index`);
    if (!/^[0-9a-f]{40}$/.test(manifest.workbench?.revision ?? "") || manifest.workbench?.revision !== release.revision) {
      errors.push(`${prefix}: workbench revision does not match the index`);
    }
    if (!Array.isArray(manifest.files) || !manifest.files.length) {
      errors.push(`${prefix}: manifest has no files`);
      continue;
    }
    const entries = new Map();
    const hashes = new Map();
    for (const item of manifest.files) {
      if (typeof item?.path !== "string" || !FILE.test(item.path) || entries.has(item.path)) {
        errors.push(`${prefix}: invalid or duplicate file ${String(item?.path)}`);
        continue;
      }
      entries.set(item.path, item);
      const bytes = await read(`${prefix}/${item.path}`);
      if (!bytes) continue;
      const sha256 = digest("sha256", bytes, "hex");
      const integrity = `sha384-${digest("sha384", bytes, "base64")}`;
      hashes.set(item.path, sha256);
      if (bytes.length !== item.bytes) errors.push(`${prefix}/${item.path}: byte count differs from manifest`);
      if (sha256 !== item.sha256) errors.push(`${prefix}/${item.path}: SHA-256 differs from manifest`);
      if (integrity !== item.integrity) errors.push(`${prefix}/${item.path}: integrity differs from manifest`);
    }
    for (const item of entries.values()) {
      if (item.alias && (!entries.has(item.alias) || hashes.get(item.path) !== hashes.get(item.alias))) {
        errors.push(`${prefix}/${item.path}: alias does not match ${item.alias}`);
      }
    }
    if (!entries.has(manifest.default?.path)) errors.push(`${prefix}: default parser is not listed`);
    releases.push({ name, revision: manifest.workbench?.revision ?? "", grammar: manifest.grammar ?? "", files: entries.size });
  }
  const latest = await read("parser/latest.js");
  const latestName = index.releases[0]?.name;
  if (latest && NAME.test(latestName ?? "")) {
    const original = await read(`parser/${latestName}/parser.js`);
    if (original && !latest.equals(original)) errors.push("parser/latest.js: does not match the first indexed release");
  }
  const shell = await read("static/shell.js");
  let pinned;
  if (shell) {
    try {
      const match = /^\s*(?:\/\/[^\n]*\n\s*)*self\.SHELL\s*=\s*([\s\S]*?)\s*;\s*$/.exec(shell.toString("utf8"));
      pinned = JSON.parse(match?.[1] ?? "").pinned;
    } catch { errors.push("static/shell.js: cannot read the pinned release"); }
  }
  if (shell && !pinned && !errors.includes("static/shell.js: cannot read the pinned release")) errors.push("static/shell.js: pinned reader is missing");
  if (pinned) {
    const release = releases.find((item) => item.name === pinned.release);
    if (!release || pinned.path !== `/parser/${pinned.release}/reader.min.js`) {
      errors.push("static/shell.js: pinned reader does not name an indexed release");
    } else {
      const bytes = await read(pinned.path.slice(1));
      if (bytes && (bytes.length !== pinned.bytes || digest("sha256", bytes, "hex") !== pinned.sha256)) {
        errors.push("static/shell.js: pinned reader bytes or SHA-256 differ");
      }
    }
  }
  return { ok: errors.length === 0, releases, pinned: pinned?.release ?? null, errors };
}

/** Optional read-only comparison; a different checkout revision is not a failed release. */
export function compareWorkbench(directory, releases) {
  const git = (...args) => spawnSync("git", ["-C", directory, ...args], { encoding: "utf8" });
  const head = git("rev-parse", "--verify", "HEAD");
  const status = git("status", "--porcelain");
  if (head.status !== 0 || status.status !== 0) throw new Error("Could not read the workbench checkout.");
  const revision = head.stdout.trim();
  const comparisons = releases.map((release) => {
    if (!/^[0-9a-f]{40}$/.test(release.revision)) return { release: release.name, relation: "invalid-revision" };
    if (release.revision === revision) return { release: release.name, relation: "current" };
    if (git("cat-file", "-e", `${release.revision}^{commit}`).status !== 0) return { release: release.name, relation: "not-in-checkout" };
    const ancestor = git("merge-base", "--is-ancestor", release.revision, revision);
    return { release: release.name, relation: ancestor.status === 0 ? "ancestor" : ancestor.status === 1 ? "different-history" : "unknown" };
  });
  return { revision, dirty: Boolean(status.stdout.trim()), comparisons };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const result = await verifyParserReleases();
  const flag = process.argv.indexOf("--workbench");
  if (flag !== -1) {
    const directory = process.argv[flag + 1];
    if (!directory || directory.startsWith("--")) { result.errors.push("--workbench needs a checkout path"); result.ok = false; }
    else {
      try { result.workbench = compareWorkbench(directory, result.releases); }
      catch (error) { result.errors.push(error.message); result.ok = false; }
    }
  }
  if (process.argv.includes("--json")) console.log(JSON.stringify(result, null, 2));
  else {
    for (const release of result.releases) console.log(`${release.name} · grammar ${release.grammar} · workbench ${release.revision.slice(0, 12)} · ${release.files} files${release.name === result.pinned ? " · pinned" : ""}`);
    if (result.workbench) {
      console.log(`Checkout ${result.workbench.revision.slice(0, 12)} · ${result.workbench.dirty ? "uncommitted changes" : "clean"}`);
      for (const item of result.workbench.comparisons) console.log(`  ${item.release} · ${item.relation}`);
    }
    for (const error of result.errors) console.error(`✗ ${error}`);
    console.log(result.ok ? "Parser releases match their workbench manifests." : "Parser release verification failed.");
  }
  if (!result.ok) process.exitCode = 1;
}
