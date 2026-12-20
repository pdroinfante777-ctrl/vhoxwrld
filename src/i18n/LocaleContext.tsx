import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { translate, type Locale } from './translations'
import { LocaleContext, localeStorageKey, readInitialLocale, type LocaleContextValue } from './localeState'

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale

    try {
      localStorage.setItem(localeStorageKey, locale)
    } catch {
      // Locale remains available in memory when storage is restricted.
    }
  }, [locale])

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale,
    t: (key, variables) => translate(locale, key, variables),
  }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
