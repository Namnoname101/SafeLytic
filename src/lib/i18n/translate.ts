import { en } from "./en";
import { DEFAULT_LOCALE, type Dictionary, type Locale, type TranslationKey } from "./types";
import { vi } from "./vi";

const DICTIONARIES: Record<Locale, Dictionary> = {
  vi,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function interpolate(
  template: string,
  params?: Record<string, string | number>,
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, token: string) => {
    if (Object.prototype.hasOwnProperty.call(params, token)) {
      return String(params[token]);
    }
    return match;
  });
}

function lookupDotPath(obj: unknown, key: string): string | undefined {
  const parts = key.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" ? current : undefined;
}

export function translateKey(
  locale: Locale,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const dict = getDictionary(locale);
  const value = lookupDotPath(dict, key) ?? lookupDotPath(vi, key) ?? key;
  return interpolate(value, params);
}
