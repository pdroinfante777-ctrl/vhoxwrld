export const siteOrigin = 'https://vhoxwrld.com'

export const publicSeoRoutes = [
  {
    path: '/',
    title: 'VHOX — Chromatic Black | Streetwear Premium',
    description: 'VHOX desarrolla streetwear premium casi negro mediante peso, proporción y contención. De lejos, negro. De cerca, VHOX.',
    h1: 'DE LEJOS, NEGRO. DE CERCA, VHOX.',
  },
  {
    path: '/collections/',
    title: 'DROP 001: SIGNAL — Colección VHOX',
    description: 'SIGNAL CORE TEE, NIGHT BLOOM TEE y CRYSTAL SIGNAL TEE son las piezas planeadas de DROP 001: SIGNAL. Fotos de producto, especificaciones, precio y lanzamiento siguen pendientes.',
    h1: 'SIGNAL.',
  },
  {
    path: '/journal/',
    title: 'VHOX Journal — Material, Identidad y Chromatic Black',
    description: 'Lee notas de campo VHOX sobre color casi negro, construcción, proporción e identidad independiente detrás de Chromatic Black.',
    h1: 'MÁS ALLÁ DE LA SUPERFICIE.',
  },
  {
    path: '/manifesto/',
    title: 'Manifiesto VHOX — Un Lenguaje Streetwear Independiente',
    description: 'Descubre el manifiesto VHOX: una disciplina de material casi negro, forma exacta e identidad sin compromisos.',
    h1: 'LA OSCURIDAD ES UNA SUPERFICIE.',
  },
]

export const noindexSeoRoutes = [
  { path: '/collections/signal-core-tee/', title: 'SIGNAL CORE TEE — VHOX / Estudio conceptual', description: 'Vista previa de SIGNAL CORE TEE de DROP 001: SIGNAL. Solo estudio de campaña; muestras físicas, especificaciones, precio y lanzamiento siguen pendientes.' },
  { path: '/collections/night-bloom-tee/', title: 'NIGHT BLOOM TEE — VHOX / Estudio conceptual', description: 'Vista previa de NIGHT BLOOM TEE de DROP 001: SIGNAL. Solo estudio de campaña; muestras físicas, especificaciones, precio y lanzamiento siguen pendientes.' },
  { path: '/collections/crystal-signal-tee/', title: 'CRYSTAL SIGNAL TEE — VHOX / Estudio conceptual', description: 'Vista previa de CRYSTAL SIGNAL TEE de DROP 001: SIGNAL. Solo estudio de campaña; muestras físicas, especificaciones, precio y lanzamiento siguen pendientes.' },
  {
    path: '/cart/',
    title: 'Tu bolsa. — VHOX',
    description: 'Bolsa local de VHOX para piezas verificadas comercialmente. Ningún pago se procesa en esta web.',
  },
]

export function canonicalUrl(path) {
  return new URL(path, siteOrigin).toString()
}
