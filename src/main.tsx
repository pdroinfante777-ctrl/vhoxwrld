import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'
import './styles/luxury.css'
import './styles/chromatic.css'
import './styles/seo.css'
import './styles/editorial.css'
import './styles/garments.css'
import './styles/maison.css'
import { AppRoot } from './AppRoot'
import { readInitialLocale } from './i18n/localeState'
import { configureGoogleSiteVerification } from './seo/metadata'
import { legacyRedirect } from './seo/redirects'

configureGoogleSiteVerification()

const redirect = legacyRedirect(window.location.pathname)
if (redirect) window.location.replace(redirect)
else {
  const container = document.getElementById('root')!
  // Routes are prerendered at build time in one language. Hydrate when the
  // visitor starts in that language; otherwise render fresh in theirs.
  const prerenderedLocale = container.dataset.prerenderLocale
  if (prerenderedLocale && container.firstElementChild && prerenderedLocale === readInitialLocale()) {
    hydrateRoot(container, <AppRoot />)
  } else {
    createRoot(container).render(<AppRoot />)
  }
}
