# Website architecture

Astro builds the marketing pages and the documentation site together. Product repositories own the manual so documentation changes can travel with the features they describe. The website owns rendering, navigation across products, URLs and redirects.

Local development can consume sibling reference builds. Production uses the checked-in archive so a website rebuild cannot silently publish unreleased product docs. See [publishing](README.md#publishing).

## Documentation pipeline

- Author public Markdown and `docs/public/docs.json` in the product repository that owns the feature.
- Core and hosted artifacts are validated for hashes, paths, frontmatter, ownership, duplicate routes, navigation identity, and matching core versions.
- Shared groups/submenus merge by stable ID. Core order is preserved and hosted additions append.
- `scripts/sync-docs.mjs` writes ignored RDS inputs: `docs/**/*.md`, `docs/docs.json`, and `src/generated/documentation.json`.
- The adapter resolves directory indexes, normalizes page titles, converts legacy decorative markup, and retains hosted/Pro availability in rendered content and text exports.
- Pro badges in search derive from `plan: pro`. `availability: hosted` alone never grants a Pro badge.
- RDS owns the docs layout, search, syntax highlighting, copy controls, TOC, Markdown exports, and `llms-full.txt`. A small website `llms.txt` endpoint also includes availability metadata. The unlisted compact reference has its own Astro route and Markdown endpoint.

Edit the source page in its owning repository. Rebuilding the website alone picks up only the most recently generated reference artifacts.

## Markdown discovery

ReallySimpleDocs generates the docs route map and alternate links. The website supplies plan and availability fields from the validated product metadata. Its directory links to the exact Markdown exports, including nested indexes and the standalone configuration reference.

At build time, `scripts/export-marketing.mjs` converts each canonical marketing page's main content to Markdown so comparisons, prices and translations follow the HTML. Mark decorative elements with `data-markdown-exclude`. The Worker combines the two generated maps and serves the matching static file for explicit Markdown requests. HTML and Markdown responses vary on `Accept`. Run Wrangler locally against the built site to test negotiation.

## Documentation navigation

`src/scripts/docs-navigation.js` loads htmx 2 for documentation links only. `src/lib/docs-navigation.js` swaps `#content`, retaining the sidebar, its scroll/expanded state, and the loaded search dialog. It updates current links, TOC, metadata and accessible page announcements; browser history snapshots retain only the content region. Cached copy controls are rebuilt on restore. Failed requests keep the current article and offer a direct link.

External links, same-page anchors, downloads, Markdown/JSON endpoints, and links opening another tab retain normal browser behavior. Without JavaScript, all pages remain ordinary navigable HTML. Keep this adaptation here rather than modifying the RDS package.

## Rendering boundaries

Keep product-specific adaptation in `scripts/sync-docs.mjs` and website slots. Use the public ReallySimpleDocs API so package upgrades do not discard local changes. Preserve hosted and plan metadata in search and text exports as well as HTML. See [theme and layout](README.md#theme-and-layout) for translations and shared styles.

## Framework templates

The [Pages CMS template repositories](https://github.com/pagescms) own the runnable projects. Link directly to each repository so the source link and the creation flow use the same default branch. The website stores only the configuration and code samples it displays in `src/content/frameworks/examples/`. When updating a landing page, check these files against the template’s `.pages.yml` and the first example post (or `src/content.config.ts` for Astro). Builds run offline.

The directory links to the guide in the published docs when available. Until then, a template with its own title must provide a GUIDE.md in its repository. The directory and landing pages link to the configured app URL with `?template=<framework>-<kind>`. The open-source dashboard checks this ID against its list of templates and asks the user to confirm the copy. Ship the matching app catalog and merge template updates before publishing the corresponding site changes.

Use [SVGL](https://svgl.app/) icons where available. The square [Hugo](https://github.com/devicons/devicon/blob/master/icons/hugo/hugo-original.svg) and [Jekyll](https://github.com/devicons/devicon/blob/master/icons/jekyll/jekyll-original.svg) marks come from Devicon. [VuePress](https://vuepress.vuejs.org/images/hero.png), [VitePress](https://vitepress.dev/vitepress-logo-mini.svg) and [Zola](https://www.getzola.org/logos/Zola-icon-cream-on-coffee.svg) supply their own marks. Eleventy uses the existing monochrome mark.
