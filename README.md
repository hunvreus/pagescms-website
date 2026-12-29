# Pages CMS website

Astro website using ReallySimpleDocs 1.5.0 and Basecoat 1.2.1. Includes the marketing site, pricing, comparisons, and product documentation. Documentation comes from the OSS and hosted release artifacts; this repository owns presentation and assembly.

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

Edit public pages in the owning product repository. See [website architecture](ARCHITECTURE.md) for artifact validation, navigation and rendering, and [marketing](MARKETING.md) for page guidelines.

## Theme and layout

`src/styles/theme.css` uses Inter and JetBrains Mono, neutral light/dark surfaces and primary controls, green focus ring, sidebar colors, and radii. Basecoat controls retain their default styling. RDS uses its Nova style with website-specific sidebar/header slots. The brand icon retains its green light/dark variants.

Configure site identity and redirects in `astro.config.mjs`. Edit home, pricing, help, and shared navigation copy in Pages CMS or in `src/content/site/`. English uses the unsuffixed JSON files. Other languages use suffixes such as `.ja.json` and `.pt-BR.json`. The footer switches to the same page in the selected language. On English-only marketing pages, the selected language prefix keeps the visitor on the same content. Each translated page suggests the visitor’s preferred browser language when it is supported and differs from the page language. Choosing a language saves that preference in local storage. Dismissing the suggestion saves only the dismissal.

The animated homepage demo stores translated article fields in `src/content/acme-demo.json`. Edit them under **Homepage demo** in Pages CMS. Dates, filenames and authors are shared. With sibling source checkouts the build reads the app’s UI labels from the core and hosted translation catalogs. Builds using extracted reference artifacts use the checked-in label snapshot.

Each translated marketing page uses its JSON `title` and `description` for search and social previews. The page URL determines its language, canonical URL and alternate-language links.

## Validation

Run `npm run validate` to test and build with the checked-in release archive. This works without sibling product checkouts.

When editing product docs, rebuild both references as described in [local setup](#run-locally), then run `npm run validate:local`. This checks the local inputs without replacing the release archive.

Tests cover artifact validation, source ownership, navigation merging, page metadata and RDS adaptation. Output checks cover all docs routes (including the unlisted reference), Pro notices, search input, Markdown/LLM exports, redirects and internal links/fragments. Browser checks cover search, badges, copy controls, theme switching, and the mobile sidebar.

After building, run `npx --yes wrangler@4.171.0 dev --local --config wrangler.production.jsonc` and point `bash scripts/check-deployment.sh http://127.0.0.1:8787` at the local Worker. This checks ordinary HTML, direct Markdown and Markdown requested with the Accept header. Astro preview alone serves static files without the Worker.

## Publishing

Staging runs as the [beta Preview](https://beta-website.pages-cms.workers.dev) of the `website` Worker. Run `npm run build:staging` to build and verify the site from the checked-in reference archive, then `npm run deploy:preview` to publish it. Its app links point to the [staging app](https://staging-app.pages-cms.workers.dev).

GitHub Actions validates pull requests and pushes to `main`. New commits cancel outdated checks on the same pull request. To check a branch before opening a pull request, run `gh workflow run validate.yml --ref BRANCH`. A successful push to `main` updates staging. Check the preview and copy the full commit SHA from the successful run.

With production approval, open **Actions → Deploy to production → Run workflow**, select `main` and enter that SHA. From the repository, the equivalent command is `gh workflow run deploy.yml --ref main -f sha=FULL_COMMIT_SHA`. The workflow checks the staging result, rebuilds that revision for production and checks the live endpoint. If verification fails after upload, inspect the active version in Cloudflare before retrying or rolling back.

Keep Workers Builds disabled. Restrict both GitHub environments (`staging` and `production`) to `main` and configure `CLOUDFLARE_API_TOKEN` in each.

Cloudflare manages the custom domain for the `website` Worker. Keep `route` and `routes` out of `wrangler.production.jsonc` so Wrangler skips domain updates on release. If the Worker is recreated, attach `pagescms.org` in Cloudflare before verifying the deployment.

Both [pagescms.org](https://pagescms.org) and [website.pages-cms.workers.dev](https://website.pages-cms.workers.dev) serve production.

Cloudflare builds use the generated public documentation in `release-inputs/public-docs.tar.gz`. Run `npm run docs:update` here to rebuild and check both sibling projects’ references and refresh the archive. Install dependencies in all three repositories first. To package existing references, use `npm run docs:pack` with the same directory overrides as local development.

Both commands package the manifests and their listed files with normalized metadata. They extract the new archive, test and build the site against it, and replace the previous archive only after verification succeeds. Review and commit the archive with the documentation release.

Coordinate publication with the hosted feature rollout. Verify the production project Billing screen before advertising a specific Pro price, and have the service owner review the updated privacy and terms pages. Preserve the previous static deployment for rollback.
