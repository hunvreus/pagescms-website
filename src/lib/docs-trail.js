// Navigation trail for a docs page: its sidebar group, then any submenus.
// Mirrors RSD's search breadcrumb, plus the group label.
import manifest from '../../docs/docs.json' with { type: 'json' };

const slugOf = (item) => (typeof item === 'string' ? item : item?.type === 'submenu' ? '' : item?.slug || item?.page || '');

const trails = new Map();
const walk = (items = [], parents = []) => {
  for (const item of items) {
    if (item?.type === 'submenu') walk(item.items, [...parents, item.label]);
    else if (slugOf(item)) trails.set(slugOf(item), parents);
  }
};
for (const group of manifest.menu || []) if (group?.type === 'group') walk(group.items, group.label ? [group.label] : []);

/** Labels above a page, without one that repeats the page title (e.g. a group's own index page). */
export const docsTrail = (slug, title) => (trails.get(slug) || []).filter(label => label !== title);
