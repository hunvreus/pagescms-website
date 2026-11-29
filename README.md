# Pages CMS website

Astro website using ReallySimpleDocs 1.4.3 and Basecoat 1.2.1. Includes the marketing site, pricing, comparisons, and product documentation. Documentation comes from the OSS and hosted release artifacts; this repository owns presentation and assembly.

## Run locally

Use the Node.js version in `.node-version` and run `npm ci` in this repository. With sibling core and hosted checkouts, build their documentation before starting the website:

```sh
cd ../pagescms
pnpm reference:build
pnpm reference:check
cd ../pagescms-hosted
pnpm reference:build
cd ../website
npm run dev
```

Open http://127.0.0.1:4321/docs/. `predev` and `prebuild` synchronize both documentation artifacts. After updating an artifact during a running dev session, run `npm run docs:sync` to refresh the generated files.

Set `PAGESCMS_REFERENCE_DIR` and `PAGESCMS_HOSTED_REFERENCE_DIR` to use other extracted release artifacts. Paths are relative to this repository unless absolute. Both artifacts must contain a hashed manifest and navigation, and their core versions must agree. Builds fail before replacing generated content if validation fails.

## Documentation pipeline

- Author public Markdown and `docs/public/docs.json` in the product repository that owns the feature.
- Core and hosted artifacts are validated for hashes, paths, frontmatter, ownership, duplicate routes, navigation identity, and matching core versions.
- Shared groups/submenus merge by stable ID. Core order is preserved and hosted additions append.
- `scripts/sync-docs.mjs` writes ignored RDS inputs: `docs/**/*.md`, `docs/docs.json`, and `src/generated/documentation.json`.
- The adapter resolves directory indexes, normalizes page titles, converts legacy decorative markup, and retains hosted/Pro availability in rendered content and text exports.
- Pro badges in search derive from `plan: pro`. `availability: hosted` alone never grants a Pro badge.
- RDS owns the docs layout, search, syntax highlighting, copy controls, TOC, Markdown exports, and `llms-full.txt`. A small website `llms.txt` endpoint also includes availability metadata. The unlisted compact reference has its own Astro route and Markdown endpoint.

Edit the source page in its owning repository. Rebuilding the website alone picks up only the most recently generated reference artifacts.

## Documentation navigation

`src/scripts/docs-navigation.js` loads htmx 2 for documentation links only. `src/lib/docs-navigation.js` swaps `#content`, retaining the sidebar, its scroll/expanded state, and the loaded search dialog. It updates current links, TOC, metadata and accessible page announcements; browser history snapshots retain only the content region. Cached copy controls are rebuilt on restore. Failed requests keep the current article and offer a direct link.

External links, same-page anchors, downloads, Markdown/JSON endpoints, and links opening another tab retain normal browser behavior. Without JavaScript, all pages remain ordinary navigable HTML. Keep this adaptation here rather than modifying the RDS package.

## Theme and layout

`src/styles/theme.css` uses Inter and JetBrains Mono, neutral light/dark surfaces and primary controls, green focus ring, sidebar colors, and radii. Basecoat controls retain their default styling. RDS uses its Nova style with website-specific sidebar/header slots. The brand icon retains its green light/dark variants.

Configure site identity and redirects in `astro.config.mjs`. Edit home, pricing, help, and shared navigation copy in Pages CMS or in `src/content/site/`. English uses the unsuffixed JSON files. Other languages use suffixes such as `.ja.json` and `.pt-BR.json`. The footer switches to the same page in the selected language. On English-only marketing pages, the selected language prefix keeps the visitor on the same content. Each translated page suggests the visitor’s preferred browser language when it is supported and differs from the page language. Choosing a language saves that preference in local storage. Dismissing the suggestion saves only the dismissal.

The animated homepage demo stores translated article fields in `src/content/acme-demo.json`. Edit them under **Homepage demo** in Pages CMS. Dates, filenames and authors are shared. With sibling source checkouts the build reads the app’s UI labels from the core and hosted translation catalogs. Builds using extracted reference artifacts use the checked-in label snapshot.

Each translated marketing page uses its JSON `title` and `description` for search and social previews. The page URL determines its language, canonical URL and alternate-language links.

## Validation

```sh
npm test
npm run build
npm run check:build
```

Tests cover artifact validation, source ownership, navigation merging, page metadata and RDS adaptation. Output checks cover all docs routes (including the unlisted reference), Pro notices, search input, Markdown/LLM exports, redirects and internal links/fragments. Browser checks cover search, badges, copy controls, theme switching, and the mobile sidebar.

## Publishing

The beta site builds to static files in `dist/` and deploys to the `staging-website` Worker in the Pages CMS account. Build both reference artifacts first, then run `npm run build:staging`, `npm run check:build`, and `npx wrangler@4 deploy --config wrangler.jsonc`. The staging build sets `PUBLIC_APP_URL` to `https://staging-app.pages-cms.workers.dev`; the default build uses `https://app.pagescms.org`. No application secrets are required for the website build. Local staging builds use the matching reference artifacts described above.

The production website uses `wrangler.production.jsonc` in the Pages CMS account. Workers Builds runs `npm run build:cloudflare` on `main`, then deploys with `npx wrangler@4 deploy --config wrangler.production.jsonc`. The preview is available at `https://website.pages-cms.workers.dev`. The production custom domain is `pagescms.org`.

Cloudflare builds use the generated public documentation in `release-inputs/public-docs.tar.gz`. When publishing documentation changes, refresh the archive from the two validated `public/reference/` directories, with the core artifact under `core/` and the hosted artifact under `hosted/`. The build checks both manifests and the generated site.


Coordinate publication with the hosted feature rollout. Verify the production project Billing screen before advertising a specific Pro price, and have the service owner review the updated privacy and terms pages. Preserve the previous static deployment for rollback.
