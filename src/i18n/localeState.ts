import { createContext } from 'react'
import { detectLocale, isLocale, type Locale, type TranslationKey } from './translations'

export type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey, variables?: Record<string, string | number>) => string
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

export function resolveInitialLocale(
  storedLocale?: string | null,
  languages: readonly string[] = [],
): Locale {
  return isLocale(storedLocale) ? storedLocale : detectLocale(languages)
}

export const localeStorageKey = 'vhox-locale-v1'

// The locale a browser will start in: a saved choice first, then the
// browser languages. Shared by the provider and by hydration in main.tsx.
export function readInitialLocale(): Locale {
  try {
    return resolveInitialLocale(localStorage.getItem(localeStorageKey), navigator.languages)
  } catch {
    return detectLocale(typeof navigator === 'undefined' ? [] : navigator.languages)
  }
}
