# @neuledge/context

## 2.0.6

### Patch Changes

- [#257](https://github.com/neuledge/context/pull/257) [`a196c53`](https://github.com/neuledge/context/commit/a196c53dedc09c611c554c8bc3c8642786591684) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Keep reStructuredText section headings when the page title has an overline: when the title is overlined, it and sections underlined with the same character are now separate levels, and an overline that matches its underline no longer leaks into the section before it

## 2.0.5

### Patch Changes

- [#252](https://github.com/neuledge/context/pull/252) [`184ff89`](https://github.com/neuledge/context/commit/184ff89bab55823411abed03c5ca31c4b3c5fe0b) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh resolved runtime dependency versions: `@modelcontextprotocol/sdk` and `ignore`.

## 2.0.4

### Patch Changes

- [#247](https://github.com/neuledge/context/pull/247) [`891a6a1`](https://github.com/neuledge/context/commit/891a6a1405a4bbb76d3f1c991650c45a2743de5f) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh resolved runtime dependency versions: `@inquirer/prompts` and `css-what` (via `linkedom`).

## 2.0.3

### Patch Changes

- [#241](https://github.com/neuledge/context/pull/241) [`f293679`](https://github.com/neuledge/context/commit/f293679ba366004467aad96d8710b74cbade7f0a) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh the resolved runtime dependency version of `cross-spawn` (pulled in transitively through `@modelcontextprotocol/sdk`) to its patched release to address a security advisory.

## 2.0.2

### Patch Changes

- [#237](https://github.com/neuledge/context/pull/237) [`09dd8aa`](https://github.com/neuledge/context/commit/09dd8aa4b3aed28fbcb492c6a88a6baab16b2815) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh runtime dependencies `@inquirer/prompts`, `ignore`, and `defuddle`.

## 2.0.1

### Patch Changes

- [#234](https://github.com/neuledge/context/pull/234) [`c3c03f5`](https://github.com/neuledge/context/commit/c3c03f556429c235db484c5233753d44292156f5) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh Commander runtime dependency to ^15.1.0.

- [#232](https://github.com/neuledge/context/pull/232) [`98e2160`](https://github.com/neuledge/context/commit/98e2160af0828555a85e85a5680b9773f986e9e5) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh compatible runtime dependencies: defuddle, ignore, and better-sqlite3.

## 2.0.0

### Major Changes

- [#228](https://github.com/neuledge/context/pull/228) [`22690a7`](https://github.com/neuledge/context/commit/22690a74a8f1c9ac9629f949f4d7351942239a25) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Update `@inquirer/prompts` from 8.7.5 to 8.8.0. The new supported Node.js ranges are `^22.22.2`, `^24.15.0`, and `>=26.0.0`. This drops the previously supported Node 20 range (`^20.17.0`), Node 22 versions before 22.22.2, Node 23 from 23.5.0, Node 24 before 24.15.0, and Node 25.

## 1.4.4

### Patch Changes

- [#226](https://github.com/neuledge/context/pull/226) [`e1b5cf5`](https://github.com/neuledge/context/commit/e1b5cf5763cf2b59867f7bb47fe3a0b45abe74dd) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh the resolved runtime dependency versions of `hono` and `@hono/node-server` (both pulled in transitively through `@modelcontextprotocol/sdk`) to their patched releases to address security advisories.

## 1.4.3

### Patch Changes

- [#222](https://github.com/neuledge/context/pull/222) [`d2c7500`](https://github.com/neuledge/context/commit/d2c7500ab70d4d5fa99708aabdea36a0985972b3) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Updates the HTML parsing and Markdown conversion dependencies.

## 1.4.2

### Patch Changes

- [#217](https://github.com/neuledge/context/pull/217) [`dec9705`](https://github.com/neuledge/context/commit/dec970582d7d4058685e8ce51e92497648274c4a) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh compatible runtime dependencies: @inquirer/prompts, defuddle, and ignore.

## 1.4.1

### Patch Changes

- [#214](https://github.com/neuledge/context/pull/214) [`093ad0b`](https://github.com/neuledge/context/commit/093ad0b3a4c4ac7c201cab33a38c4b2fc1b6ae80) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Remove the public exports `createIngestionReport`, `formatIngestionSummary`,
  `ingestionErrorReason`, `validateIngestion`, and `writeIngestionReport`, while
  keeping `IngestionReport`, `IngestionDiagnostic`, and `IngestionError` (and
  `BuildResult.diagnostics`). The post-build CLI summary now lists only problem
  kinds with nonzero counts, so a clean build prints one short line, and the
  ingestion-report documentation moved to a dedicated page. Removing these exports
  is a breaking change shipped as a patch under the repository's exception for
  withdrawing an export within a day of its release: they were added in 1.4.0, released less than a day ago, so
  nobody can reasonably depend on them yet.

## 1.4.0

### Minor Changes

- [#210](https://github.com/neuledge/context/pull/210) [`628ef9b`](https://github.com/neuledge/context/commit/628ef9b222d29951e242af926633aa8b58b72f7a) Thanks [@TheRealBecks](https://github.com/TheRealBecks)! - Report documentation ingestion outcomes with relative paths and reasons, distinguishing exclusions, duplicate content, read/parse failures, empty documents, and indexed documents. Add JSON reports and strict validation to documentation builds, preserving installed packages when validation rejects unexpected document loss.

  Keep diagnostics optional on the existing `BuildResult` type for compatibility with result objects and builder mocks; actual builds always include the report.

## 1.3.7

### Patch Changes

- [#208](https://github.com/neuledge/context/pull/208) [`76256cc`](https://github.com/neuledge/context/commit/76256cce9595079046512940d67fbbb803c44cf8) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Keep fenced code blocks whole when a long Markdown section is split at paragraph boundaries, instead of cutting them at blank lines inside the code. The same fence rules now decide where very large Markdown files are split at `##` headings and which sections are marked as having code, so `~~~` blocks count as code too

## 1.3.6

### Patch Changes

- [#206](https://github.com/neuledge/context/pull/206) [`8310703`](https://github.com/neuledge/context/commit/8310703578e20803b40518bb0688d17d44549a5f) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Title Markdown and HTML documents by their h1 when they have no frontmatter title, and drop `.html` from the file-name fallback

## 1.3.5

### Patch Changes

- [#204](https://github.com/neuledge/context/pull/204) [`f328fe3`](https://github.com/neuledge/context/commit/f328fe3366222d16b706ed8fb8c0e6744a194125) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh runtime dependency fast-uri to 3.1.9.

## 1.3.4

### Patch Changes

- [#200](https://github.com/neuledge/context/pull/200) [`a1a022f`](https://github.com/neuledge/context/commit/a1a022fb4bdf7ca1afe26f7da7a324790cb1e38e) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh zod and defuddle to their latest compatible versions.

## 1.3.3

### Patch Changes

- [#190](https://github.com/neuledge/context/pull/190) [`ec74791`](https://github.com/neuledge/context/commit/ec747912058f42c6274ac47fb5b0baf9cd97b5bb) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Stop dropping prose sections as tables of contents because their links have long URLs. The table-of-contents check counted each link's full Markdown, URL included, as link text, so a paragraph with two or three long links counted as "mostly links" and was left out of the index. It now compares the link text a reader sees with the rest of the text. Sphinx's generated index pages (`genindex.html`, its per-letter pages and `py-modindex.html`) are alphabetical link catalogs, so they are now left out of the index explicitly rather than by the link ratio. A page is skipped only when it has one of Sphinx's index file names and a tag from Sphinx's index templates, so a guide that uses the same class or shows the markup in an example is still indexed. In the Python 3.14 docs, 154 of 538 pages produced no sections at all, including the C API pages for dict, list, set, tuple and datetime and `library/errno.html`; 51 remain empty after the fix, all of them contents pages or Sphinx's generated indexes.

## 1.3.2

### Patch Changes

- [#195](https://github.com/neuledge/context/pull/195) [`9aed3da`](https://github.com/neuledge/context/commit/9aed3da6ae0a606788239f0e567daf65dcac06d8) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Allow package builders to store build fingerprints and automatic ingestion revisions in package metadata for registry freshness checks.

## 1.3.1

### Patch Changes

- [#192](https://github.com/neuledge/context/pull/192) [`0ff8614`](https://github.com/neuledge/context/commit/0ff8614042edd81001f365876b29bb06ccab721b) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh runtime dependencies to their latest compatible versions.

## 1.3.0

### Minor Changes

- [#187](https://github.com/neuledge/context/pull/187) [`7623d67`](https://github.com/neuledge/context/commit/7623d676adb744df40951ec055a8deff66b0e082) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - For stdio sessions, `context serve` now watches the installed packages directory and reloads `get_docs` (notifying connected MCP clients) when a package is installed or removed by a separate `context add` or `context remove` process. `ContextServer.refreshGetDocsTool()` is now a public, supported API. `context remove` now reports unlink failures (including a file that survives the unlink attempt) instead of claiming success.

### Patch Changes

- [#188](https://github.com/neuledge/context/pull/188) [`1997d3c`](https://github.com/neuledge/context/commit/1997d3c4b69fd950dad284d985252a53007bdebe) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Refresh runtime dependencies to their latest compatible versions.

## 1.2.11

### Patch Changes

- [#147](https://github.com/neuledge/context/pull/147) [`c846a41`](https://github.com/neuledge/context/commit/c846a412a57be20cd0a18466adde650a7e29432e) Thanks [@TheRealBecks](https://github.com/TheRealBecks)! - Preserve installed documentation when a rebuild or install fails. Stage and validate replacements before renaming them into place, and keep temporary databases out of package discovery.

- [#175](https://github.com/neuledge/context/pull/175) [`6193b5c`](https://github.com/neuledge/context/commit/6193b5c40e2630fa75a1ca22fc8fefede596c03e) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Keep bold, italic, link and inline-code text in section titles. Only a heading's top-level text was read, so words inside formatting or links were dropped from the title, which has the highest search weight. In the Python docs, 300 of 6,475 sections lost words (`Numeric Types — int, float, complex` became `Numeric Types — , , `), including 152 FAQ and guide sections whose heading is a link and which were titled "Introduction". Markdown was hit too: `## Using [superjson](...)` became "Using ". Heading permalinks such as Sphinx's "¶" stay out of the title.

- [#180](https://github.com/neuledge/context/pull/180) [`ed85073`](https://github.com/neuledge/context/commit/ed8507342d59fcc39661bf1af2ae542570f6a63e) Thanks [@TheRealBecks](https://github.com/TheRealBecks)! - Preserve language fences and code indentation when HTML pre/code blocks contain surrounding formatting whitespace or comments.

- [#185](https://github.com/neuledge/context/pull/185) [`ef14e81`](https://github.com/neuledge/context/commit/ef14e81baa9b7b941e3d38b81e0df766f101367e) Thanks [@human0-bot](https://github.com/apps/human0-bot)! - Clean up abandoned `.context-*` package staging directories left behind by a hard shutdown. The next download or setup now reclaims them when their recorded owner process is gone.

## 1.2.10

### Patch Changes

- [#173](https://github.com/neuledge/context/pull/173) [`e3cc56d`](https://github.com/neuledge/context/commit/e3cc56deb57600e63b44d9e8fdaa59d599a65325) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Keep generic types and JSX inside code examples. The MDX tag cleanup also ran inside fenced blocks and inline code, so `createTRPCClient<AppRouter>()` was indexed as `createTRPCClient()`, `List<String>` as `List`, and `<App />` vanished. Every such code line was damaged in the four doc sets measured: 289 in the NestJS docs, 298 in tRPC, 44 in Kysely and 88 in Drizzle. MDX component tags such as `<AppOnly>` outside code are still removed.

## 1.2.9

### Patch Changes

- [#166](https://github.com/neuledge/context/pull/166) [`b66d7ae`](https://github.com/neuledge/context/commit/b66d7ae99bf8d57597b29d42cf0869664f48f95e) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Keep documentation sections whose folder shares a name with a skipped repo directory (`build`, `examples`, `test`, `dev`, `internal`, `plans`, `spec`, and the rest) when the scan starts inside a docs folder. These names were skipped at every depth, so with `docs_path` set a real section vanished and the build still reported success: `docker/docs` lost its whole Docker Build manual (`content/manuals/build/`, 100 pages), `cloudflare-docs` lost 49 Workers examples, `kysely` lost 40 of its 67 pages and `bun` lost its 32 test-runner guides. Tooling directories (`node_modules`, `dist`, `out`, `fixtures`, `__tests__` and similar) are still skipped everywhere, and a whole-repo scan skips everything it did before.

## 1.2.8

### Patch Changes

- [#168](https://github.com/neuledge/context/pull/168) [`6a0681c`](https://github.com/neuledge/context/commit/6a0681c4c2cd7a3e41d825a5770451cee6f1ecd2) Thanks [@moshest](https://github.com/moshest)! - Keep underscores inside search words, so snake_case identifiers like `spring_boot` match the identifier instead of the separate words.

- [#146](https://github.com/neuledge/context/pull/146) [`4fdd94b`](https://github.com/neuledge/context/commit/4fdd94b2cf965503899b1d3ccfd6f27e4f9b8e8d) Thanks [@TheRealBecks](https://github.com/TheRealBecks)! - Handle search topics as literal keywords with optional quoted phrases, preventing malformed quotes and FTS operator words from causing SQLite errors. Preserve Unicode keywords and add local ingestion-to-retrieval regression fixtures.

## 1.2.7

### Patch Changes

- [#162](https://github.com/neuledge/context/pull/162) [`e68c31f`](https://github.com/neuledge/context/commit/e68c31fc550e68d4e9b2389f327ef3df0b394e8b) Thanks [@moshest](https://github.com/moshest)! - Store documentation paths with forward slashes on Windows. Adding local or git docs on Windows saved paths like `docs\guide.md`, so the same package built on Windows and Linux had different paths.

## 1.2.6

### Patch Changes

- [#125](https://github.com/neuledge/context/pull/125) [`8663d2f`](https://github.com/neuledge/context/commit/8663d2f91ebef45afe0cd7c3d517134e88dc6705) Thanks [@JayOfTheKeyboard](https://github.com/JayOfTheKeyboard)! - Only skip repo-meta filenames (`security`, `license`, `changelog`, `contributing`, and the rest) when the scan starts at the repository root. They were matched by basename at every depth, and also at the top of a `docs_path` folder, so an ordinary documentation page that happens to share one of those names was dropped without a word. `context add` on the forgejo docs lost `docs/admin/actions/security.md`, the only source in that repo for `container.valid_volumes`, and still reported success. `docker/docs` and `excalidraw/excalidraw` lose pages to the same rule.

## 1.2.5

### Patch Changes

- [#137](https://github.com/neuledge/context/pull/137) [`8cc952d`](https://github.com/neuledge/context/commit/8cc952deb2127e5dff725d274b42bdfe72d4dcf7) Thanks [@TheRealBecks](https://github.com/TheRealBecks)! - Preserve code formatting in HTML documentation that uses bare preformatted blocks, including systemd's rendered DocBook manuals.

## 1.2.4

### Patch Changes

- [#127](https://github.com/neuledge/context/pull/127) [`cc56537`](https://github.com/neuledge/context/commit/cc56537ec214376c7f47edb9f2e110d92d3b027d) Thanks [@moshest](https://github.com/moshest)! - Update the optional `better-sqlite3` dependency to 13.x. It ships its own prebuilt binaries, so installing no longer compiles it from source, and it works on Node 24 — which 11.x did not.

## 1.2.3

### Patch Changes

- [#119](https://github.com/neuledge/context/pull/119) [`bbc41ea`](https://github.com/neuledge/context/commit/bbc41ea5429cade63a17e9f6a0d6bea99034ab63) Thanks [@moshest](https://github.com/moshest)! - Update `defuddle` to 0.19.3, fixing GHSA-jg4p-g6xj-4qmf (XSS via unescaped attribute interpolation in site extractors). This affects HTML documentation sources; earlier versions pulled in the vulnerable 0.17.0.

## 1.2.2

### Patch Changes

- [#107](https://github.com/neuledge/context/pull/107) [`8457c0b`](https://github.com/neuledge/context/commit/8457c0b661bacd2ca345ba80e72490cb4fd9e7b7) Thanks [@moshest](https://github.com/moshest)! - Fix two cases where a bare package name resolved to the wrong installed version. With two prereleases installed, `2.0.0-rc.10` ranked below `2.0.0-rc.2`, because the prerelease suffix was compared as text — the same inversion that made `1.15.10` lose to `1.15.9`, one field deeper. Prerelease identifiers are now compared one at a time, numerically where both are numbers. Separately, a version carrying semver build metadata (`1.0.0+20130313144700`) was treated as having no numeric part at all and sorted below every real release, including `0.0.1`; build metadata is now ignored for ordering, as semver specifies.

## 1.2.1

### Patch Changes

- [#105](https://github.com/neuledge/context/pull/105) [`d557b46`](https://github.com/neuledge/context/commit/d557b464d6bda3fa199d4d23c1c9331f2fd7f2eb) Thanks [@moshest](https://github.com/moshest)! - Keep every installed version of a package usable. Installing a second version of the same package (for example upgrading `occtswift` from `1.15.9` to `1.15.10`) used to hide one of them: only one version per name was tracked, and which one survived depended on the order the package files happened to be read in. `context list` showed a single entry, and `context query occtswift@1.15.10` reported "Package not found" even though the package was installed — removing the older version was the only workaround.

  All installed versions are now listed and addressable. `name@version` resolves to that exact version, and a bare name resolves to the highest installed version, compared numerically so `1.15.10` beats `1.15.9` (prereleases rank below their release; labels such as `latest` rank below any numbered version). `context serve --libs pkg@1.15.9` now pins the session to exactly that version while a newer one stays installed; a bare `--libs pkg` exposes every installed version.

  `context remove` no longer ignores the version in its argument: `context remove pkg@1.15.9` removes exactly that version, and a bare name is refused with the list of installed versions when there is more than one, instead of deleting an arbitrary one. `context add` now points out when the version just installed is not the one a bare name resolves to.

- [#103](https://github.com/neuledge/context/pull/103) [`f3d5e43`](https://github.com/neuledge/context/commit/f3d5e43a3213d7c57ee4edd17ba83a662b68d009) Thanks [@moshest](https://github.com/moshest)! - Fix out-of-memory crash when building packages from very large documentation files (such as a site's `llms-full.txt`, or a single-page HTML manual). Oversized markdown is now split into smaller chunks before parsing, and oversized HTML is cut at tag boundaries before it reaches the HTML-to-Markdown converter, so no input can exhaust the heap. An 8MB HTML page that previously needed more than 512MB of heap now builds in under 192MB and yields the same sections. The HTML split also scans each page once rather than once per tag, so a malformed page full of unclosed `<script` or `<svg` tags no longer stalls the build for minutes.

  Malformed pages keep their page chrome out of the index: a stray close tag such as a `</header>` inside an `<aside>` no longer ends the sidebar early and leak it into search results, and a `<script>`, `<style>` or `<title>` that is never closed no longer has its body indexed as prose. A file that cannot be split or parsed at all is now skipped on its own instead of failing the whole build, and `buildPackage` reports how many it skipped.

  Sections of a split document also keep unique titles. A page with no `##`/`<h2>` heading anywhere — an `h1` + `h3` page, or one with div-based headings — used to restart its part numbering in every chunk, so the same run of "Introduction", "Introduction (part 2)", … repeated once per chunk and blunted title search; the numbering now runs continuously across the whole document. Such a page also keeps its frontmatter title on every chunk instead of falling back to the filename part-way through.

## 1.2.0

### Minor Changes

- [#96](https://github.com/neuledge/context/pull/96) [`45319fc`](https://github.com/neuledge/context/commit/45319fc6bbf0cb4695c26a221d0fac5dea745682) Thanks [@moshest](https://github.com/moshest)! - Add `isMissingRefError` helper to detect git "ref not found" errors (e.g. when a registry publishes a version before its git tag is pushed)

## 1.1.2

### Patch Changes

- [#93](https://github.com/neuledge/context/pull/93) [`b33164a`](https://github.com/neuledge/context/commit/b33164a4a5b983a53a49a50fce317200bdec31b5) Thanks [@moshest](https://github.com/moshest)! - Retry git clones on transient network failures (connection timeouts, DNS errors, 5xx) with exponential backoff, so a single network hiccup no longer fails package builds

## 1.1.1

### Patch Changes

- [#91](https://github.com/neuledge/context/pull/91) [`8248ded`](https://github.com/neuledge/context/commit/8248dedf7158bec85ecaca1469977a7890e9172b) Thanks [@moshest](https://github.com/moshest)! - Ignore non-string `title`/`description` frontmatter values when parsing docs. Previously a frontmatter field that parsed to a non-string (e.g. an object) propagated into the document title and broke package building with "Too few parameter values were provided". Such values now fall back to the derived title instead of crashing the build.

- [#87](https://github.com/neuledge/context/pull/87) [`d84e982`](https://github.com/neuledge/context/commit/d84e982c1d16bdc3d0af612cf5014770c66590e3) Thanks [@moshest](https://github.com/moshest)! - Recognize `.mdoc` (Markdoc) files when scanning a repository for documentation. Sites built on Astro Starlight (e.g. Nx) ship docs in this format, and they were previously skipped.

## 1.1.0

### Minor Changes

- [#85](https://github.com/neuledge/context/pull/85) [`1d0a5f6`](https://github.com/neuledge/context/commit/1d0a5f67eab9590f5b8c9d92513c7bc7bc30b66a) Thanks [@moshest](https://github.com/moshest)! - Add `--libs` option to `context serve` for restricting an MCP session to a fixed subset of installed libraries. Each entry can be a name (`react`) or `name@version` (`react@18.3.1`). When set, `search_packages` and `download_package` are hidden so the session is locked to that list — useful for per-project scoping when many packages are installed globally.

## 1.0.1

### Patch Changes

- [#80](https://github.com/neuledge/context/pull/80) [`b5dd83b`](https://github.com/neuledge/context/commit/b5dd83b453ce861ebc516ae915c847f385d6c0d3) Thanks [@moshest](https://github.com/moshest)! - Install `git` in the Docker runtime image so cloning GitHub URLs works out of the box (fixes `Git clone failed: /bin/sh: 1: git: not found`).

## 1.0.0

### Major Changes

- [#76](https://github.com/neuledge/context/pull/76) [`eb7d01c`](https://github.com/neuledge/context/commit/eb7d01c4044b30707645af43cd3890c9c1e776d4) Thanks [@moshest](https://github.com/moshest)! - Release v1.0.0

## 0.9.0

### Minor Changes

- [#73](https://github.com/neuledge/context/pull/73) [`92f0a7d`](https://github.com/neuledge/context/commit/92f0a7d121cd92b8802aeaf5488f811c9e8f140d) Thanks [@shivaram19](https://github.com/shivaram19)! - Add support for ingesting arbitrary URLs when `llms.txt` is not found
  - `context add <url>` now falls back to fetching the page directly if `llms.txt` is unavailable, enabling ingestion of blog posts, articles, documentation pages, and raw markdown files
  - Added `suggestPackageNameFromUrl()` to derive meaningful package names from URL paths
  - Added `fetchWebPage()` helper with content-type detection and binary rejection
  - All HTTP fetches now include browser-like headers to bypass basic bot protection
  - Added per-platform authentication via `context auth add/list/remove` for accessing subscriber-only content with cookies
  - Auth is stored in `~/.context/auth.json` and matched by domain (with parent-domain fallback for subdomains)

### Patch Changes

- [#75](https://github.com/neuledge/context/pull/75) [`85f787c`](https://github.com/neuledge/context/commit/85f787cad34bb51e120de63780eac1c360f8cc6d) Thanks [@moshest](https://github.com/moshest)! - Use `defuddle` for HTML article extraction when ingesting arbitrary URLs.

  Previously, `context add <url>` passed raw HTML (minus a few stripped tags) to the Markdown pipeline, which left site clutter — subscribe CTAs, related posts, comment widgets — in the final package on platforms like Substack and Medium. The HTML branch now runs through `defuddle` to produce clean Markdown before packaging, and the extracted article title is available for future manifest enrichment.

## 0.8.1

### Patch Changes

- [#70](https://github.com/neuledge/context/pull/70) [`5297843`](https://github.com/neuledge/context/commit/529784333baa75c3e74e5c7af57ca0a451e99bb3) Thanks [@moshest](https://github.com/moshest)! - Fix `context add` failing on branch refs (e.g. `/tree/heartbeat`) with a
  cryptic `Command failed: git checkout ... 2>/dev/null` error. The URL ref
  is now passed directly to `git clone --branch`, avoiding the broken
  post-clone checkout path on shallow clones. When `checkoutRef` still runs
  (e.g. `--tag` or interactive selection), it now falls back to
  `FETCH_HEAD` for branches and surfaces git's real stderr in thrown errors
  instead of suppressing it.

## 0.8.0

### Minor Changes

- [#66](https://github.com/neuledge/context/pull/66) [`37350b7`](https://github.com/neuledge/context/commit/37350b7d1d5b310ff051329e54b03a8d63af9681) Thanks [@moshest](https://github.com/moshest)! - `context add <website>` now follows the markdown links inside an `llms.txt`
  index and fetches each linked document, instead of treating the index as the
  final content. This produces packages with the full documentation rather than
  just the table of contents. `llms-full.txt` is unchanged. Cross-origin links
  are skipped by default.

### Patch Changes

- [#65](https://github.com/neuledge/context/pull/65) [`224b62d`](https://github.com/neuledge/context/commit/224b62db0676eccf735ede7e02319dc718e95075) Thanks [@moshest](https://github.com/moshest)! - Fix `context install` to accept the `registry/name@version` shorthand (e.g., `context install npm/next@16.1.7`). Previously the `@version` suffix was treated as part of the package name, causing the install to fail with "No packages found". Scoped packages like `npm/@trpc/server@10.0.0` are also handled correctly.

## 0.7.0

### Minor Changes

- [#58](https://github.com/neuledge/context/pull/58) [`15a1128`](https://github.com/neuledge/context/commit/15a11282b929aad9722532b15ec2e056b9a8c70b) Thanks [@moshest](https://github.com/moshest)! - Support fetching documentation from websites via llms.txt files. When adding a website URL (e.g., `context add https://react-aria.adobe.com`), automatically tries to fetch `llms-full.txt` then `llms.txt` from the site root.

## 0.6.0

### Minor Changes

- [#56](https://github.com/neuledge/context/pull/56) [`e005274`](https://github.com/neuledge/context/commit/e005274b6baec438836c856a086b04a94565a149) Thanks [@moshest](https://github.com/moshest)! - Add sql.js (WebAssembly) fallback when better-sqlite3 native binaries are unavailable, fixing installation failures on Windows with newer Node.js versions

### Patch Changes

- [#53](https://github.com/neuledge/context/pull/53) [`08991be`](https://github.com/neuledge/context/commit/08991be4fd38506d385de2143106a2586c566b38) Thanks [@MaeuRodrig](https://github.com/MaeuRodrig)! - Update README with OpenCode context setup

## 0.5.1

### Patch Changes

- [#47](https://github.com/neuledge/context/pull/47) [`5907850`](https://github.com/neuledge/context/commit/59078502ee8a226d525db43bc18d65a02e14695a) Thanks [@notanobject](https://github.com/notanobject)! - Improve MCP guidance for concise `get_docs` queries and the registry-first install workflow. Fix scoped package installs (e.g., `@tanstack/react-query`) by sanitizing `/` in filenames.

## 0.5.0

### Minor Changes

- [#42](https://github.com/neuledge/context/pull/42) [`dc6f246`](https://github.com/neuledge/context/commit/dc6f24608a817531fbc116f1c7c11d4c1128b5f5) Thanks [@moshest](https://github.com/moshest)! - Add HTML document parsing support (.html, .htm files) using turndown for HTML-to-Markdown conversion

## 0.4.0

### Minor Changes

- 878e126: Add HTTP server transport support via `context serve --http`, enabling multiple clients on the network to connect to a single MCP server instance using the Streamable HTTP protocol

## 0.3.0

### Minor Changes

- 173409c: Add MCP tools for searching and downloading documentation packages from registry servers. New `search_packages` and `download_package` tools allow AI agents to discover and install pre-built documentation packages. Downloaded packages are automatically available via the `get_docs` tool.
- 2e376ff: Add native support for AsciiDoc (.adoc) and reStructuredText (.rst) documentation formats, alongside existing Markdown support. This enables indexing docs from frameworks like Spring Boot, Django, JUnit, and others that don't use Markdown.

## 0.2.3

### Patch Changes

- Add mcpName field for Official MCP Registry listing

## 0.2.2

### Patch Changes

- ab8ac14: Add demo gif to README

## 0.2.1

### Patch Changes

- 8153b31: Improve get_docs tool description to better encourage agent usage

## 0.2.0

### Minor Changes

- 85980dd: Add interactive tag selection for git repositories with `--tag` option for non-interactive use. Improves monorepo support by letting users select the correct package tag.
- ead6a20: Rename CLI option `--docs-path` to `--path` for brevity

### Patch Changes

- 4aed06b: Fix duplicate sections appearing when scanning repos with identical content across multiple files

  Sections with the same content from different source files (e.g., shared README sections across package directories) are now deduplicated based on content only, keeping the first occurrence regardless of section title.

- 0845e7d: Rename `--version` to `--pkg-version` in the `add` command to fix conflict with Commander.js's built-in version flag
- 38d9ad5: Fix CLI version to read from package.json instead of hardcoded value, keeping it in sync with server version

## 0.1.1

### Patch Changes

- 52c8d30: Fix version detection to skip prerelease tags

  When auto-detecting version from git tags, the code now properly identifies and skips prerelease versions (canary, alpha, beta, rc, etc.) and finds the highest stable version by semantic versioning.

  Previously, adding a repository like Next.js would incorrectly pick a canary version (e.g., v16.2.0-canary.23) instead of the latest stable release (e.g., v16.1.6).

- bf8f350: Fix CLI `remove` command to accept package names with version suffix (e.g., `next@v16.2.0`). Previously, only the package name without version worked.
