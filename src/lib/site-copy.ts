import { localePath, siteRoute, translatedPages } from './site-locales.js';
import type shared from '../content/site/shared.json';
import type home from '../content/site/home.json';
import type pricing from '../content/site/pricing.json';
import type help from '../content/site/help.json';

type Catalogs = { shared: typeof shared; home: typeof home & { prompt?: string }; pricing: typeof pricing; help: typeof help };
const catalogs = import.meta.glob('../content/site/*.json', { eager: true, import: 'default' });

export function siteCopy(pathname: string) {
  const { language, page } = siteRoute(pathname);
  const locale = language.code;
  function catalog<K extends keyof Catalogs>(name: K): Catalogs[K] {
    const suffix = locale === 'en' ? '' : '.' + locale;
    const file = '../content/site/' + name + suffix + '.json';
    if (!catalogs[file]) throw new Error('Missing website translation: ' + file);
    return catalogs[file] as Catalogs[K];
  }
  function localize(href: string) {
    return translatedPages.includes(href.split('#')[0]) ? localePath(locale, href) : href;
  }
  return { locale, page, localize, shared: catalog('shared'), home: catalog('home'), pricing: catalog('pricing'), help: catalog('help') };
}
