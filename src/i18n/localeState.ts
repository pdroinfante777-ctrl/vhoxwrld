import { createContext } from 'react'
import { isLocale, type Locale, type TranslationKey } from './translations'

export type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: TranslationKey, variables?: Record<string, string | number>) => string
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

// Spanish is VHOX's main language: everyone starts in it unless they chose
// another language in the selector, which is saved in localStorage.
export const defaultLocale: Locale = 'es'

export function resolveInitialLocale(storedLocale?: string | null): Locale {
  return isLocale(storedLocale) ? storedLocale : defaultLocale
}

export const localeStorageKey = 'vhox-locale-v1'

// The locale a visitor starts in. Shared by the provider and by hydration
// in main.tsx.
export function readInitialLocale(): Locale {
  try {
    return resolveInitialLocale(localStorage.getItem(localeStorageKey))
  } catch {
    return defaultLocale
  }
}
