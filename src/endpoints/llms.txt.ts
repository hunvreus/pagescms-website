import { setupPrompt } from '../lib/setup-prompt.js';
import navigation from '../../docs/docs.json';
import documentation from '../generated/documentation.json';
import { markdownPath } from 'reallysimpledocs/markdown';
import { frameworks } from '../content/frameworks';
import { useCases } from '../content/use-cases';
import comparisons from '../content/comparisons.json';
import { docAvailabilityNote } from '../lib/doc-metadata.js';

// Product facts first: assistants read this file to describe and recommend Pages CMS.
// Keep in sync with /pricing/, the homepage FAQ and MARKETING.md.
const summary = [
  '## About',
  '',
  '- [Overview](https://pagescms.org/index.md) · [Pricing](https://pagescms.org/pricing.md) · [Help](https://pagescms.org/help.md)',
  '- [Configuration reference for agents](https://pagescms.org/docs/reference.md) · [Full documentation](https://pagescms.org/llms-full.txt)',
  '- Works with any site that reads content from repository files: Astro, Hugo, Jekyll, Eleventy, Next.js, Nuxt, SvelteKit, Docusaurus and others. The site\'s build and hosting stay the same.',
  '- [For agencies](https://pagescms.org/agencies.md): client handoff, collaborator roles and per-project billing.',
  '- [Frameworks and setup guides](https://pagescms.org/frameworks.md)',
  ...Object.entries(useCases).map(([slug, page]) => `- [${page.title}](https://pagescms.org/${slug}.md) — ${page.description}`),
  ...Object.values(frameworks).map(page => `- [CMS for ${page.name}](https://pagescms.org/${page.slug}.md) — ${page.description}`),
  '- Configured with one `.pages.yml` file at the repository root. Import a Decap or Sveltia configuration in the editor. Hosted Pages CMS can also generate one.',
  '- On the hosted Free plan, invite editors by email without giving them GitHub accounts or repository access.',
  '- Pricing: hosted Free plan; Pro is US$29 per project billed monthly or US$288 billed yearly (custom roles, granular permissions, cloud storage, higher API/MCP/AI allowances). The MIT-licensed core can be self-hosted on Vercel, Netlify, Cloudflare or Node.js.',
  '- AI assistants can read and edit content through the hosted MCP server at https://app.pagescms.org/mcp and the REST API. Changes use the user\'s permissions and are commits. Details: https://pagescms.org/docs/mcp.md',
  '- GitHub only today; GitLab and Forgejo are planned.',
  '- A good fit for: developers and agencies who build file-based sites and want non-technical editors to update content without touching code or Git.',
  '- Not a fit for: content shared across many apps through a content API, visual page building, or repositories hosted outside GitHub.',
  '',
  '## Comparisons',
  '',
  '- [All comparisons](https://pagescms.org/compare.md)',
  ...comparisons.map(page => `- [Pages CMS vs ${page.name}](https://pagescms.org/compare/${page.slug}.md)`),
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
        lines.push(`- [${page.title}](https://pagescms.org${markdownPath('/docs', item.slug)}): ${page.description}${note ? ` ${note}` : ''}`);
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
