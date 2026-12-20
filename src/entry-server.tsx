import { renderToString } from 'react-dom/server'
import { AppRoot } from './AppRoot'

// Build-time only: scripts/prerender-seo.mjs sets window.location for each
// route, calls render() and writes the HTML into that route's index.html.
export function render() {
  return renderToString(<AppRoot />)
}
