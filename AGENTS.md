# AI Agent Guidelines for Pages CMS Documentation

Guidelines for AI agents working on the documentation website.

## Writing Style

- **Concise**: Keep sentences short. Remove filler words.
- **Direct**: Lead with the action or key information.
- **Technical**: Assume readers are developers. Don't over-explain basics.
- **Process-driven**: Prefer step-by-step instructions that a human or agent can follow successfully without guesswork.

Always try to first describe the feature or concept as concisely first, then provide
details (e.g. options) and then example if relevant.

## Content Rules

- Avoid bold formatting inside callouts and alerts.

- Prefer procedural guidance over broad explanation when the page is about setup, installation, migration, or upgrade.
- Keep upgrade and setup pages action-oriented: prerequisites, exact changes, verification.
- Do not add generic `Related docs` sections.
- Do not add speculative `Common issues` or troubleshooting sections.
- Only call out a trap when it is a clear, common failure mode already known from the product or codebase.
- If cross-linking is needed, place the link where the reader needs it in the relevant step or paragraph.

## Structure

### Presentation

Use Markdown for documentation content and Basecoat 1.x markup for explicit components. Do not introduce Nunjucks tags. Legacy decorative Lucide tags in release inputs are removed by the website adapter. For outlined contextual links, use `class="badge" data-variant="outline"`.

### Tables

Prefer tables over long lists when showing structured data (paths, permissions, options).

### Code Blocks

- Use `bash` for shell commands
- Keep examples minimal—show only what's necessary
- Add comments sparingly, only when the command isn't self-explanatory

## Documentation ownership and navigation

Public pages and `docs/public/docs.json` belong in the owning OSS or hosted repository. This website owns layout and rendering. Synced Markdown and `docs/docs.json` are generated RDS inputs. `src/generated/documentation.json` contains generated page metadata. Never edit these inputs directly.

Groups and submenus require stable, globally unique IDs. Matching containers merge recursively and must have identical definitions and the same parent. OSS entries keep their order; hosted entries append. Each source's slugs must resolve within its own artifact. Do not copy pages between repos to extend navigation.

```json
{
  "menu": [
    {
      "type": "group",
      "id": "getting-started",
      "label": "Getting started",
      "items": ["index", "quick-start"]
    }
  ]
}
```

## Page metadata

Every source page requires `title` and `description` frontmatter.

| Attribute | When to specify | Website behavior |
| --- | --- | --- |
| `availability: hosted` | Required on hosted-only pages, including free features; omit on shared OSS pages. | Adds a hosted-only notice and preserves deployment scope in text exports. |
| `plan: pro` | Required when the primary feature requires Pro; omit on free, overview, billing, and mixed/free-allowance pages. | Adds a page-top subscription alert. |

These attributes are independent. Do not infer Pro from hosted ownership. For paid sections of otherwise free pages, describe the limitation inline instead of adding page-level `plan`. Do not duplicate metadata in navigation.

```yaml
---
title: Cloud storage
description: Connect project media to S3-compatible storage.
availability: hosted
plan: pro
---
```

Run `pnpm reference:build` in both product repos before `npm test` and `npm run build` here. Run `pnpm reference:check` in OSS. Source artifacts include hashed navigation and must agree on the core version.

## Formatting

- Use backticks for: file paths, commands, environment variables, code references
- Use bold for: UI elements, key terms on first use
- Use tables for: structured data, comparisons, reference lists
- Avoid: excessive headings, redundant explanations, long paragraphs
- Avoid: imagined problems, generic best-practice padding, and “you may run into” sections unless the trap is obvious and proven

For a shared page with a hosted-only subsection, omit page-level `availability` and label that subsection "Hosted only" inline. Add new public pages to the owning repo's `docs/public/docs.json` unless intentionally unlisted (for example, the compact reference). Hosted-only pages belong in the hosted repo; do not place them in OSS. Markdown and LLM exports retain deployment and subscription information as plain text notes.

## Website stack

Use Astro and the published `reallysimpledocs` package, with Basecoat 1.x. Configure the package through `astro.config.mjs` and public component slots; do not edit `node_modules`. Keep adaptation in `scripts/sync-docs.mjs`. Use the Basecoat Nova preset to match the app’s radix-nova components. Reuse app theme tokens, radius scale, focus treatment, scrollbar styles, and sidebar spacing in `src/styles/theme.css`. Keep other Basecoat control defaults intact; check the actual app component before adding an override. Run `npm test`, `npm run build`, and `npm run check:build` after pipeline changes.

## Product imagery

Marketing previews may use faithful static excerpts of existing app UI, as requested by the user. Match actual components, labels, icons, spacing, and states; do not invent controls or toolbars. Use screenshots or crops where a static excerpt would lose fidelity. Show app content without browser chrome. Apply rounded borders and fades with Tailwind utilities. Do not edit app data merely to stage a capture.

## Documentation content and availability

- Keep `description` as search/SEO metadata. Do not insert it automatically into article content. Write any needed introduction explicitly in the body.
- Use a page-top availability alert for hosted-only pages; distinguish Pro-only from hosted features available on Free. For mixed pages, state requirements at the relevant section.
- Keep Fields directly accessible as a top-level navigation group. Put editing tasks in Guides.
- Public documentation explains configuration, tasks, deployment, or extension contracts. Keep UI styling specifications and implementation internals in codebase documentation. Billing content should answer concrete subscription questions.

- Use Hugeicons for interface icons, including documentation controls and alerts. Availability notices use the Basecoat Alert structure with a green tint and an information icon without a title.

- Documentation navigation uses htmx to swap `#content` while preserving sidebar and search state. Keep metadata, history, TOC, copy controls, and accessible focus/announcements working across swaps. Links outside the docs and non-HTML resources stay native.

## Marketing pages

Applies to the homepage, pricing, help, compare and legal pages (`src/pages`, `src/components`). Documentation keeps the rules above.

### Copy

- Lead with the core idea: your content stays as files in your repository. There is no separate database, content API or system to migrate to.
- Name the concrete thing (Markdown, `.pages.yml`, a commit, an email invite). Avoid vague claims such as "a proper editing experience".
- Do not weaken accuracy for marketing. Plan limits, hosted-only features and "Soon" items must match the product and `/pricing/`.
- Prices: show `$0` / `$29` in price displays with `per project per month` for monthly per-project pricing; write `US$29` in running prose.
- Product mock-ups are decoration for assistive tech and crawlers. Do not use heading elements (`h1`–`h6`) inside demo UI. Use `p`/`div` with heading styles.
- Content duplicated for marquees or loops gets `aria-hidden="true"` and `tabindex="-1"` on interactive children.

### Metadata and SEO

- Every page goes through `MarketingPage` (or `MarketingMetadata` for the homepage) with a unique `title` and a 120–160 character `description`.
- Titles use `Page | Pages CMS`, matching the docs. Pass `fullTitle` when the title already contains "Pages CMS" (e.g. `Pages CMS vs Decap CMS`).
- Exactly one `h1` per page. Section titles are `h2`, sub-sections `h3`.
- `noindex` pages get no canonical. Indexable pages get a self-referencing canonical with a trailing slash.
- Structured data comes from `src/lib/structured-data.js` via the `structuredData` prop. Only describe what the page visibly says: no invented ratings, reviews or counts. FAQ JSON-LD must mirror the questions rendered on the page; keep the `SoftwareApplication` offers in sync with `/pricing/`.
- New compare pages add an entry in `src/content/comparisons.json`, including a unique `description`.
- Social images: marketing pages all use the brand card `public/assets/social-card.png`. Docs pages get a generated card (green, logo, "Docs › Group › Submenu" trail from `src/lib/docs-trail.js`, title, description) from `src/pages/og/docs/[...slug].png.ts`, wired through RSD's `site.pageSocialImage` in `astro.config.mjs`.
- Redirect every moved URL in `astro.config.mjs`; the build writes them to `dist/_redirects` as 301s for Cloudflare. Redirected and preview pages stay out of the sitemap. `scripts/indexed-urls.txt` lists URLs Google has indexed; `check:build` fails if one stops resolving.
- Search and AI-search strategy, the page plan and the backlog are in [MARKETING.md](MARKETING.md).
- After changes, run `npm run build` and validate the JSON-LD of a changed page (e.g. with the Rich Results Test or Schema.org validator).

### Design

- Use theme tokens from `src/styles/theme.css` (`bg-background`, `text-muted-foreground`, `border`) rather than raw colors, and check both light and dark mode.
- Type scale: page `h1` `text-4xl sm:text-5xl font-medium tracking-tight`; section `h2` `text-3xl sm:text-4xl`; card titles `text-lg font-medium`. Body copy `text-base leading-relaxed text-muted-foreground`.
- Check every change at 375px wide: no horizontal page scroll, demos readable or deliberately cropped with a fade, and tap targets of at least 40px.
