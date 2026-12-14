import { readdir, readFile, writeFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import TurndownService from 'turndown';
import { tables } from 'turndown-plugin-gfm';
import { withFrontmatter } from 'reallysimpledocs/markdown';
import { siteRoute } from '../src/lib/site-locales.js';

const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
converter.use(tables);
converter.addRule('question', {
  filter: 'summary',
  replacement: text => '\n\n### ' + text.trim() + '\n\n',
});

function marketingMarkdown(document) {
  const main = document.querySelector('main');
  const title = document.title;
  const url = document.querySelector('link[rel="canonical"]').href;
  const description = document.querySelector('meta[name="description"]').content;
  // Drop animated copies, demo content and controls while keeping accessible pricing labels.
  main.querySelectorAll('script, style, svg, [hidden], [aria-hidden="true"], [data-acme-demo], [data-markdown-exclude], button, fieldset, img[alt=""], caption.sr-only').forEach(node => node.remove());
  for (const link of main.querySelectorAll('[data-testimonials] a')) {
    const quote = link.querySelector('blockquote');
    const author = link.querySelector('figcaption p').textContent;
    link.before(quote);
    link.textContent = author;
  }
  for (const list of main.querySelectorAll('ul:has(> li h2)')) {
    list.replaceWith(...Array.from(list.children).flatMap(item => [...item.childNodes]));
  }
  for (const link of main.querySelectorAll('a[href]')) {
    link.setAttribute('href', link.href);
    if (link.closest('th')) link.before(' ');
    if (link.matches('a.btn + a.btn')) link.before(' · ');
  }
  for (const br of main.querySelectorAll('h1 br, h2 br')) br.replaceWith(' ');
  for (const sup of main.querySelectorAll('sup')) sup.replaceWith(' (' + sup.textContent + ')');
  for (const badge of main.querySelectorAll('h3 + .badge')) {
    badge.previousElementSibling.append(' (' + badge.textContent + ')');
    badge.remove();
  }
  const body = converter.turndown(main);
  return withFrontmatter(body + '\n', { title, description, url, language: document.documentElement.lang });
}

export async function exportMarketingPages(dir, origin) {
  // The compact configuration reference lives outside the documentation menu.
  const routes = { '/docs/reference/': '/docs/reference.md' };
  for (const path of await readdir(dir, { recursive: true })) {
    if (!path.endsWith('index.html') || path.startsWith('docs/')) continue;
    const pathname = '/' + path.slice(0, -'index.html'.length);
    const { language, page } = siteRoute(pathname);
    if (language.code !== 'en' && !page) continue;
    const html = await readFile(new URL(path, dir), 'utf8');
    if (!html.includes('type="text/markdown"')) continue;
    const { window } = new JSDOM(html, { url: origin + pathname });
    try {
      const alternate = window.document.querySelector('link[rel="alternate"][type="text/markdown"]');
      const target = new URL(alternate.href);
      if (target.origin !== origin || !target.pathname.endsWith('.md')) throw new Error('Invalid Markdown alternate for ' + path);
      await writeFile(new URL('.' + target.pathname, dir), marketingMarkdown(window.document));
      routes[pathname] = target.pathname;
    } finally {
      window.close();
    }
  }
  await writeFile('.astro/site-markdown.json', JSON.stringify(routes));
}
