import { useEffect, useState } from 'react'
import { chromaticBlackCopy } from '../data/chromaticBlack'
import { garmentCopy, garmentStories, type GarmentImage } from '../data/garmentEditorials'
import { exploreCards, layoutCopy, maisonCopy, stageCopy, stageSlides } from '../data/maison'
import { productPath, products } from '../data/products'
import { seoCopy } from '../seo/content'
import { useLocale } from '../i18n/useLocale'

const copy = maisonCopy

function garmentSources(image: GarmentImage) {
  const smallWidth = image.width > image.height ? 640 : Math.round(800 * image.width / image.height)
  return {
    src: `/garments/${image.name}.webp`,
    srcSet: `/garments/${image.name}-small.webp ${smallWidth}w, /garments/${image.name}.webp ${image.width}w`,
  }
}

const stageInterval = 7000

export function MaisonHero() {
  const { locale } = useLocale()
  const alt = chromaticBlackCopy[locale].heroAlt
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [held, setHeld] = useState(false)
  const total = stageSlides.length
  const running = playing && !held

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setActive(current => (current + 1) % total), stageInterval)
    return () => window.clearTimeout(timer)
  }, [running, active, total])

  useEffect(() => {
    const onVisibility = () => setHeld(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const go = (index: number) => setActive((index + total) % total)

  return (
    <section
      id="overview"
      className={`mx-hero mx-stage${running ? '' : ' mx-stage--paused'}`}
      aria-labelledby="hero-title"
      aria-roledescription="carrusel"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false) }}
    >
      {stageSlides.map((slide, index) => {
        const current = index === active
        const first = index === 0
        return (
          <div
            key={slide.id}
            className={`mx-stage__slide${current ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${stageCopy.slide[locale]} ${index + 1} ${stageCopy.of[locale]} ${total}`}
            aria-hidden={current ? undefined : true}
            inert={current ? undefined : true}
          >
            <picture className="mx-hero__media">
              <source media="(min-width: 900px)" srcSet={slide.desktop.src} width={slide.desktop.width} height={slide.desktop.height} />
              <img
                src={slide.mobile.src}
                width={slide.mobile.width}
                height={slide.mobile.height}
                alt={first ? alt : ''}
                style={{ objectPosition: slide.position }}
                fetchPriority={first ? 'high' : undefined}
                loading={first ? undefined : 'lazy'}
                decoding="async"
              />
            </picture>
            <div className="mx-hero__shade" aria-hidden="true" />
            <div className="mx-hero__content">
              <p className="mx-hero__status">{slide.eyebrow[locale]}</p>
              {first ? (
                <h1 id="hero-title" className="mx-hero__title">
                  <span>{copy.heroTitle[locale]}</span>
                  <span>{copy.heroTitleTwo[locale]}</span>
                </h1>
              ) : (
                <p className="mx-hero__title"><span>{slide.title[locale]}</span></p>
              )}
              <p className="mx-hero__support">{slide.support[locale]}</p>
              <div className="mx-hero__actions">
                <a className="mx-cta" href={slide.href}>{slide.cta[locale]}</a>
                {first && <a className="mx-cta mx-cta--quiet" href="#inner-circle">{copy.heroSecondary[locale]}</a>}
              </div>
            </div>
          </div>
        )
      })}

      <div className="mx-stage__controls">
        <span className="mx-stage__count" aria-live={running ? 'off' : 'polite'}>
          {String(active + 1).padStart(2, '0')} <i aria-hidden="true">/</i> {String(total).padStart(2, '0')}
        </span>
        <ol className="mx-stage__dots">
          {stageSlides.map((slide, index) => (
            <li key={slide.id}>
              <button
                type="button"
                className={index === active ? 'is-active' : undefined}
                aria-current={index === active ? 'true' : undefined}
                aria-label={`${stageCopy.slide[locale]} ${index + 1} ${stageCopy.of[locale]} ${total}`}
                onClick={() => go(index)}
              >
                <span key={index === active ? `run-${active}` : 'idle'} />
              </button>
            </li>
          ))}
        </ol>
        <div className="mx-stage__buttons">
          <button type="button" onClick={() => go(active - 1)} aria-label={copy.previous[locale]}>←</button>
          <button type="button" onClick={() => setPlaying(current => !current)} aria-label={playing ? stageCopy.pause[locale] : stageCopy.play[locale]}>
            <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label={copy.next[locale]}>→</button>
        </div>
      </div>
    </section>
  )
}

export function MaisonPresents() {
  const { locale } = useLocale()
  return (
    <section id="presents" className="mx-presents" aria-labelledby="presents-title">
      <div className="mx-presents__silk" aria-hidden="true" />
      <div className="mx-presents__inner">
        <p className="mx-presents__eyebrow">{stageCopy.presentsEyebrow[locale]}</p>
        <h2 id="presents-title">{stageCopy.presentsTitle[locale]}</h2>
        <p>{stageCopy.presentsCopy[locale]}</p>
        <a className="mx-cta" href="#pieces">{stageCopy.presentsCta[locale]}</a>
      </div>
    </section>
  )
}

export function MaisonExplore() {
  const { locale } = useLocale()
  return (
    <section id="explore" className="mx-explore" aria-labelledby="explore-title">
      <header className="mx-explore__head">
        <p className="mx-kicker">{layoutCopy.exploreKicker[locale]}</p>
        <h2 id="explore-title">{layoutCopy.exploreTitle[locale]}</h2>
      </header>
      <div className="mx-explore__cards">
        {exploreCards.map(card => (
          <article key={card.id} id={card.id} className="mx-explore__card">
            <a href={card.href}>
              <span className="mx-explore__media">
                <img src={card.image} width={card.width} height={card.height} alt="" loading="lazy" decoding="async" />
              </span>
              <h3>{card.title[locale]}</h3>
              <p>{card.body[locale]}</p>
              <span className="mx-cta">{stageCopy.discover[locale]}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export function MaisonLineup() {
  const { locale } = useLocale()
  const tiles = [
    ...products.map(product => ({
      id: product.id,
      name: product.name,
      note: copy.inDevelopment[locale],
      href: productPath(product),
      src: product.media[0]?.src ?? '',
      alt: product.media[0]?.alt ?? '',
      wide: false,
    })),
    ...garmentStories.map(story => ({
      id: story.id,
      name: story.title[locale],
      note: garmentCopy.collection[locale],
      href: '/collections/#garments',
      src: garmentSources(story.images[0]).src,
      alt: story.images[0].alt[locale],
      wide: true,
    })),
  ]
  return (
    <section id="pieces" className="mx-lineup" aria-labelledby="lineup-title">
      <header className="mx-lineup__head">
        <p className="mx-kicker">{layoutCopy.lineupKicker[locale]}</p>
        <h2 id="lineup-title">{layoutCopy.lineupTitle[locale]}</h2>
      </header>
      <ul className="mx-lineup__grid">
        {tiles.map(tile => (
          <li key={tile.id} className={tile.wide ? 'mx-lineup__tile mx-lineup__tile--quarter' : 'mx-lineup__tile'}>
            <a href={tile.href}>
              <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" />
              <span className="mx-lineup__shade" aria-hidden="true" />
              <span className="mx-lineup__text">
                <small>{tile.note}</small>
                <strong>{tile.name}</strong>
                <span className="mx-cta">{stageCopy.discover[locale]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function MaisonFaq() {
  const { locale } = useLocale()
  return (
    <section id="faq" className="mx-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{layoutCopy.faqTitle[locale]}</h2>
      <div className="mx-faq__list">
        {seoCopy[locale].faq.map(item => (
          <details key={item.question}>
            <summary>{item.question}<span aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
        <details>
          <summary>{copy.menuContact[locale]}<span aria-hidden="true" /></summary>
          <p><a href="mailto:contact@vhoxwrld.com">contact@vhoxwrld.com</a></p>
        </details>
      </div>
    </section>
  )
}
