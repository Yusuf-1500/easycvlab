export const DEFAULT_LOCALE = 'en' as const;

export const SUPPORTED_LOCALES = [
  'en',
  'tr',
  'es',
  'de',
  'fr',
  'pt',
  'it',
  'pl',
  'ru',
  'ar',
  'ja',
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export interface LocaleConfig {
  code: Locale;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleConfig> = {
  en: { code: 'en', dir: 'ltr', ogLocale: 'en_US' },
  tr: { code: 'tr', dir: 'ltr', ogLocale: 'tr_TR' },
  es: { code: 'es', dir: 'ltr', ogLocale: 'es_ES' },
  de: { code: 'de', dir: 'ltr', ogLocale: 'de_DE' },
  fr: { code: 'fr', dir: 'ltr', ogLocale: 'fr_FR' },
  pt: { code: 'pt', dir: 'ltr', ogLocale: 'pt_BR' },
  it: { code: 'it', dir: 'ltr', ogLocale: 'it_IT' },
  pl: { code: 'pl', dir: 'ltr', ogLocale: 'pl_PL' },
  ru: { code: 'ru', dir: 'ltr', ogLocale: 'ru_RU' },
  ar: { code: 'ar', dir: 'rtl', ogLocale: 'ar_AE' },
  ja: { code: 'ja', dir: 'ltr', ogLocale: 'ja_JP' },
};