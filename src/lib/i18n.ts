import type { Lang } from './site';

export const LANGS: Lang[] = ['id', 'en'];
export const DEFAULT_LANG: Lang = 'id';

export const ROUTES = {
  home: { id: '/', en: '/en/' },
  services: { id: '/layanan/', en: '/en/services/' },
  work: { id: '/karya/', en: '/en/work/' },
  about: { id: '/tentang/', en: '/en/about/' },
  contact: { id: '/kontak/', en: '/en/contact/' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export function route(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'id' ? 'en' : 'id';
}

export function projectPath(lang: Lang, slug: string): string {
  const base = ROUTES.work[lang];
  return `${base}${slug}/`;
}

/** Halaman mana yang sedang dibuka, untuk menandai navigasi. */
export function navKeyFromPath(pathname: string): RouteKey {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/' || path === '/en') return 'home';
  if (path.includes('/layanan') || path.includes('/services')) return 'services';
  if (path.includes('/karya') || path.includes('/work')) return 'work';
  if (path.includes('/tentang') || path.includes('/about')) return 'about';
  if (path.includes('/kontak') || path.includes('/contact')) return 'contact';
  return 'home';
}

export function formatDate(date: Date | string, lang: Lang): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(value);
}
