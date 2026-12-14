import { defineMiddleware } from 'astro:middleware';
import { withFrontmatter } from 'reallysimpledocs/markdown';
import { docUrl } from './lib/menu.js';
import lunr from 'lunr';
import documentation from './generated/documentation.json';
import { docAvailabilityNote } from './lib/doc-metadata.js';
import { hugeicon } from './lib/hugeicons.js';

const pages = documentation.pages;
const appHref = new URL(import.meta.env.PUBLIC_APP_URL || 'https://app.pagescms.org').href.replaceAll('&', '&amp;');

function noticeHtml(page) {
  const note = docAvailabilityNote(page)
    .replace('Pro subscription', '<a href="/pricing/">Pro subscription</a>')
    .replace('hosted Pages CMS', `<a href="${appHref}">hosted Pages CMS</a>`);
  return `<div data-not-typeset class="alert border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" role="note" aria-label="Availability">${hugeicon('info')}<section class="text-inherit"><p>${note}</p></section></div>`;
}

function rebuildSearch(data) {
  for (const doc of data.documents) {
    if (pages[doc.slug]?.excludeAvailability) {
      doc.body = doc.body.replace(/Only available with a Pro subscription on hosted Pages CMS\s*\.\s*/g, '');
    }
  }
  const index = lunr(function () {
    this.ref('slug');
    this.field('title', { boost: 10 });
    this.field('breadcrumb', { boost: 8 });
    this.field('body');
    this.field('code', { boost: 0.2 });
    this.metadataWhitelist = ['position'];
    data.documents.forEach(doc => this.add(doc));
  });
  data.index = index;
  return JSON.stringify(data);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const pathname = context.url.pathname;
  if (!response.ok || (!pathname.startsWith('/docs/') && pathname !== '/llms-full.txt')) return response;
  const type = response.headers.get('content-type') || '';
  let content;
  if (pathname === '/docs/search-index.json') {
    content = rebuildSearch(await response.json());
  } else if (pathname === '/llms-full.txt') {
    content = await response.text();
    for (const [slug, page] of Object.entries(pages)) {
      const note = docAvailabilityNote(page);
      if (!note) continue;
      const path = slug === 'index' ? '/docs/' : `/docs/${slug.replace(/\/index$/, '')}/`;
      content = content.replace(`Source: https://pagescms.org${path}\n\n`, `Source: https://pagescms.org${path}\n\n> ${note}\n\n`);
    }
  } else {
    const isMarkdown = pathname.endsWith('.md');
    const slug = pathname.slice('/docs/'.length).replace(/\.md$/, '').replace(/\/$/, '') || 'index';
    const page = pages[slug] || pages[`${slug}/index`];
    if (!page || (!isMarkdown && !docAvailabilityNote(page))) return response;
    content = await response.text();
    if (isMarkdown) {
      const { title, description, plan, availability } = page;
      const note = docAvailabilityNote(page);
      if (note) content = content.replace(/^(# [^\n]+\n\n)/, `$1> ${note}\n\n`);
      const url = new URL(docUrl(slug), context.site).href;
      content = withFrontmatter(content, { title, description, url, plan, availability });
      response.headers.set('Content-Type', 'text/markdown; charset=utf-8');
    } else if (type.includes('text/html')) content = content.replace(/(<div\b[^>]*\bdata-doc-content(?:\s[^>]*)?>)/, `$1${noticeHtml(page)}`);
    else return response;
  }
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(content, { status: response.status, statusText: response.statusText, headers });
});
