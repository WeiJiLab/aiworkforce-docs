# AI Workforce Docs

A static product documentation site built with Astro and Starlight, maintained in the `aiworkforce-docs` repository. English is served at `/`; Simplified Chinese at `/zh-cn/`. The site shares the platform's navy/cyan palette, brand mark, and system font stack.

The repository and published documentation are public. Keep private operational details and credentials out of contributions.

## Local development

Use Node.js 22.23.4 or newer. No platform backend, credentials, or project environment variables are needed.

```sh
cd aiworkforce-docs
npm ci
npm run dev
```

Run the commands from the repository root, or the root of your active worktree.

Before submitting a pull request:

```sh
npm run format:check
npm run check
npm run build
npm run check:links
npm run check:navigation
```

`npm run preview` serves the production build, including the Pagefind search index. Search indexing is a production build step; use the preview to verify it.

## Content

English and Chinese share the same slugs across four portals: Docs, Learn, Customize & Extend, and Developer. Sidebars are defined in `src/lib/sidebar.mjs` and filtered by route middleware. Top navigation also links to Console. [Navigation](NAVIGATION.md) explains the sections, support states, and redirects.

A page may set `status` to `available` (the default), `beta`, or `planned`. Beta and planned pages say so in the sidebar and above the article. A page describes the behavior this release supports, so it does not carry a partial-support badge. Do not describe a planned interface as something a reader can call.

Content lives in `src/content/docs/`. Chinese files mirror the English paths under `zh-cn/`. Start a guide from `templates/guide.md`. Starlight supplies the H1. Use absolute links to the language-appropriate page. Add every new guide to the correct portal in `src/lib/sidebar.mjs`. Existing guide URLs stay valid when their section changes; removed pages need redirects.

After a production build, `npm run check:navigation` checks direct page loads, the portal sidebar, top navigation, localized language targets, and pagination within each portal. The sidebar does not include a contact-support link. Homepage section headings are written as Markdown so Starlight can generate their table of contents.

Every page requires a title, description, and translation metadata. `sourceVersion` records the reviewed product/date baseline. A Chinese page marked `complete` also records `sourceHash`, the SHA-256 of the entire English file. After reviewing a translation, compute its new hash:

```sh
shasum -a 256 src/content/docs/getting-started/quickstart.md
```

Copy that hash into the corresponding Chinese frontmatter. If translation review is pending, set its status to `needs-review`; the page displays a notice and CI permits publication. A new English page can ship before its translation: the content check reports the missing pair and Starlight serves its language fallback. Never refresh a hash without reviewing the translation.

## Agent access

- `/llms.txt` is the generated bilingual index, grouped by the shared information architecture. Planned pages are marked.
- `/llms-full.txt` is generated from all published pages.
- `/getting-started/quickstart.md` and `/zh-cn/getting-started/quickstart.md` expose page content without navigation or scripts.
- The English homepage is available at `/index.md`; the Chinese homepage at `/zh-cn.md`.
- A page whose status is not `available` includes that state in the Markdown export.

Draft pages are excluded from these endpoints. Content endpoints are generated from the same collection as the website, so no duplicated text files need maintenance. Documentation MCP and downloadable integration skills are future work, not available services.

## GitHub Pages

GitHub Actions validates pull requests into `main`. A push to `main` builds and publishes the site after validation succeeds. Pull request builds are available as artifacts.

| Setting            | Value                               |
| ------------------ | ----------------------------------- |
| Workflow           | `.github/workflows/public-docs.yml` |
| Publication branch | `main`                              |
| Build output       | `dist`                              |
| Node.js            | 24                                  |
| Site               | https://docs.aiworkforce.run/       |

GitHub Pages is configured for `docs.aiworkforce.run`, so the site is served from the domain root.

## Chrome extension download

The English and Chinese download pages both read `public/downloads/chrome/latest.json`, which is also served as `/downloads/chrome/latest.json` for the platform. To publish an extension update, copy the released `awf-chrome.zip` and `SHA256SUMS` into `public/downloads/chrome/<version>/`, verify them with `shasum -a 256 -c SHA256SUMS` from that directory, and update the JSON `version` in the same change. Keep previously published version directories so cached manifests and existing links still work.

## Product accuracy

The initial guides were checked against platform commit `c75d55ab`, including employee creation, employee manifest validation, automation session result collection, and delivery workbench lanes. Contributors should validate UI steps and examples against the current implementation. Do not publish internal source archives, customer material, credentials, or private operational addresses from the adjacent knowledge repository.

## Product changelog

In a Codex session opened in this repository, ask `$update-product-changelog` to refresh the product changelog. The skill reads new changes from a local platform clone, checks which changes readers will notice, and writes reviewed English and Simplified Chinese summaries. Run it on demand. The changelog presents weekly highlights within each calendar month. Weeks start on Monday and are split at month boundaries.

`npm run changelog -- collect <platform-checkout>` lists the candidate commits since the saved review. `npm run changelog -- apply <platform-checkout> <review.json>` records the reviewed entries and advances that checkpoint. The [skill](.agents/skills/update-product-changelog/SKILL.md) describes the review file. Each docs check, build, and dev-server startup generates `/changelog/` and `/zh-cn/changelog/` from `changelog/product.json`. The public site builds from this file alone.
