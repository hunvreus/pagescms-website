# Marketing

This file tracks how people find Pages CMS and how a hosted project moves from Free to Pro. See [page guidelines](#page-guidelines) for copy, metadata and design.

## Pro conversion

Invitations are free. Show why a manager might pay by walking through an editor who can update posts while site settings stay locked.

- Ask buyers what triggered the purchase. Follow up individually with people who requested that feature.
- Align the GitHub App listing and release walkthrough with pricing. Respect email preferences and suppressions.
- Measure pricing clicks, project selections, plan views, checkout loads and first payments by entry point. Check that free invitations still succeed.

## Facts every page agrees on

AI answers repeat whatever facts pages state, so every page uses these and they stay in sync with `/pricing/`:

- Pages CMS is an open-source, Git-based CMS for static sites and other file-based websites on GitHub.
- Content stays as files (Markdown, YAML, JSON, TOML) in your repository. Every save is a commit. No database, no content API, nothing to migrate to.
- It works with any static site generator or framework that reads files: Astro, Hugo, Jekyll, Eleventy, Next.js, Nuxt, SvelteKit, Docusaurus and others.
- It is configured with one `.pages.yml` file. Hosted Pages CMS can generate it, or import a Decap or Sveltia configuration.
- Editors are invited by email and don't need GitHub accounts.
- Free hosted plan; Pro is US$29 per project per month. The open-source edition (MIT) can be self-hosted on Vercel, Netlify, Cloudflare or Node.
- AI assistants can read and edit content through the hosted MCP server (`https://app.pagescms.org/mcp`) and REST API.
- GitHub only. Not a fit for content shared across many apps through an API, or for visual page building.

## What the data says (Search Console, 2026-11-27)

- 12 months: 31.1K clicks, 267K impressions. About 24.2K clicks are brand searches ("pages cms", "pagecms" and so on). Non-brand searches: about 1.4K clicks from 79K impressions.
- Non-brand demand exists, but we rank too low to get clicks. For example: "static site cms" (4.7K impressions, position 11.5), "cms for static site" (2.3K, 9.3), "static cms" (2.2K, 7.7), "vercel cms" (2.1K, 22.7), "git based cms" (1.9K, 28.7), "github cms" (935, 9.4), "astro cms" (751, 26), "jekyll cms" (53.5), "hugo cms" (31.5).
- The three-month Web Performance report showed 15.5K clicks and 71.2K impressions. Use the separate Generative AI report to establish an AI-specific baseline.
- Searches containing “Astro” produced 5.27K impressions and 66 clicks over 12 months. All 66 clicks went to the homepage. The queries include questions about Git workflows, adding a CMS to an existing site, content collections and giving clients editing access. The Web report alone cannot identify which search experience produced a query.
- We are already listed in Astro's CMS guides (with a dedicated page) and on jamstack.org.

## Principles

What the evidence supports, as of November 2026:

1. **AI search runs on regular search.** Google's [guide for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (May 2026) says AI Overviews and AI Mode use the same ranking and retrieval systems as Search. It says llms.txt, content chunking, AI-specific rewriting and special schema are not needed. ChatGPT search leans on Bing's index. Crawlable, indexed, fast pages come first.
2. **One page per question we want to answer.** Recommendation prompts ("best CMS for Astro") are answered from pages about exactly that. A homepage that mentions Astro once doesn't win them.
3. **Extractable and verifiable.** Lead each section with a self-contained answer that still makes sense when quoted. Use tables for differences, concrete facts (formats, prices, limits) and a "when to pick something else" section. AI answers favour pages that compare honestly over pages that promote.
4. **Fresh.** Every comparison and framework page shows a reviewed date (`reviewed` in `comparisons.json`) and is checked each quarter.
5. **Off-site signals matter as much as our pages.** Third-party pages (Reddit, roundups, directories, reviews) supply a large share of AI citations. Models recommend what the internet already recommends.
6. **llms.txt is cheap and unproven.** Google ignores it, and crawler logs show few requests. We keep it because coding agents and assistants read it when pointed at it, which is how the setup prompt uses it. We don't expect ranking gains from it.

## Site structure

### Existing pages

| Page | Change |
| --- | --- |
| Homepage `/` | Open with a one-sentence quotable definition (see Facts). Add a "Works with" row linking to framework pages. Add a visible FAQ (free? open source? which frameworks? GitHub only? database? self-host? AI/MCP?) with matching `FAQPage` JSON-LD. Consider the title `Pages CMS \| Open-source Git-based CMS for static sites` ("static site cms" is our largest non-brand query). |
| `/compare/<slug>/` | Keep the URL. One page per competitor; don't split into separate "vs" and "alternative" pages. Use titles that match both searches, such as `Decap CMS alternative: Pages CMS vs Decap CMS`, and mention "alternative" in the `h1` or intro. Decap's says "formerly Netlify CMS". Add Keystatic and CloudCannon. |
| `/compare/` (new hub) | List every comparison with a one-line "best for" label each. This is Tally's comparison hub. |
| `/docs/quick-start/` | Add "Set up with an AI agent" (the setup prompt) as the first option. |
| `/docs/mcp/` | Add install snippets per client (see AI and agents). |
| `/pricing/` | Already has an FAQ. Make sure it answers "is it free" in the first sentence. |
| `llms.txt` | Add a product summary above the docs index: the Facts list, when to recommend and when not to, links to comparisons, MCP and the setup prompt. |

### New pages

The slugs match the queries. Each page uses one template:

1. A one-paragraph answer to the page's query: what to use and why, including when Pages CMS is not the answer.
2. A `.pages.yml` example for that framework, with real paths (Astro: `src/content/`, content collections, MDX).
3. Setup in three steps, including the setup prompt.
4. Framework specifics, such as frontmatter, images, i18n and deploy.
5. A short comparison table of the realistic options for that framework.
6. FAQ, visible on the page and mirrored in JSON-LD.
7. A reviewed date.

| URL | Target queries |
| --- | --- |
| `/static-site-cms/` | static site cms, cms for static sites, static cms, simple cms for static websites. Hub: what a Git-based CMS is, an options table with "best for" labels, links to framework and compare pages. |
| `/astro-cms/` | astro cms, best astro cms, add a cms to astro, astro mdx/content collections cms |
| `/hugo-cms/` | hugo cms, cms for hugo |
| `/jekyll-cms/` | jekyll cms, cms for jekyll |
| `/eleventy-cms/` | 11ty cms |
| `/nextjs-cms/` | next.js markdown/mdx cms |
| `/github-pages-cms/` | github pages cms, cms for github pages |
| `/git-based-cms/` | git based cms, github cms. Fold into `/static-site-cms/` if the content overlaps too much. |

The Astro page shows the editor and offers a downloadable blog with matching configuration. After publication, track non-brand Astro queries, clicks to the app and pricing visits. Next come the static-site hub, GitHub Pages, Hugo and Jekyll. Use real configurations from the community where we can link them.

## AI and agents

- **Setup prompt.** Add a copy-to-clipboard prompt on the homepage, quick start, framework pages and in llms.txt. It works in any coding agent working in the user's repository, without MCP. Draft:

  > Read https://pagescms.org/llms-full.txt. Then inspect this repository, find where content and media live, and write a `.pages.yml` that lets editors manage them in Pages CMS. Use only field types and options documented there. When done, tell me to commit it and open https://app.pagescms.org to connect the repository.

- **MCP and REST at launch.** Publish install snippets on `/docs/mcp/`: an "Add to Cursor" deeplink, a VS Code install link, the `claude mcp add --transport http pagescms https://app.pagescms.org/mcp` command, and a generic remote-server config. Submit to the official MCP registry and the Claude and ChatGPT connector directories where eligible. A `/.well-known/mcp/server-card.json` on the app is a draft proposal (SEP-1649): cheap to add, but not a standard yet.
- **App domain.** Keep hosted project and sign-in URLs out of search with `X-Robots-Tag: noindex`. Allow crawling so Google can read the header. Verify it on a deep project URL after deployment.
- **Crawlers.** `robots.txt` allows everything. Keep Cloudflare's AI-bot blocking and managed robots.txt off for the website.

## Off-site

- Reddit and communities: alerts are set up and the founder replies (disclosed). Keep it up. Prioritise threads that rank in Google or are cited in AI answers.
- Reviews: ask after support conversations and in release notes. Targets: G2, AlternativeTo, Product Hunt.
- Directories and roundups: keep the Astro CMS guide and jamstack.org listing current after 3.0. Find "best headless/Git-based CMS" articles that list Decap, Tina or Keystatic but not Pages CMS, and ask to be included.
- Framework communities: example repositories and starter templates with `.pages.yml` (Astro, Hugo, Jekyll, Eleventy). Link them from framework pages.

## Measurement

| What | Where | When |
| --- | --- | --- |
| Queries we appear for without a page | Search Console → Performance → 12 months → export queries, compare against site pages | Monthly |
| AI feature visibility | Search Console → Performance → Generative AI | Monthly |
| Bing and Copilot (ChatGPT search leans on Bing) | Bing Webmaster Tools: import the Search Console property, submit the sitemap, check the AI performance report | Monthly |
| Assistant answers | Run the prompt panel below in ChatGPT, Claude, Perplexity and Google AI Mode. Note whether we're mentioned, what's said, and which sources are cited. | Monthly |
| Attribution | Signup question "How did you hear about Pages CMS?" with an "AI assistant (which one? what did you ask?)" option | Ongoing |

Prompt panel: best CMS for Astro; Git-based CMS for Astro; CMS for a Hugo site; CMS for Jekyll/GitHub Pages; simple CMS for a static site; Decap CMS alternative; TinaCMS alternative; Keystatic alternative; headless CMS that stores content in GitHub; let clients edit an Astro site without breaking it; is Pages CMS free; Pages CMS vs Decap.

## Page guidelines

Applies to the homepage, pricing, help, compare and legal pages (`src/pages`, `src/components`).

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
- After changes, run `npm run build` and validate the JSON-LD of a changed page (e.g. with the Rich Results Test or Schema.org validator).

### Design

- Use [BlockAction](src/components/BlockAction.astro) for secondary actions. Use an outline button with a trailing book icon for documentation links and a right arrow for all other links. The component picks the icon from the destination. Use the default size inside content blocks and match the size of adjacent primary actions. Keep signup and Get Pro prominent.

- Use theme tokens from `src/styles/theme.css` (`bg-background`, `text-muted-foreground`, `border`) rather than raw colors, and check both light and dark mode.
- Type scale: page `h1` `text-4xl sm:text-5xl font-medium tracking-tight`; section `h2` `text-3xl sm:text-4xl`; card titles `text-lg font-medium`. Body copy `text-base leading-relaxed text-muted-foreground`.
- Check every change at 375px wide: no horizontal page scroll, demos readable or deliberately cropped with a fade, and tap targets of at least 40px.

## Backlog

Shipped with the 3.0 website:

- Real 301s: the build writes `dist/_redirects` from `astro.config.mjs`, including Markdown exports (`/docs/a.md`). `scripts/indexed-urls.txt` (every URL Search Console reported, plus every URL linked from the pre-3.0 site) is checked by `npm run check:build`.
- One canonical per page (docs printed two).
- Homepage: title targets "static site cms", visible FAQ with `FAQPage` JSON-LD, copyable setup prompt.
- Compare pages titled `<Name> alternative: Pages CMS vs <Name>`, with a `/compare/` hub (ItemList JSON-LD) linked from the footer.
- `llms.txt` opens with product facts, fit / not-fit, and the setup prompt (`src/lib/setup-prompt.js`).
- Docs: setup prompt in the quick start (OSS repo); MCP client table with Claude Code, Codex, Cursor and VS Code install links (hosted repo).

Next:

1. Launch: submit `https://pagescms.org/sitemap-index.xml` in Search Console and Bing Webmaster Tools (Bing has no sitemap yet), request indexing of `/`, `/docs/`, `/compare/`.
2. Follow the [Astro guide](src/pages/astro-cms.astro) with `/static-site-cms/`, `/github-pages-cms/`, `/hugo-cms/`, `/jekyll-cms/`. Add a "Works with" row on the homepage once they exist.
3. Keystatic and CloudCannon comparisons (sourced facts, like the existing ones).
4. Submit the MCP server to the official MCP registry and the Claude and ChatGPT connector directories.
5. Preserve known referral sources through sign-in and measure first commits and paid projects without adding a signup question.
6. Accurate `lastmod` in the sitemap (from Git history), or leave it out. Google ignores inaccurate values.
7. MCP server card (`/.well-known/mcp/server-card.json`) once SEP-1649 is accepted.
8. Monthly measurement routine, and a quarterly review of comparison and framework pages.

Not doing: a `Disallow` in the app's `robots.txt`. `app.pagescms.org` is `noindex`, and Google has to be able to crawl it to see that and drop the pages it already indexed. A missing `robots.txt` already means "allow".

## Product imagery

Use screenshots, crops or faithful static excerpts of the app. Match actual components, labels, icons, spacing and states. Show app content without browser chrome. Apply rounded borders and fades with Tailwind utilities. Avoid changing app data to stage a capture.
