import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from './config';
import type { LocaleMessages } from './types';

const modules = import.meta.glob<{ default?: LocaleMessages } & LocaleMessages>(
  './messages/*.json',
  { eager: true }
);

export const MESSAGES: Partial<Record<Locale, LocaleMessages>> = {};

for (const [filePath, mod] of Object.entries(modules)) {
  const match = filePath.match(/\/([a-z]{2})\.json$/);
  if (!match) continue;
  const code = match[1] as Locale;
  if (code in LOCALE_META) {
    MESSAGES[code] = (mod.default ?? mod) as LocaleMessages;
  }
}

export const ACTIVE_LOCALES: Locale[] = SUPPORTED_LOCALES.filter(
  (loc) => Boolean(MESSAGES[loc])
);

export const ACTIVE_NON_DEFAULT_LOCALES: Locale[] = ACTIVE_LOCALES.filter(
  (loc) => loc !== 'en'
);

export function getMessages(locale: Locale): LocaleMessages {
  const msg = MESSAGES[locale] ?? MESSAGES.en;
  if (!msg) {
    throw new Error(`Missing locale messages for: ${locale}`);
  }
  return msg;
}