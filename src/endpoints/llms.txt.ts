import navigation from '../../docs/docs.json';
import documentation from '../generated/documentation.json';
import { docUrl } from '../lib/menu.js';
import { docAvailabilityNote } from '../lib/doc-metadata.js';

export function GET() {
  const pages = documentation.pages as Record<string, { title: string; description: string; availability?: string; plan?: string }>;
  const lines = ['# Pages CMS', '', '> Documentation for the open-source editor and hosted Pages CMS.', ''];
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
