import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalUrl, noindexSeoRoutes, publicSeoRoutes } from '../seo.config.mjs'

const distRoot = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', distRoot), 'utf8')

function getInlineScriptHash(html, id) {
  const content = html.match(new RegExp(`<script id="${id}"[^>]*>([\\s\\S]*?)<\\/script>`))?.[1]
  if (!content) throw new Error(`Inline script #${id} was not found while generating the CSP hash.`)
  return createHash('sha256').update(content, 'utf8').digest('base64')
}

// Every inline script needs its hash in the Content-Security-Policy.
const inlineScriptHashes = ['vhox-organization-schema', 'vhox-locale-gate'].map((id) => getInlineScriptHash(template, id))

// Server render of each route, so crawlers, link previews and the first
// paint get real content instead of an empty root, in Spanish, the main
// language. The client hydrates it unless the visitor saved another language
// (see src/main.tsx and the vhox-locale-gate script in index.html).
const PRERENDER_LOCALE = 'es'
const memoryStorage = () => {
  const values = new Map()
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value)), removeItem: (key) => values.delete(key) }
}
const serverLocation = { pathname: '/', hash: '', search: '', href: canonicalUrl('/') }
Object.assign(globalThis, {
  window: globalThis,
  location: serverLocation,
  localStorage: memoryStorage(),
  sessionStorage: memoryStorage(),
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
})
Object.defineProperty(globalThis, 'navigator', { value: { language: PRERENDER_LOCALE, languages: [PRERENDER_LOCALE] }, configurable: true })
const { render } = await import(new URL('../.ssr/entry-server.js', import.meta.url).href)

// The home cover shows a landscape campaign image from 900px up and a
// portrait one below; preload only the one this screen will use.
const heroPreload = [
  '<link rel="preload" as="image" href="/chromatic-black/vhox-drop-001-family.webp" media="(min-width: 900px)" fetchpriority="high" />',
  '<link rel="preload" as="image" href="/chromatic-black/vhox-campaign-brutalist.webp" media="(max-width: 899px)" fetchpriority="high" />',
].join('\n    ')

function renderRoute(path) {
  serverLocation.pathname = path
  serverLocation.href = canonicalUrl(path)
  return render()
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function pageHtml(route, robots) {
  const url = canonicalUrl(route.path)
  let html = template
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${url}" />`)
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtml(route.description)}" />`)
  html = html.replace(/<meta name="robots" content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${robots}" />`)
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${url}" />`)
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(route.title)}" />`)
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(route.description)}" />`)
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`)
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`)
  // React places resource hints (<link rel="preload">) at the start of the
  // markup. They belong in <head>: inside #root they would not match the
  // tree the client hydrates.
  let body = renderRoute(route.path)
  const hints = []
  body = body.replace(/^(?:<link [^>]*\/?>)+/, (links) => { hints.push(links); return '' })
  if (route.path === '/') hints.push(heroPreload)
  if (!html.includes('<div id="root"></div>')) throw new Error('The #root element was not found while prerendering.')
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerender-locale="${PRERENDER_LOCALE}">${body}</div>`)
  if (hints.length) html = html.replace('</head>', () => `    ${hints.join('\n    ')}\n  </head>`)
  return html
}

for (const route of [...publicSeoRoutes, ...noindexSeoRoutes]) {
  const output = new URL(`.${route.path}index.html`, distRoot)
  await mkdir(dirname(fileURLToPath(output)), { recursive: true })
  await writeFile(fileURLToPath(output), pageHtml(route, publicSeoRoutes.includes(route) ? 'index, follow' : 'noindex, follow'), 'utf8')
}

// Preserve the Hostinger routing and status-page configuration in the production artifact.
for (const filename of ['.htaccess', '404.html']) {
  const source = new URL(`../public/${filename}`, import.meta.url)
  const destination = join(fileURLToPath(distRoot), filename)
  const sourceContent = await readFile(source, 'utf8')
  const outputContent = filename === '.htaccess'
    ? sourceContent.replace('__VHOX_SCHEMA_HASH__', () => inlineScriptHashes.join("' 'sha256-"))
    : sourceContent
  await writeFile(destination, outputContent, 'utf8')
}
