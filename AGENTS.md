# AGENTS.md: spw.quest, static edition

Every page here is a file; script in the browser reads the query. Nothing to install or build to serve it.

## Two kinds of file

| Kind | Which | Where to change it |
|---|---|---|
| Generated | Every path listed in `edition.json` (pages, constant answers, parser releases, `static/engine.js`, `static/card-engine.js`, `static/examples.js`, `static/shell.js`) | In spwashi.com: spw.quest's source or `workers/spw-quest/export-edition.mjs`. Then export again. `npm test` fails on a hand-edited generated file. `.gitattributes` marks these files generated, so diffs fold them. |
| Owned | Everything else: `README.md`, `AGENTS.md`, `CLAUDE.md`, `LICENSE`, `NOTICE.md`, `package.json`, `sw.js`, `canvas.html`, `static/browser.js`, `static/example.js`, `scripts/`, `test/` | Here. The export never writes them. |

## Addresses

`scripts/resolve.mjs` is the rule the preview server and the link test share.

| Address | File |
|---|---|
| `/` | `index.html` |
| `/learn`, `/build`, `/pivot` (a slashless room) | `learn.html`, `build.html`, `pivot.html` |
| `/read/steps/act` (a panel) | `read/steps/act.html` |
| `/shelf/`, `/parser/` (a slashed page) | `shelf/index.html`, `parser/index.html` |
| `/init`, `/llms.txt` | the file of that name |

A query never picks a file. `static/browser.js` reads it on `/build`, `/learn`, `/read`, `/card` and `/canvas`; `static/example.js` reads `?example=` on the guide.

## Refresh from the source

From a spwashi.com checkout:

```sh
node --import ./scripts/tests/register-public-imports.mjs workers/spw-quest/export-edition.mjs --out <this checkout>
# --check reports drift and writes nothing
```

Then run `npm test` here, and commit with the `source.revision` from `edition.json` in the message.

## Verify

- `npm test`: generated files against `edition.json`, every root-relative link, the adapter, the engine, and `sw.js` run in a sandbox (install, pin refusal, cache cleanup, offline answers).
- `npm run serve` serves at `http://127.0.0.1:8000/`. For the shell: open `/`, `/learn`, `/build`, then stop the server. Those pages reopen with any query, and a page you never opened shows `/offline`. To see the reload offer, append a comment to `static/shell.js` and reload `/`, then restore the file.
- Run `node --check` on any JS you touched.
- CI (`.github/workflows/test.yml`) runs `npm test` on every push to `main` and every pull request.

## The shell (the installed app)

`sw.js` holds the rules; `static/shell.js` holds the data: the version (a digest of the shell's files), the offline page, the files kept at install, the pinned reader, and the immutable prefixes.

- Pages are network first, then kept with the query and `.html` dropped; a server error may use a kept page. Same-origin files keep their query as part of the address.
- Faces, peer scripts and dated parser releases answer from the cache once kept.
- Install fails if the pinned reader's bytes do not match the pin.

Nothing is bumped by hand. When a rule changes, change `test/shell.test.mjs` with it.

## Rules

- Root-relative links; serve at a domain root.
- No dependencies, frameworks, or build step to serve.
- Pages stay readable with JavaScript off; the adapter only adds query readings.
- No host configuration, deploy names, or secrets in this repository.
- Commit locally. Pushing is the maintainer's call.

## Not carried yet

These still need a request-time answer, and they are where the edition can grow:

- `/pivot?…`, `/physics?…`, `/specimens?…` show their default page here. To carry one, bundle its state and render functions into an engine (in the exporter's `ENTRIES`) and read the query in `static/browser.js`.
- `/build` and `/` with JavaScript off post Read and Format to `/build`, which a file host refuses.
- `/card.txt`, `/script.spw`, a line as a path (`/rpgwednesday<card>`), and `/` asked for text or JSON need a request-time answer.
