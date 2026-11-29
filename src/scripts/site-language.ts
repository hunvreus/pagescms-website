import { browserLocale, languages, localePath, siteRoute, translatedPages } from '../lib/site-locales.js';

const storageKey = 'pagescms-site-language';
document.querySelectorAll<HTMLAnchorElement>('a[data-language]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, link.dataset.language!); } catch {}
  });
});

// Fragments are only available in the browser. Keep the section and query
// when the footer switches languages, including after an in-page navigation.
function syncFooterLinks() {
  const { base, language } = siteRoute(location.pathname);
  document.querySelectorAll<HTMLAnchorElement>('footer a[data-language]').forEach(link => {
    const code = link.dataset.language!;
    link.href = localePath(code, base) + location.search + location.hash;
    if (code === language.code) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
syncFooterLinks();
window.addEventListener('hashchange', syncFooterLinks);
window.addEventListener('pageshow', syncFooterLinks);

const toast = document.querySelector<HTMLElement>('[data-suggestions]');
if (toast) {
  const dismissedKey = 'pagescms-site-language-dismissed';
  const suggestions = JSON.parse(toast.dataset.suggestions!);
  const link = toast.querySelector<HTMLAnchorElement>('[data-suggestion-link]')!;
  const close = toast.querySelector<HTMLButtonElement>('[data-suggestion-close]')!;
  const message = toast.querySelector<HTMLElement>('[data-suggestion-message]')!;
  function updateSuggestion() {
    toast!.hidden = true;
    try {
      if (localStorage.getItem(storageKey) || localStorage.getItem(dismissedKey)) return;
    } catch { return; }
    const code = browserLocale(navigator.languages);
    if (!code || !suggestions[code]) return;
    const suggestion = suggestions[code];
    toast!.lang = code;
    toast!.setAttribute('aria-label', suggestion.message);
    message.textContent = suggestion.message;
    link.textContent = suggestion.link;
    link.href = suggestion.href;
    link.hreflang = code;
    link.dataset.language = code;
    close.setAttribute('aria-label', suggestion.close);
    toast!.hidden = false;
  }
  close.addEventListener('click', () => {
    toast.hidden = true;
    try { localStorage.setItem(dismissedKey, '1'); } catch {}
  });
  window.addEventListener('pageshow', updateSuggestion);
  window.addEventListener('storage', updateSuggestion);
  updateSuggestion();
}

// A direct visit always honors the URL. When leaving an English-only page,
// point shared navigation back to the visitor's explicit language choice.
const route = siteRoute(location.pathname);
if (!route.page) {
  let preferred: string | null = null;
  try { preferred = localStorage.getItem(storageKey); } catch {}
  if (route.language.code !== 'en') preferred = route.language.code;
  if (preferred && preferred !== 'en' && languages.some(({ code }) => code === preferred)) {
    document.querySelectorAll<HTMLAnchorElement>('[data-site-nav] a[href], a[data-site-nav]').forEach(link => {
      const url = new URL(link.href);
      if (!link.hasAttribute('data-language') && url.origin === location.origin && translatedPages.includes(url.pathname)) {
        link.href = localePath(preferred, url.pathname) + url.search + url.hash;
      }
    });
  }
}
