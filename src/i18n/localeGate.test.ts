import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { resolveInitialLocale } from './localeState'

// index.html hides the prerendered Spanish markup from visitors who will see
// another language. Its inline check must pick the same language as the app.
const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
const gate = html.match(/<script id="vhox-locale-gate">([\s\S]*?)<\/script>/)?.[1] ?? ''

function gateHides(languages: string[], stored: string | null) {
  const root = { className: '' }
  new Function('localStorage', 'navigator', 'document', gate)(
    { getItem: () => stored },
    { languages },
    { documentElement: root },
  )
  return root.className.includes('vhox-relocalize')
}

describe('locale gate', () => {
  it('exists in index.html', () => {
    expect(gate.length).toBeGreaterThan(0)
  })

  const cases: Array<[string[], string | null]> = [
    [['en-US'], null],
    [['es-MX', 'en'], null],
    [['de-DE', 'fr-FR'], null],
    [['de-DE'], null],
    [['es-MX'], 'en'],
    [['en-US'], 'pt'],
    [['en-US'], 'xx'],
  ]

  it('starts everyone in Spanish unless they saved another language', () => {
    expect(resolveInitialLocale(null)).toBe('es')
    expect(resolveInitialLocale('xx')).toBe('es')
    expect(resolveInitialLocale('en')).toBe('en')
  })

  it.each(cases)('matches the app for %j with stored %s', (languages, stored) => {
    expect(gateHides(languages, stored)).toBe(resolveInitialLocale(stored) !== 'es')
  })
})
