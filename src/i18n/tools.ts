import { LOCALE_META, SUPPORTED_LOCALES, type Locale } from './config';
import type { ToolMessages } from './toolsTypes';

const toolModules = import.meta.glob<{ default?: ToolMessages } & ToolMessages>(
  './tools/*.json',
  { eager: true }
);

export const TOOLS_MESSAGES: Partial<Record<Locale, ToolMessages>> = {};

for (const [filePath, mod] of Object.entries(toolModules)) {
  const match = filePath.match(/\/([a-z]{2})\.json$/);
  if (!match) continue;
  const code = match[1] as Locale;
  if (code in LOCALE_META) {
    TOOLS_MESSAGES[code] = (mod.default ?? mod) as ToolMessages;
  }
}

export const ACTIVE_TOOL_LOCALES: Locale[] = SUPPORTED_LOCALES.filter(
  (loc) => Boolean(TOOLS_MESSAGES[loc])
);

export const ACTIVE_NON_DEFAULT_TOOL_LOCALES: Locale[] = ACTIVE_TOOL_LOCALES.filter(
  (loc) => loc !== 'en'
);

export function hasToolsLocale(locale: Locale): boolean {
  return Boolean(TOOLS_MESSAGES[locale]);
}

export function getToolMessages(locale: Locale): ToolMessages {
  const msg = TOOLS_MESSAGES[locale] ?? TOOLS_MESSAGES.en;
  if (!msg) {
    throw new Error(`Missing tool messages for: ${locale}`);
  }
  return msg;
}

export function getToolSlug(href: string): string {
  return href.replace(/^\/tools\//, '').replace(/\/+$/, '');
}