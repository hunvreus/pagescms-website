import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import pagesCmsDocs from './src/integrations/docs.mjs';

const redirects = {
  '/chat/': 'https://discord.com/invite/5UYD7CMZ6H',
  '/tos/': '/terms/',
  // Documentation URLs published before 3.0; keep each one working.
  '/docs/guides/creating-custom-field/': '/docs/extending/custom-field/',
  '/docs/guides/installing/': '/docs/self-hosting/',
  '/docs/guides/installing/self-host/': '/docs/self-hosting/node/',
  '/docs/guides/installing/vercel/': '/docs/self-hosting/vercel/',
  '/docs/guides/installing/github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/upgrading-to-2/': '/docs/self-hosting/upgrading/',
  '/docs/guides/migrating-collaborators/': '/docs/self-hosting/upgrading/',
  '/docs/self-hosting/migrating-collaborators/': '/docs/self-hosting/upgrading/',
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
  '/docs/guides/github-app/': '/docs/self-hosting/github-app/',
  '/docs/guides/install-local/': '/docs/self-hosting/',
  '/docs/guides/install-self-host/': '/docs/self-hosting/node/',
  '/docs/guides/install-vercel/': '/docs/self-hosting/vercel/',
};

export default defineConfig({
  site: 'https://pagescms.org',
  trailingSlash: 'ignore',
  redirects,
  integrations: [sitemap({
    filter: (url) => {
      const path = new URL(url).pathname;
      return !path.startsWith('/og/') && !['/404', '/404/', '/404.html', '/home-full-app/'].includes(path) && !Object.hasOwn(redirects, path);
    },
  }), {
    name: 'legacy-sitemap-url',
    hooks: {
      'astro:build:done': ({ dir }) =>
        copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir)),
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
      url: 'https://pagescms.org',
      favicon: 'favicon.svg',
      socialImage: 'social-card.png',
      pageSocialImage: '/og/docs/{slug}.png',
    },
    components: {
      SidebarHeader: './src/components/SidebarHeader.astro',
      SidebarFooter: './src/components/SidebarFooter.astro',
      ContentHeader: './src/components/ContentHeader.astro',
      Head: './src/components/DocsHead.astro',
    },
  })],
});
