import assert from 'node:assert/strict';
import test from 'node:test';
import { mergeNavigation, validateNavigation } from './merge-navigation.mjs';
const group = (items, extra = {}) => ({ type: 'group', id: 'configuration', label: 'Configuration', items, ...extra });
const submenu = items => ({ type: 'submenu', id: 'media', label: 'Media', items });
test('merges shared groups and nested submenus without changing source order or inputs', () => {
  const core = [group(['index', submenu(['media'])])];
  const hosted = [group([submenu(['cloud']), 'roles']), { type: 'group', id: 'billing', label: 'Billing', items: ['billing'] }];
  const snapshot = structuredClone([core, hosted]);
  assert.deepEqual(mergeNavigation(core, hosted), [group(['index', submenu(['media', 'cloud']), 'roles']), hosted[1]]);
  assert.deepEqual([core, hosted], snapshot);
});
test('rejects ambiguous definitions and duplicate identities', () => {
  assert.throws(() => mergeNavigation([group([])], [group([], { label: 'Other' })]), /Conflicting/);
  assert.throws(() => mergeNavigation([group(['media'])], [group(['media/index'])]), /Duplicate navigation page/);
  assert.throws(() => mergeNavigation([group([]), group([])], []), /Duplicate navigation container/);
  assert.throws(() => mergeNavigation([group([submenu([])])], [group([submenu([])], { id: 'other' })]), /Duplicate navigation container|Conflicting/);
  assert.throws(() => mergeNavigation([{ type: 'group', items: [] }], []), /stable id/);
});
test('requires each source to reference its own pages', () => {
  assert.doesNotThrow(() => validateNavigation({ menu: [group(['media'])] }, new Map([['docs/media/index.md', '']])));
  assert.throws(() => validateNavigation({ menu: [group(['cloud'])] }, new Map([['docs/media.md', '']])), /Missing navigation page/);
  assert.throws(() => validateNavigation({ layout: 'doc', menu: [] }, new Map()), /only a menu/);
});

test('rejects nodes the navigation renderer cannot display', () => {
  assert.throws(() => mergeNavigation(['missing'], []), /Top-level/);
  assert.throws(() => mergeNavigation([group([group([], { id: 'nested' })])], []), /Nested/);
});
