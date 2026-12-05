// How a file host answers an address in this repository. The preview server
// serves by this rule and the tests check every link with it:
//   /           index.html
//   /learn      learn.html (a slashless room is <room>.html)
//   /shelf/     shelf/index.html (a slashed page is <dir>/index.html)
//   /shelf      a redirect to /shelf/
//   /init       init (a file answers its own name first)
// The query never changes the file; the page's own script reads it.
import { stat } from "node:fs/promises";
import path from "node:path";

const TYPES = {
  ".html": "text/html; charset=UTF-8",
  ".js": "text/javascript; charset=UTF-8",
  ".json": "application/json; charset=UTF-8",
  ".map": "application/json; charset=UTF-8",
  ".webmanifest": "application/manifest+json; charset=UTF-8",
  ".md": "text/markdown; charset=UTF-8",
  ".txt": "text/plain; charset=UTF-8",
  ".xml": "application/xml; charset=UTF-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

/** A file's media type; an extensionless answer such as /init is plain text. */
export const typeOf = (file) => TYPES[path.extname(file)] || "text/plain; charset=UTF-8";

const isFile = async (file) => Boolean((await stat(file).catch(() => null))?.isFile());

/** What answers pathname under root: { file }, { redirect }, or null for a 404. */
export async function resolveAddress(root, pathname) {
  let address;
  try {
    address = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (!address.startsWith("/") || address.includes("\0")) return null;
  // Dot-paths (.git and the like) are never part of the site.
  if (address.split("/").some((part) => part.startsWith(".") && part !== ".well-known")) return null;
  const full = path.join(root, address);
  if (full !== root && !full.startsWith(`${root}${path.sep}`)) return null;
  if (address.endsWith("/")) {
    const index = path.join(full, "index.html");
    return (await isFile(index)) ? { file: index } : null;
  }
  if (await isFile(full)) return { file: full };
  if (await isFile(`${full}.html`)) return { file: `${full}.html` };
  if (await isFile(path.join(full, "index.html"))) return { redirect: `${address}/` };
  return null;
}
