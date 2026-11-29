import { browserLocale, languages, localePath, siteRoute, translatedPages } from '../lib/site-locales.js';

const storageKey = 'pagescms-site-language';
document.querySelectorAll<HTMLAnchorElement>('a[data-language]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, link.dataset.language!); } catch {}
  });
});

function updateLanguageLinks() {
  const { base } = siteRoute(location.pathname);
  document.querySelectorAll<HTMLAnchorElement>('[data-language-picker] a[data-language]').forEach(link => {
    link.href = localePath(link.dataset.language!, base) + location.search + location.hash;
  });
}
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);
window.addEventListener('pageshow', updateLanguageLinks);

const suggestionData = document.querySelector<HTMLElement>('[data-suggestions]');
if (suggestionData) {
  const dismissedKey = 'pagescms-site-language-dismissed';
  const suggestions = JSON.parse(suggestionData.dataset.suggestions!);
  let toasts: typeof import('./site-toasts.js') | undefined;
  function eligible() {
    try { return !localStorage.getItem(storageKey) && !localStorage.getItem(dismissedKey); }
    catch { return false; }
  }
  async function updateSuggestion() {
    if (!eligible()) {
      toasts?.dismissLanguageToast();
      return;
    }
    const code = browserLocale(navigator.languages);
    if (!code || !suggestions[code]) return;
    toasts = await import('./site-toasts.js');
    if (!eligible()) return;
    const suggestion = suggestions[code];
    toasts.showLanguageToast(code, suggestion, () => {
      try { localStorage.setItem(storageKey, code); } catch {}
      location.assign(suggestion.href + location.search + location.hash);
    }, () => {
      try { localStorage.setItem(dismissedKey, '1'); } catch {}
    });
  }
  window.addEventListener('pageshow', event => { if (event.persisted) void updateSuggestion(); });
  window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKey || event.key === dismissedKey) void updateSuggestion();
  });
  void updateSuggestion();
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
