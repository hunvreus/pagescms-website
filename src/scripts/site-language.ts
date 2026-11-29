import { languages, localePath, siteRoute, translatedPages } from '../lib/site-locales.js';

const storageKey = 'pagescms-site-language';
document.querySelectorAll<HTMLAnchorElement>('a[data-language]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, link.dataset.language!); } catch {}
  });
});

// A direct visit always honors the URL. When leaving an English-only page,
// point shared navigation back to the visitor's explicit language choice.
if (!siteRoute(location.pathname).page) {
  let preferred: string | null = null;
  try { preferred = localStorage.getItem(storageKey); } catch {}
  if (preferred && preferred !== 'en' && languages.some(({ code }) => code === preferred)) {
    document.querySelectorAll<HTMLAnchorElement>('[data-site-nav] a[href], a[data-site-nav]').forEach(link => {
      const url = new URL(link.href);
      if (!link.hasAttribute('data-language') && url.origin === location.origin && translatedPages.includes(url.pathname)) {
        link.href = localePath(preferred, url.pathname) + url.search + url.hash;
      }
    });
  }
}
