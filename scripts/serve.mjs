// A local preview of the edition, answering each address the way a file host
// does (scripts/resolve.mjs). No dependencies; every answer is sent no-cache so
// an edit shows on the next load, and the service worker can be watched updating.
//   npm run serve              http://127.0.0.1:8000/
//   npm run serve -- --port 8123
import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { resolveAddress, typeOf } from "./resolve.mjs";

const root = fileURLToPath(new URL("../", import.meta.url)).replace(/\/$/, "");
const portArg = process.argv.indexOf("--port");
const port = Number(portArg > 0 ? process.argv[portArg + 1] : process.env.PORT || 8000);

const server = createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=UTF-8" });
    response.end("A file host answers GET and HEAD only.\n");
    return;
  }
  const answer = await resolveAddress(root, url.pathname);
  if (answer?.redirect) {
    response.writeHead(301, { Location: `${answer.redirect}${url.search}` });
    response.end();
  } else if (answer?.file) {
    response.writeHead(200, { "Content-Type": typeOf(answer.file), "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" });
    if (request.method === "HEAD") response.end();
    else createReadStream(answer.file).pipe(response);
  } else {
    response.writeHead(404, { "Content-Type": "text/plain; charset=UTF-8" });
    response.end(`Not found: ${url.pathname}\n`);
  }
  if (process.env.SERVE_LOG) console.log(`${response.statusCode} ${request.method} ${url.pathname}${url.search}`);
});
server.listen(port, "127.0.0.1", () => console.log(`spw.quest edition at http://127.0.0.1:${port}/`));
