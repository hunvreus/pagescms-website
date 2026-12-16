import { existsSync } from 'node:fs';
import { copyFile, readdir, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { languages, siteRoute } from './src/lib/site-locales.js';
import sitemap from '@astrojs/sitemap';
import pagesCmsDocs from './src/integrations/docs.mjs';
import { exportMarketingPages } from './scripts/export-marketing.mjs';

const canonicalOrigin = 'https://pagescms.org';
const imageOrigin = new URL(process.env.PUBLIC_WEBSITE_URL || canonicalOrigin).origin;

const redirects = {
  '/chat/': 'https://discord.com/invite/5UYD7CMZ6H',
  '/tos/': '/terms/',
  '/demo/': '/',
  '/docs/guides/import/': '/docs/configuration/#import',
  '/docs/guides/publishing/': '/docs/how-it-works/#publishing',
  // Documentation URLs published before 3.0; keep each one working.
  '/docs/guides/creating-custom-field/': '/docs/extending/custom-field/',
  '/docs/guides/installing/': '/docs/self-hosting/',
  '/docs/guides/installing/self-host/': '/docs/self-hosting/node/',
  '/docs/guides/installing/vercel/': '/docs/self-hosting/vercel/',
  '/docs/guides/installing/github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/upgrading-to-2/': '/docs/self-hosting/upgrading/',
  '/docs/guides/migrating-collaborators/': '/docs/self-hosting/upgrading/',
  '/docs/self-hosting/migrating-collaborators/': '/docs/self-hosting/upgrading/',
  '/docs/development/': '/docs/',
  '/docs/development/environment-variables/': '/docs/self-hosting/environment-variables/',
  '/docs/development/fields/': '/docs/extending/field-api/',
  '/docs/development/authentication/': '/docs/guides/collaborators/',
  '/docs/development/caching/': '/docs/how-it-works/#caching',
  '/docs/guides/configure-content/': '/docs/quick-start/',
  '/docs/guides/configure-media/': '/docs/quick-start/#3-tell-it-where-media-goes',
  '/docs/development/database/': '/docs/self-hosting/environment-variables/#database-and-administration',
  '/docs/configuration/collaborators/': '/docs/guides/collaborators/',
  '/docs/configuration/content/fields/': '/docs/configuration/fields/',
  '/docs/configuration/content/editors/': '/docs/configuration/content/formats/',
  '/docs/configuration/content/list/': '/docs/configuration/fields/#lists',
  '/docs/configuration/content/operations/': '/docs/configuration/content/#operations',
  '/docs/configuration/overview/': '/docs/configuration/',
  '/docs/development/github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/creating-github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/environment-variables/': '/docs/self-hosting/environment-variables/',
  '/docs/guides/github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/install-local/': '/docs/self-hosting/',
  '/docs/guides/install-self-host/': '/docs/self-hosting/node/',
  '/docs/guides/install-vercel/': '/docs/self-hosting/vercel/',
  '/docs/guides/creating-a-custom-field/': '/docs/extending/custom-field/',
  '/docs/custom-fields/': '/docs/extending/custom-field/',
  '/docs/examples/': '/docs/configuration/',
  '/docs/fields/': '/docs/configuration/fields/',
  // Field pages before 2.0 used /docs/configuration/<type>-field/.
  ...Object.fromEntries(
    ['block', 'boolean', 'code', 'date', 'file', 'image', 'number', 'object', 'reference', 'rich-text', 'select', 'string', 'text', 'uuid']
      .map(type => [`/docs/configuration/${type}-field/`, `/docs/configuration/fields/${type}/`]),
  ),
};

// Old non-HTML URLs. These only exist in _redirects.
const fileRedirects = {
  '/CONTENT.md': '/llms-full.txt',
  '/media/screenshot.png': '/product/editor.png',
  '/media/screenshots/nextjs-edit-with-bg-light@2x.png': '/product/editor.png',
  '/media/screenshots/nextjs-edit-with-bg-dark@2x.png': '/product/editor.png',
};

// Astro's static redirects are meta-refresh pages served with a 200. Cloudflare
// reads _redirects from the assets directory and answers with a real 301.
// Every docs page also has a Markdown export (/docs/a/b.md), so moved pages
// redirect their export too, and section pages now exported as /docs/a/index.md
// keep answering at /docs/a.md.
async function redirectsFile(dir) {
  const markdown = (path) => {
    const page = path.split('#')[0].replace(/\/$/, '');
    return existsSync(new URL(`.${page}.md`, dir)) ? `${page}.md` : `${page}/index.md`;
  };
  const lines = [];
  for (const [from, to] of Object.entries(redirects)) {
    const status = to.startsWith('http') ? 302 : 301;
    lines.push(`${from} ${to} ${status}`);
    if (from.endsWith('/')) lines.push(`${from.slice(0, -1)} ${to} ${status}`);
    if (from.startsWith('/docs/')) lines.push(`${from.replace(/\/$/, '')}.md ${markdown(to)} 301`);
  }
  for (const entry of await readdir(new URL('docs/', dir), { recursive: true })) {
    if (!entry.endsWith('/index.md')) continue;
    const section = `/docs/${entry.slice(0, -'/index.md'.length)}`;
    if (!existsSync(new URL(`.${section}.md`, dir))) lines.push(`${section}.md ${section}/index.md 301`);
  }
  for (const [from, to] of Object.entries(fileRedirects)) lines.push(`${from} ${to} 301`);
  return `${[...new Set(lines)].join('\n')}\n`;
}

const localeCodes = languages.map(({ code }) => code.toLowerCase());
export default defineConfig({
  i18n: { defaultLocale: 'en', locales: localeCodes, routing: { prefixDefaultLocale: false } },
  site: canonicalOrigin,
  trailingSlash: 'ignore',
  redirects,
  integrations: [sitemap({
    i18n: { defaultLocale: 'en', locales: Object.fromEntries(languages.map(({ code }) => [code.toLowerCase(), code])) },
    filter: (url) => {
      const path = new URL(url).pathname;
      const { language, page } = siteRoute(path);
      if (language.code !== 'en' && !page) return false;
      return !path.startsWith('/og/') && !['/404', '/404/', '/404.html', '/home-full-app/'].includes(path) && !Object.hasOwn(redirects, path);
    },
  }), {
    name: 'cloudflare-build-files',
    hooks: {
      'astro:build:done': ({ dir }) => Promise.all([
        exportMarketingPages(dir, canonicalOrigin),
        copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir)),
        redirectsFile(dir).then(file => writeFile(new URL('_redirects', dir), file)),
      ]),
    },
  }, pagesCmsDocs({
    docsDir: './docs',
    routeBase: '/docs',
    style: 'nova',
    customCss: ['./src/styles/docs.css'],
    site: {
      title: 'Pages CMS',
      subtitle: 'Documentation',
      description: 'Configure, use, and extend Pages CMS.',
      url: canonicalOrigin,
      favicon: 'favicon.svg',
      socialImage: `${imageOrigin}/assets/social-card.png`,
      pageSocialImage: `${imageOrigin}/og/docs/{slug}.png`,
    },
    components: {
      SidebarHeader: './src/components/SidebarHeader.astro',
      SidebarFooter: './src/components/SidebarFooter.astro',
      ContentHeader: './src/components/ContentHeader.astro',
      Head: './src/components/DocsHead.astro',
    },
  })],
});
