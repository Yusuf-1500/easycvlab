import { SITE } from '../data/site';
import { DEFAULT_LOCALE, type Locale } from './config';
import { ACTIVE_LOCALES } from './index';

export interface AlternateLink {
  hreflang: string;
  href: string;
  locale: Locale | 'x-default';
}

export const normalizePath = (pathname: string): string => {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
};

const HOME_PATHS: Record<Locale, string> = {
  en: '/',
  tr: '/tr/',
  es: '/es/',
  de: '/de/',
  fr: '/fr/',
  pt: '/pt/',
  it: '/it/',
  pl: '/pl/',
  ru: '/ru/',
  ar: '/ar/',
  ja: '/ja/',
};

export function getTranslatedRouteMap(): Record<string, Partial<Record<Locale, string>>> {
  const home: Partial<Record<Locale, string>> = {};
  for (const loc of ACTIVE_LOCALES) {
    home[loc] = HOME_PATHS[loc];
  }
  return { home };
}

export function getLocaleFromPath(pathname: string): Locale {
  const norm = normalizePath(pathname);
  const seg = norm.split('/')[1];
  if (seg && seg !== DEFAULT_LOCALE && ACTIVE_LOCALES.includes(seg as Locale)) {
    return seg as Locale;
  }
  return DEFAULT_LOCALE;
}

export function getAlternatesForPath(pathname: string, siteUrl = SITE.url): AlternateLink[] {
  const norm = normalizePath(pathname);
  const routes = getTranslatedRouteMap();
  const base = siteUrl.replace(/\/+$/, '');

  for (const localeMap of Object.values(routes)) {
    const hasMatch = Object.values(localeMap).some((p) => p && normalizePath(p) === norm);
    if (!hasMatch) continue;

    const links: AlternateLink[] = [];
    for (const loc of ACTIVE_LOCALES) {
      const target = localeMap[loc];
      if (!target) continue;
      links.push({
        hreflang: loc,
        href: `${base}${normalizePath(target)}`,
        locale: loc,
      });
    }

    const defaultTarget = localeMap[DEFAULT_LOCALE];
    if (defaultTarget) {
      links.push({
        hreflang: 'x-default',
        href: `${base}${normalizePath(defaultTarget)}`,
        locale: 'x-default',
      });
    }
    return links;
  }

  return [];
}

export function getSwitchUrl(currentPathname: string, targetLocale: Locale): string {
  const norm = normalizePath(currentPathname);
  const routes = getTranslatedRouteMap();
  for (const localeMap of Object.values(routes)) {
    const hasMatch = Object.values(localeMap).some((p) => p && normalizePath(p) === norm);
    if (hasMatch && localeMap[targetLocale]) {
      return localeMap[targetLocale]!;
    }
  }
  return HOME_PATHS[targetLocale] ?? '/';
}