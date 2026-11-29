import { browserLocale, languages, localePath, siteRoute, translatedPages } from '../lib/site-locales.js';

const storageKey = 'pagescms-site-language';
document.querySelectorAll<HTMLAnchorElement>('a[data-language]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, link.dataset.language!); } catch {}
  });
});

const picker = document.querySelector<HTMLElement & { refresh?: () => void }>('[data-language-picker]');
picker?.addEventListener('change', event => {
  const code = (event as CustomEvent<{ value: string }>).detail.value;
  const { base } = siteRoute(location.pathname);
  try { localStorage.setItem(storageKey, code); } catch {}
  location.assign(localePath(code, base) + location.search + location.hash);
});
window.addEventListener('pageshow', event => {
  if (!event.persisted || !picker) return;
  picker.querySelector('input')!.value = siteRoute(location.pathname).language.code;
  picker.refresh?.();
});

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
