import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from './config';
import type { LegalMessages, LegalSlug } from './legalTypes';

export const LEGAL_SLUGS: LegalSlug[] = [
  'about',
  'contact',
  'editorial-policy',
  'privacy-policy',
  'terms',
];

const legalModules = import.meta.glob<{ default?: LegalMessages } & LegalMessages>(
  './legal/*.json',
  { eager: true }
);

export const LEGAL_MESSAGES: Partial<Record<Locale, LegalMessages>> = {};

for (const [filePath, mod] of Object.entries(legalModules)) {
  const match = filePath.match(/\/([a-z]{2})\.json$/);
  if (!match) continue;
  const code = match[1] as Locale;
  if (code in LOCALE_META) {
    LEGAL_MESSAGES[code] = (mod.default ?? mod) as LegalMessages;
  }
}

export const ACTIVE_LEGAL_LOCALES: Locale[] = SUPPORTED_LOCALES.filter(
  (loc) => Boolean(LEGAL_MESSAGES[loc])
);

export const ACTIVE_NON_DEFAULT_LEGAL_LOCALES: Locale[] = ACTIVE_LEGAL_LOCALES.filter(
  (loc) => loc !== 'en'
);

export function hasLegalLocale(locale: Locale): boolean {
  return Boolean(LEGAL_MESSAGES[locale]);
}

export function getLegalMessages(locale: Locale): LegalMessages {
  const msg = LEGAL_MESSAGES[locale] ?? LEGAL_MESSAGES.en;
  if (!msg) {
    throw new Error(`Missing legal messages for: ${locale}`);
  }
  return msg;
}

export function getLegalHref(locale: Locale, slug: LegalSlug): string {
  if (locale !== 'en' && hasLegalLocale(locale)) {
    return `/${locale}/${slug}/`;
  }
  return `/${slug}/`;
}