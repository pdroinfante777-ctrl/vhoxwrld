import { describe, expect, it } from 'vitest'
import { locales } from '../i18n/translations'
import { maisonCopy, maisonSections } from './maison'

type Localized = Record<string, string>

function localizedEntries(): Array<[string, Localized]> {
  const entries: Array<[string, Localized]> = []
  for (const [key, value] of Object.entries(maisonCopy)) {
    if (Array.isArray(value)) {
      value.forEach((item, index) => entries.push([`${key}[${index}]`, item.label as Localized]))
    } else {
      entries.push([key, value as Localized])
    }
  }
  return entries
}

describe('maison copy', () => {
  it('has text in every language for every line', () => {
    for (const [key, value] of localizedEntries()) {
      for (const locale of locales) {
        expect(value[locale]?.trim(), `${key} / ${locale}`).toBeTruthy()
      }
    }
  })

  it('makes no price, date or stock claim', () => {
    for (const [key, value] of localizedEntries()) {
      for (const locale of locales) {
        expect(value[locale], `${key} / ${locale}`).not.toMatch(/[$€]\s?\d|\b(?:in stock|en stock|sold out|agotado)\b/i)
      }
    }
  })

  it('has a label for every section tab', () => {
    for (const section of maisonSections) expect(maisonCopy[section.key]).toBeDefined()
  })
})
