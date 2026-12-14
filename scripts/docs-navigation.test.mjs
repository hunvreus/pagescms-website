import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { isDocsLink, prepareDocsResponse, cleanHistoryContent, installDocsNavigation } from '../src/lib/docs-navigation.js';

const page = title => `<!doctype html><html><head><title>${title}</title><meta name="description" content="${title} description"><meta property="og:title" content="${title}"><link rel="alternate" type="text/markdown" href="/docs/${title.toLowerCase()}.md"><script type="application/ld+json">{"headline":"${title}"}</script></head><body><aside id="sidebar"><details open><summary>Fields</summary><a href="/docs/first/">First</a><a href="/docs/second/">Second</a></details></aside><main id="content"><article><h1>${title}</h1><h2 id="details">Details</h2><pre><code>example</code></pre></article><aside><a href="#details" data-toc-link>Details</a></aside></main><div id="results"></div></body></html>`;
const dom = () => new JSDOM(page('First'), { url: 'https://pagescms.test/docs/first/', pretendToBeVisual: true });
const emit = (view, name, detail) => view.document.dispatchEvent(new view.CustomEvent(`htmx:${name}`, { detail }));

test('only boosts local documentation HTML links; anchors, downloads and new tabs stay native', () => {
  const { window } = dom();
  for (const [href, attrs, expected] of [
    ['/docs/second/', '', true], ['/docs/second/#details', '', true],
    ['/docs/', '', true], ['/docs/reference/', '', true],
    ['#details', '', false], ['/docs/first/#details', '', false],
    ['/pricing/', '', false], ['https://other.test/docs/', '', false],
    ['/docs/reference.md', '', false], ['/docs/search-index.json', '', false],
    ['/docs/second/', 'download', false], ['/docs/second/', 'target="_blank"', false],
    ['/docs/second/', 'hx-boost="false"', false],
  ]) {
    const wrapper = window.document.createElement('div');
    wrapper.innerHTML = `<a href="${href}" ${attrs}>Link</a>`;
    assert.equal(isDocsLink(wrapper.firstChild, window.location), expected, href);
  }
  window.close();
});

test('response snapshots retain metadata and history restores remove inert copy controls', () => {
  const { window } = dom();
  const prepared = prepareDocsResponse(page('Second'), window);
  const parsed = new window.DOMParser().parseFromString(prepared, 'text/html');
  assert.ok(parsed.querySelector('#content[hx-history-elt]'));
  assert.equal(parsed.querySelector('template[data-docs-head]').content.querySelector('meta[name="description"]').content, 'Second description');
  assert.equal(prepareDocsResponse('<html><body>Not a docs page</body></html>', window), null);
  const cached = '<div class="code-block"><pre data-copy-code-initialized="true"><code>saved</code></pre><button aria-label="Copy code">Copy</button></div>';
  const clean = cleanHistoryContent(cached, window);
  assert.doesNotMatch(clean, /data-copy-code-initialized|<button/);
  assert.match(clean, /<code>saved<\/code>/);
  window.close();
});

test('restored code blocks reconnect their copy button', async () => {
  const instance = new JSDOM(page('First'), { url: 'https://pagescms.test/docs/first/', runScripts: 'outside-only' });
  const { window } = instance;
  const copies = [];
  Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: async text => { copies.push(text); } } });
  window.eval(readFileSync(new URL(import.meta.resolve('basecoat-css/basecoat')), 'utf8'));
  window.eval(readFileSync(new URL(import.meta.resolve('basecoat-css/code-block')), 'utf8'));
  const article = window.document.querySelector('article');
  article.innerHTML = '<div class="code-block"><div><button data-copy aria-label="Copy code">Copy</button></div><pre><code>saved</code></pre></div>';
  window.basecoat.initAll();
  article.querySelector('button').click();
  await Promise.resolve();
  assert.deepEqual(copies, ['saved']);

  const cached = cleanHistoryContent(article.innerHTML, window);
  article.innerHTML = cached;
  window.basecoat.initAll();
  article.querySelector('button').click();
  await Promise.resolve();
  assert.deepEqual(copies, ['saved', 'saved']);
  window.close();
});

test('swaps update metadata, current sidebar links, focus and dynamically added search links', async () => {
  const { window } = dom();
  window.matchMedia = () => ({ matches: false });
  let scrolls = 0;
  window.scrollTo = () => scrolls++;
  window.HTMLElement.prototype.scrollIntoView = () => {};
  const processed = [];
  installDocsNavigation({ process: node => processed.push(node) }, window);
  assert.equal(window.document.body.getAttribute('hx-sync'), 'body:replace');
  assert.equal(window.document.querySelector('#content').hasAttribute('hx-history-elt'), true);
  const xhr = {};
  emit(window, 'beforeRequest', { boosted: true, xhr });
  assert.equal(window.document.querySelector('#content').getAttribute('aria-busy'), 'true');
  const detail = { boosted: true, shouldSwap: true, xhr, serverResponse: page('Second') };
  emit(window, 'beforeSwap', detail);
  const parsed = new window.DOMParser().parseFromString(detail.serverResponse, 'text/html');
  window.document.querySelector('#content').replaceWith(window.document.importNode(parsed.querySelector('#content'), true));
  window.history.pushState({}, '', '/docs/second/');
  window.document.title = 'Second';
  emit(window, 'afterSettle', { elt: window.document.querySelector('#content'), xhr });
  assert.equal(window.document.querySelector('meta[name="description"]').content, 'Second description');
  assert.equal(window.document.querySelector('link[type="text/markdown"]').getAttribute('href'), '/docs/second.md');
  const structured = window.document.head.querySelectorAll('script[type="application/ld+json"]');
  assert.equal(structured.length, 1);
  assert.equal(JSON.parse(structured[0].textContent).headline, 'Second');
  assert.equal(window.document.querySelector('#sidebar [aria-current="page"]').pathname, '/docs/second/');
  assert.equal(window.document.activeElement.tagName, 'H1');
  assert.equal(scrolls, 1);
  emit(window, 'historyRestore', {});
  emit(window, 'afterSettle', { elt: window.document.querySelector('#content') });
  assert.equal(scrolls, 1, 'history restoration must retain its scroll position');
  window.document.querySelector('#results').innerHTML = '<a href="/docs/third/">Search result</a>';
  await new Promise(resolve => window.setTimeout(resolve, 0));
  assert.equal(window.document.querySelector('#results a').getAttribute('hx-boost'), 'true');
  assert.ok(processed.includes(window.document.querySelector('#results a')));
  window.close();
});

test('failed requests retain the article and expose an explicit native fallback', () => {
  const { window } = dom();
  installDocsNavigation({ process() {} }, window);
  const xhr = {};
  emit(window, 'beforeRequest', { boosted: true, xhr });
  emit(window, 'afterRequest', { xhr, failed: true, requestConfig: { path: '/docs/second/' } });
  assert.equal(window.document.querySelector('h1').textContent, 'First');
  const fallback = window.document.querySelector('[data-docs-navigation-error] a');
  assert.equal(fallback.pathname, '/docs/second/');
  assert.equal(fallback.getAttribute('hx-boost'), 'false');
  assert.equal(window.document.querySelector('#content').hasAttribute('aria-busy'), false);
  window.close();
});

test('history navigation aborts a pending request without replacing the restored page', () => {
  const { window } = dom();
  installDocsNavigation({ process() {} }, window);
  let aborted = false;
  const xhr = { abort() { aborted = true; } };
  emit(window, 'beforeRequest', { boosted: true, xhr });
  window.dispatchEvent(new window.PopStateEvent('popstate'));
  assert.equal(aborted, true);
  emit(window, 'afterRequest', { xhr, failed: true, requestConfig: { path: '/docs/second/' } });
  assert.equal(window.document.querySelector('[data-docs-navigation-error]'), null);
  assert.equal(window.document.querySelector('#content').hasAttribute('aria-busy'), false);
  window.close();
});

test('modified clicks retain the native link action', () => {
  const { window } = dom();
  installDocsNavigation({ process() {} }, window);
  const link = window.document.querySelector('#sidebar a');
  let intercepted = false;
  link.addEventListener('click', event => { intercepted = true; event.preventDefault(); });
  const event = new window.MouseEvent('click', { bubbles: true, cancelable: true, shiftKey: true });
  // Suppress jsdom's unimplemented actual navigation after recording cancellation state.
  link.href = '#details';
  link.dispatchEvent(event);
  assert.equal(intercepted, false);
  assert.equal(event.defaultPrevented, false);
  window.close();
});
