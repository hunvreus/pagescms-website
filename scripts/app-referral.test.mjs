import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { installAppReferral } from '../src/lib/app-referral.js';

const app = 'https://app.pagescms.org';
const site = 'https://pagescms.org';
function page(path, referrer, storage) {
  const { window } = new JSDOM('', { url: site + path, referrer });
  if (storage === false) Object.defineProperty(window, 'sessionStorage', { get() { throw Error('blocked'); } });
  else if (storage) window.sessionStorage.setItem('pagescms:chatgpt', storage);
  installAppReferral(window, app);
  return window;
}

function follow(window, url, type = 'click') {
  const link = window.document.createElement('a');
  link.href = url;
  link.innerHTML = '<span>Open</span>';
  window.document.body.append(link);
  window.document.addEventListener(type, event => event.preventDefault(), { once: true });
  link.firstElementChild.dispatchEvent(new window.MouseEvent(type, { bubbles: true, cancelable: true }));
  return link.href;
}

test('preserves only the landing group across pages and keeps both billing periods', () => {
  const from = page('/astro-cms/?utm_source=chatgpt.com&prompt=private');
  const stored = from.sessionStorage.getItem('pagescms:chatgpt');
  assert.doesNotMatch(stored, /private|astro-cms/);
  const next = page('/pricing/', site + '/astro-cms/', stored);
  for (const period of ['month', 'year']) {
    assert.equal(follow(next, app + '/?upgrade=' + period), app + '/?upgrade=' + period + '&utm_source=chatgpt.com&utm_content=astro');
  }
  for (const url of [app + '/invite', app + '.example/', site + '/', app + '/?utm_source=other']) {
    assert.equal(follow(next, url), url);
  }
});

test('supports docs navigation, localized pages and blocked storage', () => {
  for (const [path, host, group] of [['/docs/integrations/astro/', 'chatgpt.com', 'docs'], ['/fr/pricing/', 'chat.openai.com', 'pricing']]) {
    assert.equal(follow(page(path, 'https://' + host + '/private', false), app, 'auxclick'),
      app + '/?utm_source=chatgpt.com&utm_content=' + group);
  }
});

test('ignores direct visits, spoofed hosts, competing sources and stale or invalid storage', () => {
  const valid = page('/?utm_source=chatgpt.com').sessionStorage.getItem('pagescms:chatgpt');
  for (const visit of [page('/', undefined, valid), page('/', 'https://chatgpt.com.example/', valid),
    page('/?utm_source=other', 'https://chatgpt.com/', valid), page('/', site, '{'),
    page('/', site, JSON.stringify({ landing: 'home', expires: 1 })),
    page('/', site, JSON.stringify({ landing: 'private', expires: Date.now() + 10000 }))]) {
    assert.equal(follow(visit, app), app + '/');
  }
});
