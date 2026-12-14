import { setupPrompt } from '../lib/setup-prompt.js';
import navigation from '../../docs/docs.json';
import documentation from '../generated/documentation.json';
import { docUrl } from '../lib/menu.js';
import { docAvailabilityNote } from '../lib/doc-metadata.js';

// Product facts first: assistants read this file to describe and recommend Pages CMS.
// Keep in sync with /pricing/, the homepage FAQ and MARKETING.md.
const summary = [
  '## About',
  '',
  '- Works with any site that reads content from repository files: Astro, Hugo, Jekyll, Eleventy, Next.js, Nuxt, SvelteKit, Docusaurus and others. The site\'s build and hosting stay the same.',
  '- [For agencies](https://pagescms.org/agencies/): client handoff, collaborator roles and per-project billing.',
  '- [CMS for Astro](https://pagescms.org/astro-cms/): example .pages.yml for content collections, images and Markdown, with guidance for MDX.',
  '- Configured with one `.pages.yml` file at the repository root. Hosted Pages CMS can generate it, or import a Decap or Sveltia configuration.',
  '- Editors are invited by email and do not need GitHub accounts.',
  '- Pricing: hosted Free plan; Pro is US$29 per project per month (custom roles, granular permissions, cloud storage, higher API/MCP/AI allowances). The MIT-licensed core can be self-hosted on Vercel, Netlify, Cloudflare or Node.js. Details: https://pagescms.org/pricing/',
  '- AI assistants can read and edit content through the hosted MCP server at https://app.pagescms.org/mcp and the REST API. Changes use the user\'s permissions and are commits. Details: https://pagescms.org/docs/mcp/',
  '- GitHub only today; GitLab and Forgejo are planned.',
  '- A good fit for: developers and agencies who build file-based sites and want non-technical editors to update content without touching code or Git.',
  '- Not a fit for: content shared across many apps through a content API, visual page building, or repositories hosted outside GitHub.',
  '- Comparisons with Decap CMS, Sveltia CMS, TinaCMS, Sanity, Contentful and WordPress: https://pagescms.org/compare/',
  '',
  '## Set up with a coding agent',
  '',
  'In the repository of the site, ask a coding agent (Claude Code, Cursor, Codex…):',
  '',
  `> ${setupPrompt}`,
];

export function GET() {
  const pages = documentation.pages as Record<string, { title: string; description: string; availability?: string; plan?: string }>;
  const lines = ['# Pages CMS', '', '> Pages CMS is an open-source, Git-based CMS for websites whose content lives in a GitHub repository. Editors get forms, rich text and a media library; every save is a commit to Markdown, YAML, JSON or TOML files. No database, no content API.', '', ...summary, ''];
  const walk = (nodes: unknown[]) => {
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      const item = node as { slug?: string; items?: unknown[] };
      if (item.items) walk(item.items);
      else if (item.slug && pages[item.slug]) {
        const page = pages[item.slug];
        const note = docAvailabilityNote(page);
        lines.push(`- [${page.title}](https://pagescms.org${docUrl(item.slug)}): ${page.description}${note ? ` ${note}` : ''}`);
      }
    }
  };
  for (const group of navigation.menu) {
    if (group.label) lines.push(`## ${group.label}`, '');
    walk(group.items);
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
