export const languages = [
  { code: 'en', name: 'English', og: 'en_US' },
  { code: 'de', name: 'Deutsch', og: 'de_DE' },
  { code: 'ja', name: '日本語', og: 'ja_JP' },
  { code: 'fr', name: 'Français', og: 'fr_FR' },
  { code: 'es', name: 'Español', og: 'es_ES' },
  { code: 'pt-BR', name: 'Português (Brasil)', og: 'pt_BR' },
  { code: 'zh-CN', name: '简体中文', og: 'zh_CN' },
];

export const translatedPages = ['/', '/pricing/', '/help/'];

export function localePath(locale, path) {
  return locale === 'en' ? path : '/' + locale.toLowerCase() + path;
}

export function siteRoute(pathname) {
  const path = pathname.replace(/\/?$/, '/');
  const prefix = path.split('/')[1];
  const language = languages.find(({ code }) => code.toLowerCase() === prefix) ?? languages[0];
  const base = language.code === 'en' ? path : path.slice(prefix.length + 1);
  return { language, page: translatedPages.includes(base) ? base : undefined };
}
