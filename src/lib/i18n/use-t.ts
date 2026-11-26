"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getDictionary, translateKey } from "./translate";
import {
  DEFAULT_LOCALE,
  type Dictionary,
  type Locale,
  type TranslationKey,
} from "./types";

export const LOCALE_STORAGE_KEY = "safelytic_locale";

export { getDictionary, interpolate, translateKey } from "./translate";
export { DEFAULT_LOCALE } from "./types";
export type { Dictionary, Locale, TranslationKey, VerdictKey } from "./types";

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
  dict: Dictionary;
}

const DEFAULT_CONTEXT: I18nContextValue = {
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key, params) => translateKey(DEFAULT_LOCALE, key, params),
  dict: getDictionary(DEFAULT_LOCALE),
};

const I18nContext = createContext<I18nContextValue>(DEFAULT_CONTEXT);

const localeListeners = new Set<() => void>();

function subscribeLocale(listener: () => void): () => void {
  localeListeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) {
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    localeListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function readStoredLocale(fallback: Locale): Locale {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "vi" || stored === "en") {
      return stored;
    }
  } catch {
    // Ignore storage access failures (e.g., restricted private browsing)
  }
  return fallback;
}

export function I18nProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: {
  children: ReactNode;
  initialLocale?: Locale;
}) {
  const locale = useSyncExternalStore<Locale>(
    subscribeLocale,
    () => readStoredLocale(initialLocale),
    () => initialLocale,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    for (const listener of localeListeners) {
      listener();
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) =>
      translateKey(locale, key, params),
    [locale],
  );

  const dict = useMemo(() => getDictionary(locale), [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t, dict }),
    [locale, setLocale, t, dict],
  );

  return createElement(I18nContext.Provider, { value }, children);
}

export function useT(): I18nContextValue {
  return useContext(I18nContext);
}
