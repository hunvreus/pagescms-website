# Pages CMS website

## Architecture and content

- Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing the documentation pipeline or navigation. Record consequential or surprising decisions and their rationale there.
- This site renders product documentation. Edit public pages and navigation in the owning product repository. Rebuild its reference and verify the combined site. Never hand-edit generated inputs.
- When moving a published page, redirect its old URL in `astro.config.mjs`. For docs, verify both the page and its Markdown export.
- Use Astro, public ReallySimpleDocs APIs, documented Basecoat markup and Hugeicons. Keep theme tokens in `src/styles/theme.css`.
- Preserve keyboard focus, history, copy controls and announcements during documentation navigation. Keep ordinary links usable without JavaScript. Use green availability notices with an information icon and no title.
- Follow [MARKETING.md](MARKETING.md) for marketing, imagery and SEO.

## Testing and publishing

- Add regression cases beside related `scripts/*.test.mjs` tests. Use `node --test scripts/<file>.test.mjs` for a focused run. Check generated pages and exports in `scripts/check-build.mjs` when behavior depends on rendered output.
- Follow the [validation instructions](README.md#validation). For UI changes, check desktop and mobile layouts, theme switching, navigation and search in a browser.
- Follow the [publishing procedure](README.md#publishing). Obtain explicit approval before promoting a staged commit to production.
