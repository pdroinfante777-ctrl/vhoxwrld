import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { chromaticBlackCopy } from '../data/chromaticBlack'
import { garmentCopy, garmentStories, premiumImages, type GarmentImage } from '../data/garmentEditorials'
import { maisonCopy, maisonSections } from '../data/maison'
import { productDescription, productPath, products } from '../data/products'
import { useLocale } from '../i18n/useLocale'

const copy = maisonCopy

function trackPadding(track: HTMLElement) {
  return parseFloat(window.getComputedStyle(track).paddingLeft) || 0
}

function garmentSources(image: GarmentImage) {
  const smallWidth = image.width > image.height ? 640 : Math.round(800 * image.width / image.height)
  return {
    src: `/garments/${image.name}.webp`,
    srcSet: `/garments/${image.name}-small.webp ${smallWidth}w, /garments/${image.name}.webp ${image.width}w`,
  }
}

export function MaisonHero() {
  const { locale } = useLocale()
  const alt = chromaticBlackCopy[locale].heroAlt
  return (
    <section id="overview" className="mx-hero" aria-labelledby="hero-title">
      <picture className="mx-hero__media">
        <source media="(min-width: 900px)" srcSet="/chromatic-black/vhox-drop-001-family.jpeg" width="1448" height="1086" />
        <img src="/chromatic-black/vhox-campaign-brutalist.jpeg" width="1122" height="1402" alt={alt} fetchPriority="high" decoding="async" />
      </picture>
      <div className="mx-hero__shade" aria-hidden="true" />
      <div className="mx-hero__content">
        <p className="mx-hero__status">{copy.heroStatus[locale]}</p>
        <h1 id="hero-title" className="mx-hero__title">
          <span>{copy.heroTitle[locale]}</span>
          <span>{copy.heroTitleTwo[locale]}</span>
        </h1>
        <p className="mx-hero__support">{copy.heroSupport[locale]}</p>
        <div className="mx-hero__actions">
          <a className="mx-button mx-button--light" href="/collections/">{copy.heroPrimary[locale]}</a>
          <a className="mx-button mx-button--ghost" href="#inner-circle">{copy.heroSecondary[locale]}</a>
        </div>
      </div>
      <p className="mx-hero__caption" aria-hidden="true">{copy.heroCaption[locale]}</p>
      <a className="mx-hero__scroll" href="#figures">{copy.scroll[locale]}<span aria-hidden="true" /></a>
    </section>
  )
}

export function MaisonSectionTabs() {
  const { locale } = useLocale()
  const [active, setActive] = useState<string>(maisonSections[0].id)

  useEffect(() => {
    const targets = maisonSections
      .map(section => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!targets.length || !('IntersectionObserver' in window)) return
    const watcher = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    targets.forEach(target => watcher.observe(target))
    return () => watcher.disconnect()
  }, [])

  return (
    <nav className="mx-tabs" aria-label={copy.tabsLabel[locale]}>
      <div className="mx-tabs__track">
        <span className="mx-tabs__name">DROP 001 · SIGNAL</span>
        {maisonSections.map(section => (
          <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? 'true' : undefined}>
            {copy[section.key][locale]}
          </a>
        ))}
      </div>
    </nav>
  )
}

export function MaisonFigures() {
  const { locale } = useLocale()
  return (
    <section id="figures" className="mx-figures" aria-labelledby="figures-title">
      <h2 id="figures-title" className="mx-figures__title">{copy.figuresTitle[locale]}</h2>
      <dl className="mx-figures__list">
        {copy.figures.map(figure => (
          <div key={figure.label.en}>
            <dt>{figure.label[locale]}</dt>
            <dd>{figure.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function MaisonPieces() {
  const { locale } = useLocale()
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const product = products[active]
  const media = product.media[0]

  const focusTab = (index: number) => {
    const next = (index + products.length) % products.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const specs = [
    { label: copy.specMaterial[locale], value: product.materials },
    { label: copy.specWeight[locale], value: product.fabricWeight },
    { label: copy.specFit[locale], value: product.fit },
    { label: copy.specRelease[locale], value: null },
    { label: copy.specPrice[locale], value: null },
  ]

  return (
    <section id="pieces" className="mx-pieces" aria-labelledby="pieces-title">
      <header className="mx-head">
        <h2 id="pieces-title">{copy.piecesTitle[locale]}</h2>
        <p>{copy.piecesIntro[locale]}</p>
      </header>

      <div className="mx-pieces__tabs" role="tablist" aria-label={copy.piecesTabs[locale]}>
        {products.map((item, index) => (
          <button
            key={item.id}
            ref={element => { tabRefs.current[index] = element }}
            id={`mx-piece-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="mx-piece-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') { event.preventDefault(); focusTab(index + 1) }
              if (event.key === 'ArrowLeft') { event.preventDefault(); focusTab(index - 1) }
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div id="mx-piece-panel" className="mx-pieces__panel" role="tabpanel" aria-labelledby={`mx-piece-tab-${product.id}`}>
        <figure className="mx-pieces__media">
          {media && <img key={media.src} src={media.src} alt={media.alt} loading="lazy" decoding="async" />}
          <figcaption>{copy.heroCaption[locale]}</figcaption>
        </figure>
        <div className="mx-pieces__body">
          <p className="mx-pieces__status">{copy.inDevelopment[locale]}</p>
          <h3>{product.name}</h3>
          <p>{productDescription(product, locale)}</p>
          <dl className="mx-pieces__specs">
            {specs.map(spec => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value ?? copy.pending[locale]}</dd>
              </div>
            ))}
          </dl>
          <div className="mx-pieces__actions">
            <a className="mx-button mx-button--dark" href={productPath(product)}>{copy.viewPiece[locale]}</a>
            <a className="mx-link" href="#inner-circle">{copy.privateAccess[locale]}<ArrowIcon /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

const toneImages = [
  { src: '/chromatic-black/vhox-black-cherry-tee.jpeg', width: 1122, height: 1402 },
  { src: '/chromatic-black/vhox-burnt-earth-tee.jpeg', width: 1122, height: 1402 },
  { src: '/chromatic-black/vhox-midnight-violet-tee.jpeg', width: 1448, height: 1086 },
]

export function MaisonChromatic() {
  const { locale } = useLocale()
  const chromatic = chromaticBlackCopy[locale]
  return (
    <section id="chromatic-black" className="mx-chromatic" aria-labelledby="chromatic-title">
      <figure className="mx-chromatic__lead">
        <img src="/chromatic-black/vhox-purple-detail.jpeg" width="1448" height="1086" alt={chromatic.detailAlt} loading="lazy" decoding="async" />
      </figure>
      <div className="mx-chromatic__copy">
        <h2 id="chromatic-title">{copy.chromaticTitle[locale]}</h2>
        <p>{copy.chromaticCopy[locale]}</p>
        <a className="mx-link mx-link--light" href="/journal/">{copy.chromaticLink[locale]}<ArrowIcon /></a>
      </div>
      <ul className="mx-chromatic__tones">
        {chromatic.studies.map((study, index) => (
          <li key={study.name}>
            <img src={toneImages[index].src} width={toneImages[index].width} height={toneImages[index].height} alt="" loading="lazy" decoding="async" />
            <h3>{study.name}</h3>
            <p>{study.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function MaisonGarments() {
  const { locale } = useLocale()
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const slides = garmentStories.flatMap(story => story.images.map(image => ({ story, image })))

  const goTo = (target: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, target))
    const track = trackRef.current
    const slide = track?.children[next] as HTMLElement | undefined
    if (track && slide) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({ left: slide.offsetLeft - trackPadding(track), behavior: smooth ? 'smooth' : 'auto' })
    }
    setIndex(next)
  }

  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const children = Array.from(track.children) as HTMLElement[]
    const start = track.scrollLeft + trackPadding(track)
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2
    const nearest = atEnd ? children.length - 1 : children.reduce((best, child, position) => (
      Math.abs(child.offsetLeft - start) < Math.abs(children[best].offsetLeft - start) ? position : best
    ), 0)
    if (nearest !== index) setIndex(nearest)
  }

  return (
    <section id="garments" className="mx-garments" aria-labelledby="garments-title">
      <header className="mx-head mx-head--row">
        <div>
          <h2 id="garments-title">{copy.garmentsTitle[locale]}</h2>
          <p>{garmentCopy.intro[locale]}</p>
        </div>
        <a className="mx-link" href="/collections/#garments">{copy.garmentsLink[locale]}<ArrowIcon /></a>
      </header>

      <div
        ref={trackRef}
        className="mx-garments__track"
        tabIndex={0}
        aria-label={copy.garmentsTitle[locale]}
        onScroll={onScroll}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') { event.preventDefault(); goTo(index + 1) }
          if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(index - 1) }
        }}
      >
        {slides.map(({ story, image }) => {
          const sources = garmentSources(image)
          return (
            <figure key={image.name} className="mx-garments__slide">
              <img src={sources.src} srcSet={sources.srcSet} sizes="(max-width: 700px) 78vw, 30vw" width={image.width} height={image.height} alt={image.alt[locale]} loading="lazy" decoding="async" />
              <figcaption><span>{story.title[locale]}</span><small>{copy.inDevelopment[locale]}</small></figcaption>
            </figure>
          )
        })}
      </div>

      <div className="mx-garments__controls">
        <span className="mx-garments__count" aria-live="polite">{index + 1} / {slides.length}</span>
        <div>
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={copy.previous[locale]}>←</button>
          <button type="button" onClick={() => goTo(index + 1)} disabled={index === slides.length - 1} aria-label={copy.next[locale]}>→</button>
        </div>
      </div>
      <p className="mx-note">{garmentCopy.note[locale]}</p>
    </section>
  )
}

export function MaisonPremium() {
  const { locale } = useLocale()
  const [atelier, courtyard] = premiumImages
  const atelierSources = garmentSources(atelier)
  const courtyardSources = garmentSources(courtyard)
  return (
    <section id="premium" className="mx-premium" aria-labelledby="premium-title">
      <figure className="mx-premium__wide">
        <img src={atelierSources.src} srcSet={atelierSources.srcSet} sizes="100vw" width={atelier.width} height={atelier.height} alt={atelier.alt[locale]} loading="lazy" decoding="async" />
      </figure>
      <div className="mx-premium__copy">
        <h2 id="premium-title">{garmentCopy.premiumTitle[locale]}</h2>
        <p>{garmentCopy.premiumDescription[locale]}</p>
        <a className="mx-button mx-button--dark" href="/collections/#premium">{copy.premiumLink[locale]}</a>
        <p className="mx-note">{garmentCopy.premiumNote[locale]}</p>
      </div>
      <figure className="mx-premium__tall">
        <img src={courtyardSources.src} srcSet={courtyardSources.srcSet} sizes="(max-width: 900px) 100vw, 40vw" width={courtyard.width} height={courtyard.height} alt={courtyard.alt[locale]} loading="lazy" decoding="async" />
        <figcaption>{garmentCopy.courtyard[locale]}</figcaption>
      </figure>
    </section>
  )
}

export function MaisonNextSteps() {
  const { locale } = useLocale()
  return (
    <nav className="mx-next" aria-labelledby="mx-next-title">
      <h2 id="mx-next-title">{copy.nextTitle[locale]}</h2>
      <ul>
        {copy.nextSteps.map(step => (
          <li key={step.href}><a href={step.href}>{step.label[locale]}<ArrowIcon /></a></li>
        ))}
      </ul>
    </nav>
  )
}
