import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from './config';
import type { LocalizedToolSlug } from './toolPagesTypes';

export const LOCALIZED_TOOL_SLUGS: LocalizedToolSlug[] = [
  'cv-photo-cropper',
  'salary-to-hourly-converter',
  'global-gpa-converter',
  'ats-keyword-matcher',
  'pdf-ats-simulator',
  'notice-period-calculator',
  'job-offer-comparator',
  'cv-readability-checker',
  'pdf-dossier-merger',
  'freelance-rate-calculator',
  'resignation-letter-generator',
  'country-cv-checklist',
  'country-cv-comparator',
  'cover-letter-generator',
  'resume-summary-generator',
  'interview-cheat-sheet',
  'star-interview-builder',
  'cash-runway-planner',
  'remote-timezone-planner',
  'job-application-tracker',
  'job-scam-scanner',
  'action-verb-finder',
  'email-signature-vcard',
];

const toolPageModules = import.meta.glob<{ default?: unknown }>(
  './tool-pages/*/*.json',
  { eager: true }
);

const TOOL_PAGE_DATA: Record<string, Partial<Record<Locale, unknown>>> = {};

for (const [filePath, mod] of Object.entries(toolPageModules)) {
  const match = filePath.match(/\/tool-pages\/([a-z0-9-]+)\/([a-z]{2})\.json$/);
  if (!match) continue;
  const slug = match[1];
  const code = match[2] as Locale;
  if (!(code in LOCALE_META)) continue;
  if (!TOOL_PAGE_DATA[slug]) TOOL_PAGE_DATA[slug] = {};
  TOOL_PAGE_DATA[slug][code] = mod.default ?? mod;
}

export function getToolPageLocales(slug: string): Locale[] {
  const map = TOOL_PAGE_DATA[slug];
  if (!map) return [];
  return SUPPORTED_LOCALES.filter((loc) => Boolean(map[loc]));
}

export function getNonDefaultToolPageLocales(slug: string): Locale[] {
  return getToolPageLocales(slug).filter((loc) => loc !== 'en');
}

export function hasToolPageLocale(slug: string, locale: Locale): boolean {
  return Boolean(TOOL_PAGE_DATA[slug]?.[locale]);
}

export function getToolPageHref(slug: string, locale: Locale): string {
  if (locale !== 'en' && hasToolPageLocale(slug, locale)) {
    return `/${locale}/tools/${slug}/`;
  }
  return `/tools/${slug}/`;
}

export function getToolPageMessages<T>(slug: string, locale: Locale): T {
  const data = TOOL_PAGE_DATA[slug]?.[locale] ?? TOOL_PAGE_DATA[slug]?.en;
  if (!data) {
    throw new Error(`Missing tool page messages for ${slug} (${locale})`);
  }
  return data as T;
}