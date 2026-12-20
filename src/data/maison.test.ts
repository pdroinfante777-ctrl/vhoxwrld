import { describe, expect, it } from 'vitest'
import { locales } from '../i18n/translations'
import { exploreCards, layoutCopy, maisonCopy, stageCopy, stageSlides } from './maison'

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
  for (const [key, value] of Object.entries(stageCopy)) entries.push([`stage.${key}`, value])
  for (const [key, value] of Object.entries(layoutCopy)) entries.push([`layout.${key}`, value])
  exploreCards.forEach((card, index) => { entries.push([`explore[${index}].title`, card.title]); entries.push([`explore[${index}].body`, card.body]) })
  stageSlides.forEach((slide, index) => {
    for (const field of ['eyebrow', 'title', 'support', 'cta'] as const) entries.push([`slide[${index}].${field}`, slide[field]])
  })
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


  it('keeps the first stage slide on the preloaded hero images', () => {
    expect(stageSlides[0].desktop.src).toBe('/chromatic-black/vhox-drop-001-family.webp')
    expect(stageSlides[0].mobile.src).toBe('/chromatic-black/vhox-campaign-brutalist.webp')
  })

  it('has three explore cards with their own anchors', () => {
    expect(exploreCards).toHaveLength(3)
    expect(new Set(exploreCards.map(card => card.id)).size).toBe(3)
    expect(exploreCards.map(card => card.id)).toContain('chromatic-black')
  })
})
