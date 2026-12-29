import { load } from 'js-yaml';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { existsSync, readFileSync } from 'node:fs';
import { docUrl } from '../src/lib/menu.js';
import { readDocMetadata } from '../src/lib/doc-metadata.js';
import { languages, localePath, translatedPages } from '../src/lib/site-locales.js';
import { readArtifact } from './sync-docs.mjs';
const core = readArtifact(process.env.PAGESCMS_REFERENCE_DIR || '../pagescms/public/reference', { hosted: false });
const hosted = readArtifact(process.env.PAGESCMS_HOSTED_REFERENCE_DIR || '../pagescms-hosted/public/reference', { hosted: true });
const docCards = new Map();
for (const [path, source] of [...core.files, ...hosted.files]) {
  const slug = path.replace(/^docs\//, '').replace(/\.md$/, '');
  docCards.set(docUrl(slug), `/og/docs/${slug}.png`);
  assert.ok(existsSync(`dist${docUrl(slug)}index.html`), `Missing HTML: ${slug}`);
  assert.ok(existsSync(`dist/docs/${slug}.md`), `Missing Markdown: ${slug}`);
  const markdown = readFileSync(`dist/docs/${slug}.md`, 'utf8');
  assert.ok(!markdown.includes('\0'), `Unresolved Markdown placeholder in ${slug}`);
  // The renderer must preserve regex anchors and quotes inside validation examples.
  for (const line of source.split('\n').filter(line => /^\s+(pattern|regex):\s+/.test(line))) {
    assert.ok(markdown.includes(line), `Changed validation example in ${slug}: ${line}`);
  }
}
const pricingPage = new JSDOM(readFileSync('dist/pricing/index.html', 'utf8')).window.document;
const siteFeatures = [
  ['Open saved pages', 'Included'],
  ['Live preview', 'Not included'],
  ['Deployment status', 'Not included'],
  ['Admin menu on your website', 'Included'],
];
for (const [feature, free] of siteFeatures) {
  const row = [...pricingPage.querySelectorAll('tbody tr')].find(item => item.querySelector('th')?.textContent.trim() === feature);
  assert.ok(row, `Missing pricing row for ${feature}`);
  const card = pricingPage.querySelectorAll('article')[free === 'Included' ? 0 : 1];
  assert.ok([...card.querySelectorAll('li')].some(item => item.textContent.trim() === feature), `Missing plan benefit: ${feature}`);
  assert.deepEqual([...row.querySelectorAll('td')].map(cell => cell.textContent.trim()), [free, 'Included'], feature);
}
const proLink = new URL(pricingPage.querySelector('[data-pro-link]').href);
assert.equal(proLink.pathname, '/');
assert.equal(proLink.searchParams.get('upgrade'), pricingPage.querySelector('input[name="billing-period"]:checked').value);
const paid = readFileSync('dist/docs/guides/cloud-storage/index.html', 'utf8');
assert.match(paid, /Only available with a <a href="\/pricing\/"[^>]*>Pro subscription<\/a> on <a [^>]*>hosted Pages CMS<\/a>/);
const sidebar = paid.match(/<aside id="sidebar"[\s\S]*?<\/aside>/)?.[0];
assert.ok(sidebar);
assert.doesNotMatch(sidebar, /class="badge[" ]/);
assert.doesNotMatch(paid, /{%|{{/);
assert.match(paid, /data-icon="hugeicons-info"/);
assert.match(paid, /<section class="text-inherit"><p>Only available with a <a href="\/pricing\/"[^>]*>Pro subscription<\/a> on <a href="https:\/\/(?:staging-app\.pages-cms\.workers\.dev|app\.pagescms\.org)\/"[^>]*>hosted Pages CMS<\/a>\.<\/p><\/section><\/div>/);
assert.match(paid, /data-icon="hugeicons-(?:copy|search|panel-left)"/);
assert.doesNotMatch(paid.replace(/<button\b[^>]*\bdata-copy(?:="")?[^>]*>[\s\S]*?<\/button>/g, ''), /<svg[^>]*class="[^"]*lucide/);
const cloudDescription = 'Store project media in an S3-compatible bucket instead of your GitHub repository.';
assert.ok(paid.includes(`name="description" content="${cloudDescription}"`));
assert.ok(!paid.slice(paid.indexOf('<body')).includes(cloudDescription));
const free = readFileSync('dist/docs/billing/index.html', 'utf8');
assert.doesNotMatch(free, /Only available with a Pro subscription on hosted Pages CMS/);
assert.match(free, /<a href="https:\/\/(?:staging-app\.pages-cms\.workers\.dev|app\.pagescms\.org)\/"[^>]*>hosted Pages CMS<\/a>/);
assert.match(free, /<section class="text-inherit"><p>Only available on <a [^>]*>hosted Pages CMS<\/a>\.<\/p><\/section>/);

const index = JSON.parse(readFileSync('dist/docs/search-index.json', 'utf8'));
for (const slug of ['admin-menu', 'website-preview', 'deployment-status']) {
  const path = '/docs/guides/' + slug;
  const markdown = readFileSync('dist' + path + '.md', 'utf8');
  const pro = slug !== 'admin-menu';
  assert.equal(readDocMetadata(markdown).plan === 'pro', pro, slug);
  const notice = pro ? 'Only available with a Pro subscription on hosted Pages CMS.' : 'Only available on hosted Pages CMS.';
  assert.ok(markdown.includes(notice), slug);
  assert.ok(readFileSync('dist' + path + '/index.html', 'utf8').replace(/<[^>]*>/g, '').includes(notice), slug);
  assert.ok(index.documents.some(p => p.path === path + '/'), slug);
}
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
// Every redirect is a real 301 in _redirects and lands on a built page or file
// (and, when present, an existing anchor).
const redirects = new Map(readFileSync('dist/_redirects', 'utf8').trim().split('\n').map(line => {
  const [from, to, status] = line.split(' ');
  assert.match(status, to.startsWith('http') ? /^302$/ : /^301$/, line);
  return [from, to];
}));
assert.ok(redirects.size > 40, 'Redirects were not generated');
const resolves = (to) => {
  const [path, fragment] = to.split('#');
  if (/\.\w+$/.test(path)) return existsSync(`dist${path}`);
  const output = `dist${path.replace(/\/$/, '')}/index.html`;
  if (!existsSync(output)) return false;
  const html = readFileSync(output, 'utf8');
  return !/http-equiv="refresh"/.test(html) && (!fragment || html.includes(`id="${fragment}"`));
};
for (const [from, to] of redirects) {
  if (!to.startsWith('http')) assert.ok(resolves(to), `Broken redirect: ${from} -> ${to}`);
}
// URLs Google indexed or the pre-3.0 site linked (scripts/indexed-urls.txt) must still resolve.
for (const url of readFileSync('scripts/indexed-urls.txt', 'utf8').split('\n').filter(line => line && !line.startsWith('#'))) {
  assert.ok(redirects.has(url) || resolves(url), `Indexed URL no longer resolves: ${url}`);
}
// Check local page and fragment links, including old redirect destinations.
let checked = 0;
for (const [path] of [...core.files, ...hosted.files]) {
  const url = docUrl(path.replace(/^docs\//, '').replace(/\.md$/, ''));
  const source = readFileSync(`dist${url}index.html`, 'utf8');
  for (const [, href] of source.matchAll(/href="(\/docs\/[^"?]*|#[^"]+)"/g)) {
    const [pathPart, fragment] = href.split('#');
    const target = pathPart || url;
    if (target.endsWith('.md')) { assert.ok(existsSync(`dist${target}`), href); continue; }
    const output = `dist${target.replace(/\/$/, '')}/index.html`;
    assert.ok(existsSync(output), `Broken link in ${url}: ${href}`);
    if (fragment) {
      const html = target === url ? source : readFileSync(output, 'utf8');
      const id = decodeURIComponent(fragment);
      assert.equal(html.split(` id="${id}"`).length - 1, 1, `Expected one anchor in ${url}: ${href}`);
    }
    checked++;
  }
}
console.log(`Verified ${core.files.size + hosted.files.size} docs, search, Pro metadata, exports, redirects, and ${checked} internal links.`);

// The sitemap should list canonical HTML pages, excluding redirects and previews.
const origin = 'https://pagescms.org';
const imageOrigin = paid.includes('href="https://staging-app.pages-cms.workers.dev/"')
  ? 'https://beta-website.pages-cms.workers.dev'
  : origin;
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
const routes = {
  ...JSON.parse(readFileSync('.astro/reallysimpledocs/markdown-routes.json', 'utf8')),
  ...JSON.parse(readFileSync('.astro/site-markdown.json', 'utf8')),
};
assert.deepEqual(new Set(Object.keys(routes)), paths);
const directory = readFileSync('dist/llms.txt', 'utf8');
const robots = readFileSync('dist/robots.txt', 'utf8');
for (const path of ['/llms.txt', '/llms-full.txt', '/docs/reference.md']) assert.ok(robots.includes(origin + path));
for (const [, path] of directory.matchAll(/\]\(https:\/\/pagescms\.org(\/[^)]+)\)/g)) {
  assert.ok(existsSync('dist' + path) && /\.(md|txt)$/.test(path), path);
}
assert.equal(readDocMetadata(readFileSync('dist/docs/guides/cloud-storage.md', 'utf8')).plan, 'pro');
assert.match(readFileSync('dist/pricing.md', 'utf8'), /Custom roles and granular permissions \| Not included \| Included/);
assert.match(readFileSync('dist/compare/decap.md', 'utf8'), /\| Feature \| Pages CMS \| Decap CMS \|/);
assert.doesNotMatch(readFileSync('dist/index.md', 'utf8'), /Star4\.2k|Starred by developers at|\n\[\n/);
for (const url of urls) {
  assert.equal(url.origin, origin);
  const html = readFileSync(`dist${url.pathname}index.html`, 'utf8');
  const markdown = routes[url.pathname];
  assert.ok(html.includes(`rel="alternate" type="text/markdown" href="${origin}${markdown}"`), url.pathname);
  assert.ok(html.includes(`rel="describedby" type="text/plain" href="${origin}/llms.txt"`), url.pathname);
  const content = readFileSync('dist' + markdown, 'utf8');
  assert.equal(readDocMetadata(content).url, url.href, markdown);
  assert.match(content, /^# .+/m, markdown);
  if (url.pathname.startsWith('/docs/')) assert.ok(directory.includes(`](${origin}${markdown})`), markdown);
  assert.ok(html.includes(`rel="canonical" href="${url.href}"`), `Incorrect canonical: ${url.pathname}`);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `Duplicate canonical: ${url.pathname}`);
  const imagePath = docCards.get(url.pathname) || '/assets/social-card.png';
  for (const attribute of ['property="og:image"', 'name="twitter:image"']) {
    assert.ok(html.includes(`${attribute} content="${imageOrigin}${imagePath}"`), `Incorrect ${attribute} on ${url.pathname}`);
  }
  const png = readFileSync(`dist${imagePath}`);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', imagePath);
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], imagePath);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex|http-equiv="refresh"/i, url.pathname);
}
for (const path of ['/', '/astro-cms/', '/agencies/', '/pricing/', '/privacy/', '/terms/', '/data-processing/', '/docs/', '/compare/decap/']) assert.ok(paths.has(path), path);
for (const path of ['/chat/', '/tos/', '/home-full-app/', ...redirects.keys()]) assert.ok(!paths.has(path), path);
console.log(`Verified ${paths.size} canonical sitemap pages.`);

// Landing pages use the homepage actions and expose the visible FAQ to search.
const home = new JSDOM(readFileSync('dist/index.html', 'utf8')).window.document;
function checkLinkIcon(action) {
  const icon = action.querySelector('svg[aria-hidden="true"][data-icon]');
  const expected = action.getAttribute('href').startsWith('/docs/') ? 'hugeicons-book' : 'hugeicons-arrow-right';
  assert.equal(icon?.dataset.icon, expected, action.outerHTML);
  assert.ok(icon.previousSibling?.textContent.trim(), action.outerHTML);
}
function checkBlockActions(doc, expected) {
  const actions = doc.querySelectorAll('main article h3 ~ div a, main article p + div a');
  assert.equal(actions.length, expected, doc.title);
  for (const action of actions) {
    assert.ok(action.matches('.btn[data-variant="outline"]:not([data-size])'), action.outerHTML);
    checkLinkIcon(action);
  }
  for (const action of doc.querySelectorAll('[data-setup-actions] button')) {
    const icon = action.querySelector('svg[aria-hidden="true"][data-icon]');
    assert.ok(icon && icon.previousSibling?.textContent.trim(), action.outerHTML);
  }
}
checkBlockActions(home, 4);
for (const [file, count] of [['help/index', 4], ['404', 1], ['pricing/index', 2]]) {
  const page = new JSDOM(readFileSync('dist/' + file + '.html', 'utf8')).window;
  const links = page.document.querySelectorAll('main a.btn[data-variant="outline"]');
  assert.equal(links.length, count, file);
  links.forEach(checkLinkIcon);
  page.close();
}
assert.ok(sidebar.indexOf('Fields') > sidebar.indexOf('Configuration'));
assert.ok(sidebar.indexOf('Guides') > sidebar.indexOf('Fields'));
const sidebarGroups = [...JSDOM.fragment(sidebar).querySelectorAll('[role="group"]')];
const groupByTitle = title => sidebarGroups.find(group => group.querySelector('h3')?.textContent.trim() === title);
const guides = groupByTitle('Guides');
assert.ok(groupByTitle('Self-hosting'));
for (const [slug, section] of [
  ['integrations', 'Frameworks'],
  ['migration', 'Migration'],
  ['publishing', 'Publishing'],
]) {
  const menu = guides.querySelector(`a[href^="/docs/${slug}/"]`).closest('details');
  assert.equal(menu.querySelector('summary').textContent.trim(), section);
}
const footerGroups = home.querySelector('footer nav[aria-labelledby="footer-product"]').parentElement;
const guideLinks = [...footerGroups.querySelectorAll(':scope > nav[aria-labelledby="footer-frameworks"] a')];
assert.deepEqual([...footerGroups.querySelectorAll(':scope > nav h2')].map(heading => heading.textContent),
  ['Product', 'Use cases', 'Frameworks', 'Compare', 'Project']);
const footerLinks = id => [...footerGroups.querySelectorAll(`nav[aria-labelledby="footer-${id}"] a`)]
  .map(link => link.getAttribute('href'));
assert.deepEqual(footerLinks('product'), [
  '/#repository-heading', '/pricing/', '/docs/quick-start/', '/docs/self-hosting/', '/docs/api/', '/docs/mcp/', process.env.PUBLIC_APP_URL || 'https://app.pagescms.org',
]);
const hosting = [
  ['github-pages-cms', 'GitHub Pages'], ['vercel-cms', 'Vercel'],
  ['netlify-cms', 'Netlify'], ['cloudflare-pages-cms', 'Cloudflare Pages'],
];
const useCases = ['static-site-cms', 'git-based-cms', ...hosting.map(([slug]) => slug)];
assert.deepEqual(footerLinks('use-cases'), [...useCases.map(slug => '/' + slug + '/'), '/agencies/']);
for (const [slug, platform] of hosting) {
  assert.equal(footerGroups.querySelector(`a[href="/${slug}/"]`).textContent.trim(), 'CMS for ' + platform);
}
const frameworkIds = ['astro', 'hugo', 'jekyll', 'eleventy', 'nextjs'];
const landingPaths = frameworkIds.map(id => `/${id}-cms/`);
function checkExampleLink(doc, markdown, slug) {
  assert.doesNotMatch(doc.querySelector('main').textContent, /Reviewed /, slug);
  assert.doesNotMatch(markdown, /Reviewed /, slug);
  const link = doc.querySelector('main a.btn[data-variant="outline"][href^="https://github.com/pagescms/"][href$="-blog-template"]');
  assert.ok(link, slug);
  assert.ok(markdown.includes(link.href), slug);
  checkLinkIcon(link);
}
for (const slug of useCases) {
  assert.ok(paths.has('/' + slug + '/'), slug);
  const doc = new JSDOM(readFileSync('dist/' + slug + '/index.html', 'utf8')).window.document;
  assert.equal(doc.querySelectorAll('main h1').length, 1);
  assert.equal(doc.querySelectorAll('main #setup ol > li').length, 3);
  assert.deepEqual([...doc.querySelectorAll('main figure pre code')].map(code => code.dataset.language), ['yaml', 'markdown']);
  const length = doc.querySelector('meta[name="description"]').content.length;
  assert.ok(length >= 120 && length <= 160, slug + ' description length: ' + length);
  const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
  const faq = graph.find(node => node['@type'] === 'FAQPage');
  assert.deepEqual(faq.mainEntity.map(item => [item.name, item.acceptedAnswer.text]),
    [...doc.querySelectorAll('.accordion details')].map(item =>
      ['summary', 'p'].map(selector => item.querySelector(selector).textContent.trim())));
  const exported = readFileSync('dist/' + slug + '.md', 'utf8');
  checkExampleLink(doc, exported, slug);
  if (hosting.some(([id]) => id === slug)) {
    const guide = '/docs/publishing/' + slug.replace(/-cms$/, '') + '/';
    assert.ok(paths.has(guide) && doc.querySelector(`main a[href="${guide}"]`), guide);
  }
  assert.ok(exported.includes(doc.querySelector('h1').textContent));
  assert.ok(directory.includes('](https://pagescms.org/' + slug + '.md)'), slug);
}
const expectedLinks = [...landingPaths, '/frameworks/'];
assert.ok(home.querySelector('main a[href="/frameworks/"]'));
assert.equal(guideLinks.at(-1).textContent.trim(), 'All frameworks');
const comparePage = new JSDOM(readFileSync('dist/compare/index.html', 'utf8')).window.document;
const compareMarkdown = readFileSync('dist/compare.md', 'utf8');
const compareGraph = JSON.parse(comparePage.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
const compareItems = compareGraph.find(node => node['@type'] === 'ItemList').itemListElement;
const compareCards = comparePage.querySelectorAll('main ul[aria-label="Comparisons"] > li');
assert.equal(compareCards.length, compareItems.length);
compareCards.forEach((card, index) => {
  const { name, url } = compareItems[index];
  const action = card.querySelector('a.btn[data-variant="outline"]');
  assert.equal(action.textContent.trim(), name);
  assert.equal(new URL(action.getAttribute('href'), origin).href, url);
  checkLinkIcon(action);
  assert.ok(existsSync('dist' + card.querySelector('h2 img').getAttribute('src')));
  assert.ok(card.querySelector('p').textContent.trim(), name);
  assert.ok(compareMarkdown.includes(`[${name}](${url})`), name);

  const path = new URL(url).pathname;
  const comparison = new JSDOM(readFileSync('dist' + path + 'index.html', 'utf8')).window.document;
  assert.equal(comparison.querySelector('main header').firstElementChild.tagName, 'H1');
  assert.equal(comparison.querySelector('h1').textContent, name);
  const migration = path.replace('/compare/', '/docs/migration/');
  assert.ok(paths.has(migration) && comparison.querySelector(`main a[href="${migration}"]`), migration);
  assert.ok(comparison.querySelector('main time[datetime]')?.parentElement.textContent.includes('Reviewed '), path);
  const table = comparison.querySelector('main table');
  const columns = [...table.querySelectorAll('th[scope="col"]')].map(cell => cell.textContent.trim());
  assert.deepEqual(columns, ['Feature', ...name.split(' vs ')]);
  assert.ok(table.tBodies[0].rows.length);
  for (const row of table.tBodies[0].rows) {
    assert.ok(row.querySelector('th[scope="row"]'));
    const labels = [...row.querySelectorAll('td [aria-hidden="true"]')].map(el => el.textContent.trim());
    assert.deepEqual(labels, columns.slice(1), path);
  }
  const markdown = readFileSync('dist' + path.slice(0, -1) + '.md', 'utf8');
  assert.ok(markdown.includes('| ' + columns.join(' | ') + ' |'), path);
  assert.ok(comparison.querySelector('main a[href="/compare/"]'));
  comparison.defaultView.close();
});
comparePage.defaultView.close();

const directoryPage = new JSDOM(readFileSync('dist/frameworks/index.html', 'utf8')).window.document;
const allGuides = [...paths].filter(path => path.startsWith('/docs/integrations/')).sort();
assert.equal(directoryPage.querySelectorAll('h1').length, 1);
assert.deepEqual([...directoryPage.querySelectorAll('main a[href^="/docs/integrations/"]')].map(a => a.getAttribute('href')).sort(), allGuides);
const directoryGraph = JSON.parse(directoryPage.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
for (const path of landingPaths) assert.ok(directoryPage.querySelector(`main a[href="${path}"]`), path);
const directoryMarkdown = readFileSync('dist/frameworks.md', 'utf8');
for (const link of directoryPage.querySelectorAll('main a[href^="/docs/integrations/"]')) {
  assert.ok(directoryMarkdown.includes(`[${link.textContent.trim()}](${origin}${link.getAttribute('href')})`), link.outerHTML);
}
assert.doesNotMatch(directoryMarkdown, /\]\([^)\n]+\)\[|\[\]\(/);
const starters = JSON.parse(readFileSync('src/content/frameworks/starters.json', 'utf8'));
const cards = directoryPage.querySelectorAll('main [data-framework]');
assert.equal(cards.length, Object.keys(starters).length);
assert.equal(cards.length, 12);
assert.ok(directoryPage.querySelector('main.max-w-6xl'));
assert.ok(cards[0].parentElement.classList.contains('min-[74rem]:grid-cols-4'));
const otherFramework = directoryPage.querySelector('main ul + section[aria-labelledby="other-framework"]');
const [getStarted, howItWorks] = otherFramework.querySelectorAll('a.btn');
assert.equal(getStarted.href, home.querySelector('header[data-site-nav] a.btn').href);
assert.equal(howItWorks.getAttribute('href'), '/docs/how-it-works/');
checkLinkIcon(getStarted);
checkLinkIcon(howItWorks);
const guideURLs = Array.from(cards, card => new URL(card.querySelector('p + div a').getAttribute('href'), origin).href);
assert.deepEqual(directoryGraph.find(node => node['@type'] === 'ItemList').itemListElement.map(item => item.url), guideURLs);
for (const card of cards) {
  const id = card.dataset.framework;
  const { kind } = starters[id];
  const root = id + '-' + kind;
  const repo = 'https://github.com/pagescms/' + root + '-template';
  const guidePath = '/docs/integrations/' + id + '/';
  assert.ok(card.querySelector('h2 img'));
  for (const image of card.querySelectorAll('img')) {
    assert.ok(image.closest('h2') && existsSync('dist' + image.getAttribute('src')), id);
    assert.doesNotMatch(image.getAttribute('src'), /github/);
  }
  assert.equal(card.querySelector('h2 svg'), null);
  const links = card.querySelectorAll('p + div a, a.btn');
  assert.equal(links.length, 3);
  const [guide, source, create] = links;
  assert.equal(guide.textContent.trim(), 'Docs');
  assert.equal(source.textContent.trim(), 'GitHub');
  assert.equal(card.querySelectorAll('a.btn').length, 1);
  assert.equal(card.querySelectorAll('svg').length, 1);
  assert.ok(create.matches('.btn.w-full[data-variant="outline"]:not([data-size])'));
  assert.equal(create.textContent.trim(), `Create ${card.querySelector('h2').textContent.trim()} site`);
  const destination = new URL(getStarted.href);
  destination.searchParams.set('template', root);
  assert.equal(create.getAttribute('href'), destination.href);
  checkLinkIcon(create);
  assert.equal(guide.getAttribute('href'), paths.has(guidePath) ? guidePath : repo + '/blob/HEAD/GUIDE.md');
  assert.equal(source.getAttribute('href'), repo);
  for (const link of links) assert.ok(directoryMarkdown.includes(new URL(link.getAttribute('href'), origin).href), id);
  assert.ok(!existsSync(`dist/${root}.zip`), root);
  assert.ok(!directoryMarkdown.includes('/' + root + '.zip'));
}
directoryPage.defaultView.close();
assert.equal(home.querySelector('#footer-frameworks').textContent, 'Frameworks');
assert.deepEqual(guideLinks.map(link => link.getAttribute('href')).sort(), expectedLinks.sort());
for (const path of landingPaths) {
  assert.ok(paths.has(path), path);
  assert.equal(home.querySelectorAll(`footer a[href="${path}"]`).length, 1, path);
}
for (const slug of [...frameworkIds.map(id => id + '-cms'), 'agencies']) {
  if (slug === 'agencies') assert.ok(home.querySelector('main a[href="/' + slug + '/"]'));

  const guide = new JSDOM(readFileSync(`dist/${slug}/index.html`, 'utf8')).window.document;
  assert.equal(guide.querySelectorAll('h1').length, 1);
  checkBlockActions(guide, slug === 'agencies' ? 5 : 0);
  const rows = guide.querySelectorAll('[data-demo-row]');
  assert.equal(rows.length, home.querySelectorAll('[data-demo-row]').length, slug);
  assert.equal(new Set([...rows].map(row => row.querySelector('[data-demo-entry]').textContent)).size, rows.length);
  const graph = JSON.parse(guide.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
  const questions = graph.find(node => node['@type'] === 'FAQPage').mainEntity;
  assert.ok(questions.length > 0);
  assert.deepEqual(questions.map(item => [item.name, item.acceptedAnswer.text]),
    [...guide.querySelectorAll('.accordion details')].map(item =>
      ['summary', 'p'].map(selector => item.querySelector(selector).textContent.trim())));
  assert.equal(guide.querySelectorAll('main [data-setup-actions]').length, 2);
  for (const form of guide.querySelectorAll('[data-setup-actions]')) {
    assert.match(form.dataset.copied, /paste.+chat/i);
    assert.match(form.querySelector('[data-manual-copy]').textContent, /paste.+Codex/i);
  }
  assert.equal(guide.querySelectorAll('main [data-setup-actions] .btn[data-size="lg"]').length, 4);
  const exported = readFileSync('dist/' + slug + '.md', 'utf8');
  assert.ok(directory.includes('](https://pagescms.org/' + slug + '.md)'), slug);
  assert.doesNotMatch(exported, /\)\[|Star4\.2k|Starred by developers at/);
  for (const link of guide.querySelectorAll('main a.btn[href^="/"]')) {
    assert.ok(exported.includes('](' + origin + link.getAttribute('href') + ')'), link.outerHTML);
  }
  if (slug === 'agencies') {
    const example = guide.querySelector('section[aria-labelledby="client-sites"]');
    checkLinkIcon(example.querySelector('a.btn[href="/pricing/"]'));
    for (const copy of [example.textContent, exported]) {
      assert.ok(copy.includes('10 sites on Free'));
      assert.ok(copy.includes('pull request in GitHub'));
      assert.ok(copy.includes('US$58 a month across all 12 sites'));
    }
  } else {
    const ctas = guide.querySelectorAll('main [aria-labelledby="starter-title"] a.btn');
    assert.equal(ctas.length, 3);
    assert.ok(ctas[0].matches('[data-size="lg"]:not([data-variant])'));
    assert.ok(ctas[1].matches('[data-size="lg"][data-variant="outline"]'));
    ctas.forEach(checkLinkIcon);
    const id = slug.slice(0, -4);
    const logos = guide.querySelector('main h1').previousElementSibling.querySelectorAll('img');
    const expectedLogos = ['/logos/' + starters[id].logo];
    if (id === 'astro') expectedLogos.push('/logos/svgl/astro-icon-dark.svg');
    assert.deepEqual([...logos].map(img => img.getAttribute('src')), expectedLogos, slug);
    for (const logo of logos) assert.equal(logo.getAttribute('alt'), '', slug);
    const root = id + '-blog';
    const readExample = file => readFileSync('src/content/frameworks/examples/' + file, 'utf8');
    const config = readExample(id + '.yml');
    const { content, media } = load(config);
    const setup = guide.querySelector('#setup');
    assert.doesNotMatch(setup.textContent, /Generating configuration/);
    assert.deepEqual(load(setup.querySelector('pre code').textContent).content, content);
    if (id === 'astro') assert.ok(content[0].fields.some(f => f.name === 'date' && f.type === 'date'));
    const exampleCode = readExample(id === 'astro' ? 'astro.content.config.ts.txt' : id + '.md');
    if (id !== 'astro') {
      const { cover, date } = load(exampleCode.split('---')[1]);
      if (id === 'jekyll') {
        assert.match(guide.querySelectorAll('figure figcaption')[1].textContent, /^\d{4}-\d{2}-\d{2}-/);
      } else {
        assert.ok(date instanceof Date && Number.isFinite(date.getTime()), id);
      }
      assert.ok(cover.startsWith(media.output + '/'), id);
    }
    assert.match(exported, /Each save creates a commit you can review in GitHub/);
    assert.equal(guide.querySelector('#comparison-heading'), null);
    const benefits = guide.querySelector('[aria-labelledby="framework-benefits"]');
    assert.equal(benefits.querySelectorAll('article').length, 3, id);
    assert.equal(benefits.querySelectorAll('article [aria-hidden="true"][data-markdown-exclude]').length, 3, id);
    assert.equal(benefits.querySelectorAll('a').length, 1, id);
    const compare = benefits.querySelector('a[href="/compare/"][data-size="lg"][data-variant="outline"]');
    assert.ok(compare, id);
    checkLinkIcon(compare);
    assert.ok(exported.includes(config.trim()), id);
    assert.ok(guide.querySelector('#setup'));
    const create = new URL(getStarted.href);
    create.searchParams.set('template', root);
    assert.equal(ctas[0].getAttribute('href'), create.href);
    assert.ok(exported.includes(create.href));
    checkExampleLink(guide, exported, slug);
    assert.equal(ctas[2].href, `https://github.com/pagescms/${root}-template`);
    assert.ok(!guide.querySelector('main a[download]'));
    assert.ok(!exported.includes('/' + root + '.zip'));
    assert.ok(guide.querySelector(`a[href="/docs/integrations/${id}/"]`));
    const [form, example] = guide.querySelectorAll('figure pre code');
    assert.equal(form.textContent.trim(), config.trim());
    const sample = id === 'astro' ? 'src/content.config.ts' : content[0].path + '/' + guide.querySelectorAll('figure figcaption')[1].textContent;
    assert.equal(example.textContent.trim(), exampleCode.trim(), sample);
  }
  guide.defaultView.close();
}
home.defaultView.close();

const astroGuide = readFileSync('docs/integrations/astro.md', 'utf8');
for (const file of ['.pages.yml', 'src/content.config.ts']) {
  const source = readFileSync('src/content/frameworks/examples/' + (file === '.pages.yml' ? 'astro.yml' : 'astro.content.config.ts.txt'), 'utf8');
  assert.ok(astroGuide.includes(source.trim()), 'Astro guide drifted from ' + file);
}

// Every language switch and search alternate should land on a built translation of the same page.
for (const page of translatedPages) {
  for (const lang of languages) {
    const path = localePath(lang.code, page);
    assert.ok(paths.has(path), path);
    const html = readFileSync(`dist${path}index.html`, 'utf8');
    assert.ok(html.includes(`<html lang="${lang.code}">`), path);
    const document = new JSDOM(html.slice(0, html.indexOf('</head>') + 7)).window.document;
    const section = page.split('/')[1] || 'home';
    const suffix = lang.code === 'en' ? '' : '.' + lang.code;
    const copy = JSON.parse(readFileSync(`src/content/site/${section}${suffix}.json`, 'utf8'));
    if (section === 'home') {
      const page = new JSDOM(html).window.document;
      const { features } = JSON.parse(readFileSync(`src/content/site/pricing${suffix}.json`, 'utf8'));
      for (const [title, plan, guide] of [
        [features.livePreview, 'Pro', 'website-preview'],
        [features.editMenu, 'Free', 'admin-menu'],
        [features.deployments, 'Pro', 'deployment-status'],
      ]) {
        const card = page.querySelector(`main a[href="/docs/guides/${guide}/"]`)?.closest('article');
        assert.equal(card?.querySelector('h3')?.textContent, title, path);
        assert.equal(card.querySelector('.badge')?.textContent, plan, path);
        assert.ok(!copy.roadmap.some(item => item.title === title), title);
      }
      assert.ok(page.querySelector('[data-live-preview] input[data-title]'), path);
      assert.ok(page.querySelector('[data-demo-sidebar="' + copy.website.label + '"]'), path);
      page.defaultView.close();
    }
    const title = section === 'home' ? copy.title : copy.title + ' | Pages CMS';
    assert.equal(document.title, title, path);
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      assert.equal(document.querySelector(selector)?.content, copy.description, path);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      assert.equal(document.querySelector(selector)?.content, title, path);
    }
    assert.equal(document.querySelector('meta[property="og:locale"]')?.content, lang.og, path);
    if (section === 'home') {
      const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
      assert.equal(graph.find(node => node['@type'] === 'SoftwareApplication').description, copy.description, path);
    }
    document.defaultView.close();
    for (const { code } of languages) {
      const alternate = localePath(code, page);
      assert.ok(html.includes(`id="footer-language-${code}" data-language="${code}" role="menuitem"`), path);
      assert.ok(html.includes(`hreflang="${code}" href="${origin}${alternate}"`), path);
      assert.ok(html.includes(`href="${alternate}" lang="${code}" hreflang="${code}"`), path);
    }
    assert.ok(html.includes(`hreflang="x-default" href="${origin}${page}"`), path);
  }
}

// Language switches on English-only pages serve the original content at the selected prefix.
for (const base of [...paths].filter(path => [...useCases.map(slug => '/' + slug + '/'), ...landingPaths, '/frameworks/', '/agencies/', '/terms/', '/privacy/', '/data-processing/'].includes(path) || path.startsWith('/compare/'))) {
  for (const { code } of languages.filter(language => language.code !== 'en')) {
    const localized = localePath(code, base);
    const html = readFileSync(`dist${localized}index.html`, 'utf8');
    assert.ok(!paths.has(localized), localized);
    assert.ok(html.includes(`rel="canonical" href="${origin}${base}"`), localized);
    assert.ok(html.includes('<html lang="en">'), localized);
    assert.ok(html.includes(`href="${localized}" lang="${code}" aria-current="page"`), localized);
  }
}
