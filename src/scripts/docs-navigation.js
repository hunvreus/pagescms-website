import htmx from 'htmx.org';
import { installDocsNavigation } from '../lib/docs-navigation.js';

installDocsNavigation(htmx, window);

function syncHeaderBorders() {
  document.querySelector('#content > header')?.toggleAttribute('data-scrolled', window.scrollY > 0);
  const sidebar = document.querySelector('.sidebar > nav');
  sidebar?.querySelector(':scope > header')?.toggleAttribute(
    'data-scrolled', (sidebar.querySelector(':scope > section')?.scrollTop ?? 0) > 0,
  );
}
document.addEventListener('scroll', syncHeaderBorders, { capture: true, passive: true });
for (const event of ['htmx:afterSettle', 'htmx:historyRestore']) {
  document.addEventListener(event, () => requestAnimationFrame(syncHeaderBorders));
}
syncHeaderBorders();
