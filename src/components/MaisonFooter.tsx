import { socialProfiles } from '../config/social'
import { maisonCopy } from '../data/maison'
import { productPath, products } from '../data/products'
import { useLocale } from '../i18n/useLocale'
import { BrandMark } from './BrandMark'
import { MarketControls } from './MarketControls'

const year = new Date().getFullYear()

export function MaisonFooter() {
  const { t, locale } = useLocale()
  const copy = maisonCopy

  return (
    <footer id="contact" className="mx-footer">
      <section className="mx-footer__letter" aria-labelledby="mx-letter-title">
        <div>
          <h2 id="mx-letter-title">{copy.footerLetterTitle[locale]}</h2>
          <p>{copy.footerLetterCopy[locale]}</p>
        </div>
        <a className="mx-button mx-button--light" href="/#inner-circle">{copy.footerLetterLink[locale]}</a>
      </section>

      <div className="mx-footer__columns">
        <nav aria-labelledby="mx-footer-collection">
          <h2 id="mx-footer-collection">{copy.navCollection[locale]}</h2>
          <a href="/collections/">DROP 001: SIGNAL</a>
          {products.map(product => <a key={product.id} href={productPath(product)}>{product.name}</a>)}
          <a href="/collections/#garments">{copy.navGarments[locale]}</a>
          <a href="/collections/#premium">VHOX Premium</a>
        </nav>

        <nav aria-labelledby="mx-footer-services">
          <h2 id="mx-footer-services">{copy.menuServices[locale]}</h2>
          <a href="mailto:contact@vhoxwrld.com">contact@vhoxwrld.com</a>
          <a href="mailto:contact@vhoxwrld.com?subject=VHOX%20Support">{copy.menuContact[locale]}</a>
          <a href="/cart/">{t('cart.title')}</a>
        </nav>

        <nav aria-labelledby="mx-footer-house">
          <h2 id="mx-footer-house">{copy.footerHouse[locale]}</h2>
          <a href="/#chromatic-black">Chromatic Black</a>
          <a href="/journal/">{copy.navJournal[locale]}</a>
          <a href="/manifesto/">{copy.menuManifesto[locale]}</a>
          <a href="/#inner-circle">{copy.navInner[locale]}</a>
        </nav>

        <nav aria-labelledby="mx-footer-legal">
          <h2 id="mx-footer-legal">{copy.footerLegal[locale]}</h2>
          <a href="/policies.html">{t('footer.policies')}</a>
          <a href="/terms.html">{t('footer.terms')}</a>
        </nav>
      </div>

      <div className="mx-footer__meta">
        <div className="mx-footer__social">
          <h2>{t('footer.social')}</h2>
          {socialProfiles.length > 0
            ? socialProfiles.map(profile => <a key={profile.label} href={profile.url} target="_blank" rel="noopener noreferrer">{profile.label}</a>)
            : <p>{t('social.pending')}</p>}
        </div>
        <div className="mx-footer__region">
          <h2>{copy.footerRegion[locale]}</h2>
          <MarketControls placement="footer" />
        </div>
      </div>

      <div className="mx-footer__base">
        <a className="mx-footer__brand" href="/" aria-label={t('nav.homeLabel')}><BrandMark decorative /></a>
        <p>{copy.footerTagline[locale]}</p>
        <p>© {year} VHOX WRLD</p>
        <a href="#main-content">{copy.backToTop[locale]} ↑</a>
      </div>
    </footer>
  )
}
