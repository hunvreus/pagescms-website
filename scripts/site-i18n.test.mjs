import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { browserLocale, languages } from '../src/lib/site-locales.js';

function checkCopy(original, translation, key) {
  if (typeof original === 'string') {
    assert.equal(typeof translation, 'string', key);
    assert.ok(translation.trim(), key);
    const placeholders = value => (value.match(/\{(?:name|file)\}/g) ?? []).sort();
    assert.deepEqual(placeholders(translation), placeholders(original), key);
  } else if (Array.isArray(original)) {
    assert.ok(Array.isArray(translation) && translation.length > 0, key);
    for (const entry of translation) checkCopy(original[0], entry, key);
  } else {
    assert.deepEqual(Object.keys(translation).sort(), Object.keys(original).sort(), key);
    for (const field of Object.keys(original)) checkCopy(original[field], translation[field], key + '.' + field);
  }
}

for (const { code } of languages) {
  test('marketing copy and placeholders for ' + code, () => {
    for (const section of ['home', 'pricing', 'help', 'shared']) {
      const read = suffix => JSON.parse(readFileSync(new URL('../src/content/site/' + section + suffix + '.json', import.meta.url)));
      const original = read('');
      const translated = read(code === 'en' ? '' : '.' + code);
      if (section === 'home' && code !== 'en') {
        assert.ok(translated.prompt.includes('https://pagescms.org/docs/reference.md'), code);
        delete translated.prompt;
      }
      checkCopy(original, translated, code + '.' + section);
    }
  });
}

test('language suggestions respect preference order and the supported script', () => {
  for (const [preferences, expected] of [
    [['en-US', 'de'], 'en'], [['de-AT', 'en'], 'de'], [['pt-BR'], 'pt-BR'],
    [['zh-Hans-SG'], 'zh-CN'], [['zh-Hant-CN', 'ja'], 'ja'], [['zh-TW'], undefined],
    [['invalid tag', 'fr-CA'], 'fr'], [[], undefined],
  ]) assert.equal(browserLocale(preferences), expected);
});

test('demo articles share assets and have complete localized text', () => {
  const demo = JSON.parse(readFileSync(new URL('../src/content/acme-demo.json', import.meta.url)));
  for (const { code } of languages) {
    assert.ok(demo.labels[code].editing.includes('{title}'), code);
    assert.ok(demo.articles.some(article => article.editedDescription?.[code]), code);
    for (const article of demo.articles) {
      for (const field of ['title', 'description', 'body']) assert.ok(article[field][code].trim(), article.slug + '.' + field + '.' + code);
      assert.ok(existsSync(new URL('../public/demo/acme/' + article.image, import.meta.url)), article.image);
    }
  }
});
