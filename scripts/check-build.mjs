import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { docUrl } from '../src/lib/menu.js';
import { readArtifact } from './sync-docs.mjs';
const core = readArtifact(process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference', { hosted: false });
const hosted = readArtifact(process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference', { hosted: true });
for (const [path] of [...core.files, ...hosted.files]) {
  const slug = path.replace(/^docs\//, '').replace(/\.md$/, '');
  assert.ok(existsSync(`dist${docUrl(slug)}index.html`), `Missing HTML: ${slug}`);
  assert.ok(existsSync(`dist/docs/${slug}.md`), `Missing Markdown: ${slug}`);
}
const paid = readFileSync('dist/docs/guides/cloud-storage/index.html', 'utf8');
assert.match(paid, /Only available with a <a href="\/pricing\/"[^>]*>Pro subscription<\/a> on <a [^>]*>hosted Pages CMS<\/a>/);
const sidebar = paid.match(/<aside id="sidebar"[\s\S]*?<\/aside>/)?.[0];
assert.ok(sidebar);
assert.doesNotMatch(sidebar, /class="badge[" ]/);
assert.doesNotMatch(paid, /{%|{{/);
assert.match(paid, /data-icon="hugeicons-info"/);
assert.match(paid, /<section class="text-inherit"><p>Only available with a <a href="\/pricing\/"[^>]*>Pro subscription<\/a> on <a href="https:\/\/app\.(?:pages-cms\.workers\.dev|pagescms\.org)\/"[^>]*>hosted Pages CMS<\/a>\.<\/p><\/section><\/div>/);
assert.match(paid, /data-icon="hugeicons-(?:copy|search|panel-left)"/);
assert.doesNotMatch(paid.replace(/<button\b[^>]*\bdata-copy(?:="")?[^>]*>[\s\S]*?<\/button>/g, ''), /<svg[^>]*class="[^"]*lucide/);
const cloudDescription = 'Store project media in an S3-compatible bucket instead of your GitHub repository.';
assert.ok(paid.includes(`name="description" content="${cloudDescription}"`));
assert.ok(!paid.slice(paid.indexOf('<body')).includes(cloudDescription));
const free = readFileSync('dist/docs/billing/index.html', 'utf8');
assert.doesNotMatch(free, /Only available with a Pro subscription on hosted Pages CMS/);
assert.match(free, /<a href="https:\/\/app\.(?:pages-cms\.workers\.dev|pagescms\.org)\/"[^>]*>hosted Pages CMS<\/a>/);
assert.match(free, /<section class="text-inherit"><p>Only available on <a [^>]*>hosted Pages CMS<\/a>\.<\/p><\/section>/);

const index = JSON.parse(readFileSync('dist/docs/search-index.json', 'utf8'));
const searchPaid = index.documents.find(p => p.path === '/docs/guides/cloud-storage/');
assert.doesNotMatch(searchPaid.body, /Only available with a Pro subscription/);
assert.doesNotMatch(index.documents.find(p => p.path === '/docs/configuration/media/').body, /Only available with a Pro subscription/);
assert.match(searchPaid.body, /Keep large or numerous media files/);
assert.ok(index.documents.some(p => p.path === '/docs/configuration/localization/'));
for (const slug of ['authentication', 'caching', 'database']) {
  assert.equal(index.documents.some(p => p.path === `/docs/development/${slug}/`), false);
}
for (const slug of ['editing', 'translations']) {
  assert.ok(index.documents.some(p => p.path === `/docs/guides/${slug}/`));
}
assert.match(readFileSync('dist/docs/guides/cloud-storage.md', 'utf8').replace(/<[^>]*>/g, ''), /Only available with a Pro subscription on hosted Pages CMS/);
assert.match(readFileSync('dist/llms-full.txt', 'utf8').replace(/<[^>]*>/g, ''), /Only available with a Pro subscription on hosted Pages CMS/);
assert.match(readFileSync('dist/llms.txt', 'utf8'), /guides\/cloud-storage/);
assert.match(readFileSync('dist/llms.txt', 'utf8'), /Only available with a Pro subscription on hosted Pages CMS/);
assert.equal((readFileSync('dist/docs/reference/index.html', 'utf8').match(/<h1(?:\s|>)/g) || []).length, 1);
// Every documentation redirect must land on a built page and, when present, an existing anchor.
const redirects = Object.fromEntries([...readFileSync('astro.config.mjs', 'utf8').matchAll(/^\s*'(\/docs\/[^']*)': '([^']+)',$/gm)].map(match => [match[1], match[2]]));
assert.ok(Object.keys(redirects).length > 20, 'Documentation redirects were not found');
for (const [from, to] of Object.entries(redirects)) {
  assert.ok(readFileSync(`dist${from}index.html`, 'utf8').includes(to), `Missing redirect: ${from}`);
  const [path, fragment] = to.split('#');
  const target = readFileSync(`dist${path}index.html`, 'utf8');
  if (fragment) assert.ok(target.includes(`id="${fragment}"`), `Missing redirect anchor: ${to}`);
}
// Check local page and fragment links, including old redirect destinations.
let checked = 0;
for (const [path] of [...core.files, ...hosted.files]) {
  const url = docUrl(path.replace(/^docs\//, '').replace(/\.md$/, ''));
  const source = readFileSync(`dist${url}index.html`, 'utf8');
  for (const [, href] of source.matchAll(/href="(\/docs\/[^"?]*)"/g)) {
    const [target, fragment] = href.split('#');
    if (target.endsWith('.md')) { assert.ok(existsSync(`dist${target}`), href); continue; }
    const output = `dist${target.replace(/\/$/, '')}/index.html`;
    assert.ok(existsSync(output), `Broken link in ${url}: ${href}`);
    if (fragment) assert.ok(readFileSync(output, 'utf8').includes(`id="${decodeURIComponent(fragment)}"`), `Missing anchor in ${url}: ${href}`);
    checked++;
  }
}
console.log(`Verified ${core.files.size + hosted.files.size} docs, search, Pro metadata, exports, redirects, and ${checked} internal links.`);

// The sitemap should list canonical HTML pages, excluding redirects and previews.
const origin = 'https://pagescms.org';
const sitemapIndex = readFileSync('dist/sitemap-index.xml', 'utf8');
assert.equal(readFileSync('dist/sitemap.xml', 'utf8'), sitemapIndex);
const locations = (xml) => Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
const sitemaps = locations(sitemapIndex);
assert.ok(sitemaps.length > 0, 'Missing sitemap files');
assert.ok(readFileSync('dist/robots.txt', 'utf8').includes(`Sitemap: ${origin}/sitemap-index.xml`));
const urls = sitemaps.flatMap(url => {
  assert.equal(url.origin, origin);
  return locations(readFileSync(`dist${url.pathname}`, 'utf8'));
});
const paths = new Set(urls.map(url => url.pathname));
assert.equal(paths.size, urls.length, 'Duplicate sitemap pages');
for (const url of urls) {
  assert.equal(url.origin, origin);
  const html = readFileSync(`dist${url.pathname}index.html`, 'utf8');
  assert.ok(html.includes(`rel="canonical" href="${url.href}"`), `Incorrect canonical: ${url.pathname}`);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex|http-equiv="refresh"/i, url.pathname);
}
for (const path of ['/', '/pricing/', '/privacy/', '/terms/', '/docs/', '/compare/decap/']) assert.ok(paths.has(path), path);
for (const path of ['/chat/', '/tos/', '/home-full-app/', ...Object.keys(redirects)]) assert.ok(!paths.has(path), path);
console.log(`Verified ${paths.size} canonical sitemap pages.`);
