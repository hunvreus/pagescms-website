import { isDeepStrictEqual } from 'node:util';
import { collectMenuSlugs, docUrl } from '../src/lib/menu.js';

// Only containers merge. Page and external-link identities must remain unique.
export function mergeNavigation(core, hosted) {
  const identities = new Map();
  const seenPages = new Set();
  function merge(base, additions, parent = 'root') {
    const result = structuredClone(base);
    for (const node of additions) {
      if (parent === 'root' && node?.type !== 'group') throw new Error('Top-level navigation entries must be groups');
      if (parent !== 'root' && node?.type === 'group') throw new Error('Nested navigation containers must be submenus');
      if (typeof node === 'string') {
        const url = docUrl(node);
        if (seenPages.has(url)) throw new Error(`Duplicate navigation page: ${node}`);
        seenPages.add(url);
        result.push(node);
        continue;
      }
      if (!node || typeof node !== 'object') throw new Error('Invalid navigation entry');
      if (node.type === 'group' || node.type === 'submenu') {
        if (!/^[a-z][a-z0-9-]*$/.test(node.id || '') || !Array.isArray(node.items)) {
          throw new Error('Navigation containers require a stable id and items');
        }
        const { items, ...definition } = node;
        const previous = identities.get(node.id);
        if (previous && (previous.parent !== parent || !isDeepStrictEqual(previous.definition, definition))) {
          throw new Error(`Conflicting navigation container: ${node.id}`);
        }
        const index = result.findIndex(entry => entry?.id === node.id);
        if (previous && index === -1) throw new Error(`Duplicate navigation container: ${node.id}`);
        identities.set(node.id, { parent, definition });
        if (index === -1) result.push({ ...definition, items: merge([], items, node.id) });
        else result[index].items = merge(result[index].items, items, node.id);
      } else if (node.type === 'item' && typeof node.url === 'string' && typeof node.label === 'string') {
        if (!/^https?:\/\//.test(node.url)) throw new Error('Internal navigation entries must use page slugs');
        if (seenPages.has(node.url)) throw new Error(`Duplicate navigation link: ${node.url}`);
        seenPages.add(node.url);
        result.push(structuredClone(node));
      } else throw new Error(`Invalid navigation type: ${node.type}`);
    }
    return result;
  }
  const base = merge([], core);
  // Repeated containers within one source are errors; sharing across sources is intentional.
  function uniqueContainers(nodes, seen = new Set()) {
    for (const node of nodes) {
      if (!node?.items) continue;
      if (seen.has(node.id)) throw new Error(`Duplicate navigation container: ${node.id}`);
      seen.add(node.id);
      uniqueContainers(node.items, seen);
    }
  }
  uniqueContainers(core);
  uniqueContainers(hosted);
  return merge(base, hosted);
}

export function validateNavigation(navigation, files) {
  if (!navigation || !Array.isArray(navigation.menu) || Object.keys(navigation).some(key => key !== 'menu')) {
    throw new Error('Documentation navigation must contain only a menu array');
  }
  const urls = new Set([...files.keys()].map(path => docUrl(path.replace(/^docs\//, '').replace(/\.md$/, ''))));
  for (const slug of collectMenuSlugs(navigation.menu)) {
    if (!urls.has(docUrl(slug))) throw new Error(`Missing navigation page: ${slug}`);
  }
  mergeNavigation(navigation.menu, []);
}
