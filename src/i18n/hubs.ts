import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from './config';
import type { HubMessages, HubSlug } from './hubsTypes';

export const HUB_SLUGS: HubSlug[] = [
  'countries',
  'resume-examples',
  'cover-letters',
  'email-scripts',
  'interview-questions',
  'guides',
];

const hubModules = import.meta.glob<{ default?: HubMessages } & HubMessages>(
  './hubs/*.json',
  { eager: true }
);

export const HUB_MESSAGES: Partial<Record<Locale, HubMessages>> = {};

for (const [filePath, mod] of Object.entries(hubModules)) {
  const match = filePath.match(/\/([a-z]{2})\.json$/);
  if (!match) continue;
  const code = match[1] as Locale;
  if (code in LOCALE_META) {
    HUB_MESSAGES[code] = (mod.default ?? mod) as HubMessages;
  }
}

export const ACTIVE_HUB_LOCALES: Locale[] = SUPPORTED_LOCALES.filter(
  (loc) => Boolean(HUB_MESSAGES[loc])
);

export const ACTIVE_NON_DEFAULT_HUB_LOCALES: Locale[] = ACTIVE_HUB_LOCALES.filter(
  (loc) => loc !== 'en'
);

export function hasHubLocale(locale: Locale): boolean {
  return Boolean(HUB_MESSAGES[locale]);
}

export function getHubMessages(locale: Locale): HubMessages {
  const msg = HUB_MESSAGES[locale] ?? HUB_MESSAGES.en;
  if (!msg) {
    throw new Error(`Missing hub messages for: ${locale}`);
  }
  return msg;
}

export function getHubHref(locale: Locale, slug: HubSlug): string {
  if (locale !== 'en' && hasHubLocale(locale)) {
    return `/${locale}/${slug}/`;
  }
  return `/${slug}/`;
}