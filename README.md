# spw.quest

A standalone static edition of spw.quest: a guide to Spw, an editor, learning panels, a specimen shelf, and published parser releases.

Serve this directory at the root of a domain. Links and parser imports are root-relative, and a room such as `/learn` is the file `learn.html`. That is the rule most static hosts follow. For a local preview that answers addresses the same way:

```sh
npm run serve
```

Open `http://127.0.0.1:8000/`. Serving needs no installation or build step. Run `npm test` with Node.js 20 or later to check the routes, links, releases, editor engine, and offline shell.

The guide and rooms are HTML. The editor and query-driven readings run in the browser using the shipped parser. Editing, formatting, copying, and downloading do not need a server. Notes are stored in the browser, and the `#spw64=` handoff carries a script in the URL fragment.

## Offline and installing

spw.quest installs as an app. Its shell (`sw.js`) keeps the offline page, the faces, the icons, and the parser release the guide pins. The reader is kept only if its bytes match the pin. A page you open with a connection opens again without one, with any query; a page you never opened shows the offline page. When a new shell arrives, the page offers a reload rather than swapping it under you.

## What this edition leaves out

There is no request-time API. Without JavaScript, query-driven views show their default page. Plain-text answers such as `/card.txt?line=…`, `/script.spw`, and lines as paths are not available. Use the editor's Download button or `/card?line=…` instead.

This edition ships the published parser releases named in `parser/index.json`. `/parser/latest.js` is a copy of the newest release at the time of the export.

## Parser provenance

Run `node scripts/parser-integrity.mjs` to check every published parser file against the workbench release manifest: byte count, SHA-256, SRI, aliases, the latest parser copy, and the installed reader pin. Add `--json` for machine-readable results, or `--workbench /path/to/spw-workbench` to compare a local checkout and see whether its changes are committed.

The pinned reader and newest release can differ intentionally. A newer workbench commit does not change a published release; cut and review a new release before updating the edition.

## License

MIT ([LICENSE](LICENSE)). The fonts are under the SIL Open Font License; see [NOTICE.md](NOTICE.md).

## How it is made

Most files are generated from spw.quest's source in spwashi.com and listed in `edition.json`. The rest belong to this repository. `AGENTS.md` says which is which and how to export again.
