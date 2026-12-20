import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/useCart'
import { isProductPurchasable, productPath, products } from '../data/products'
import { maisonCopy } from '../data/maison'
import { useLocale } from '../i18n/useLocale'
import { BagIcon } from './BagIcon'
import { BrandMark } from './BrandMark'
import { MarketControls } from './MarketControls'

type MaisonHeaderProps = {
  overlay: boolean
}

export function MaisonHeader({ overlay }: MaisonHeaderProps) {
  const { t, locale } = useLocale()
  const copy = maisonCopy
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { totalQuantity } = useCart()
  const showBag = totalQuantity > 0 || products.some(isProductPurchasable)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const toggle = toggleRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLElement>('a[href], button, select')?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a[href], button, select') ?? [])
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      toggle?.focus()
    }
  }, [open])

  const close = () => setOpen(false)
  const solid = !overlay || scrolled || open
  const exploreLinks = [
    { href: '/collections/', label: copy.navCollection[locale] },
    { href: '/collections/#garments', label: copy.navGarments[locale] },
    { href: '/#chromatic-black', label: copy.navChromatic[locale] },
    { href: '/collections/#premium', label: `VHOX ${copy.navPremium[locale]}` },
    { href: '/journal/', label: copy.navJournal[locale] },
    { href: '/manifesto/', label: copy.menuManifesto[locale] },
    { href: '/#inner-circle', label: copy.navInner[locale] },
  ]

  return (
    <header className={`mx-header${solid ? ' mx-header--solid' : ''}${open ? ' mx-header--open' : ''}`}>
      <p className="mx-header__announcement">
        <span>{copy.announcement[locale]}</span>
        <a href="/#inner-circle">{copy.announcementLink[locale]}</a>
      </p>

      <div className="mx-header__bar">
        <div className="mx-header__start">
          <button
            ref={toggleRef}
            className="mx-header__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mx-menu"
            aria-label={open ? t('nav.close') : t('nav.open')}
            onClick={() => setOpen(current => !current)}
          >
            <span className="mx-header__burger" aria-hidden="true"><i /><i /></span>
            <span className="mx-header__toggle-label">{open ? copy.menuClose[locale] : t('nav.menuLabel')}</span>
          </button>
          <nav className="mx-header__links" aria-label={t('nav.primary')}>
            <a href="/collections/">{copy.navCollection[locale]}</a>
            <a href="/#chromatic-black">{copy.navChromatic[locale]}</a>
            <a href="/collections/#premium">{copy.navPremium[locale]}</a>
          </nav>
        </div>

        <a className="mx-header__brand" href="/" aria-label={t('nav.homeLabel')} onClick={close}>
          <BrandMark decorative />
        </a>

        <div className="mx-header__end">
          <nav className="mx-header__links" aria-label={t('nav.journal')}>
            <a href="/journal/">{copy.navJournal[locale]}</a>
            <a href="/#inner-circle">{copy.navInner[locale]}</a>
          </nav>
          {showBag && (
            <a className="mx-header__bag" href="/cart/" aria-label={totalQuantity === 1 ? t('bag.labelOne') : t('bag.label', { count: totalQuantity })}>
              <BagIcon />
              {totalQuantity > 0 && <span aria-hidden="true">{totalQuantity}</span>}
            </a>
          )}
        </div>
      </div>

      <div
        ref={panelRef}
        id="mx-menu"
        className="mx-menu"
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-label={t('nav.mobile')}
        inert={!open}
        aria-hidden={!open}
        onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}
      >
        <div className="mx-menu__panel">
          <section className="mx-menu__icons" aria-labelledby="mx-menu-icons">
            <h2 id="mx-menu-icons">{copy.menuIcons[locale]}</h2>
            <ul>
              {products.map(product => (
                <li key={product.id}>
                  <a href={productPath(product)} onClick={close}>
                    {product.media[0] && <img src={product.media[0].src} alt="" loading="lazy" decoding="async" />}
                    <span>{product.name}<small>{copy.inDevelopment[locale]}</small></span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <nav className="mx-menu__explore" aria-label={copy.menuExplore[locale]}>
            <h2>{copy.menuExplore[locale]}</h2>
            {exploreLinks.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
          </nav>

          <section className="mx-menu__services" aria-labelledby="mx-menu-services">
            <h2 id="mx-menu-services">{copy.menuServices[locale]}</h2>
            <a href="mailto:contact@vhoxwrld.com">{copy.menuContact[locale]}<small>contact@vhoxwrld.com</small></a>
            <a href="/policies.html">{copy.menuPolicies[locale]}</a>
            <MarketControls placement="mobile" tabIndex={open ? 0 : -1} />
          </section>
        </div>
      </div>
    </header>
  )
}
