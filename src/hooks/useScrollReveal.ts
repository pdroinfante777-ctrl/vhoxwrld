import { useEffect } from 'react'

const revealTargets = [
  '.mx-presents__inner', '.mx-explore__head', '.mx-explore__card', '.mx-lineup__head',
  '.mx-lineup__tile', '.mx-faq h2', '.mx-faq details', '.inner-circle__body',
].join(', ')

// Sections rise and fade in as they enter the screen. Content stays visible
// without JavaScript, for search engines and with reduced motion.
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const targets = Array.from(document.querySelectorAll<HTMLElement>(revealTargets))
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        watcher.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    targets.forEach((target, index) => {
      target.classList.add('mx-reveal')
      target.style.setProperty('--mx-delay', `${(index % 4) * 90}ms`)
      watcher.observe(target)
    })
    root.classList.add('mx-reveal-on')
    return () => {
      watcher.disconnect()
      root.classList.remove('mx-reveal-on')
      targets.forEach(target => target.classList.remove('mx-reveal', 'is-revealed'))
    }
  }, [])
}
