# Our hosted docs server

One container that holds the newest documentation of every library in `registry/`
and answers MCP requests on `/mcp`. Questions stay on the server: it has no tool
that searches or downloads elsewhere.

- **Use it from another machine:** [CONNECT.md](CONNECT.md)
- **Add a library:** add one YAML file under `registry/` (see `registry/README.md`), then
  `pnpm --filter @neuledge/registry registry build-all --only <name>` to try it.
- **Build:** `docker build -f hosted/Dockerfile --build-arg DOCS_DATE=$(date +%F) -t docs-context .`
- **Check:** `docker run --rm -p 8080:8080 docs-context`, then
  `node hosted/smoke.mjs http://localhost:8080/mcp`
- **Upstream:** `.github/workflows/upstream-sync.yml` merges neuledge/context daily.
  Upstream's own release and publish workflows are removed here.

Not in the index because each vendor already serves plain Markdown pages: Apple
(`developer.apple.com/documentation/<page>.md`), Android and Firebase
(`developer.android.com/<page>.md.txt`, `firebase.google.com/<page>.md.txt`).
