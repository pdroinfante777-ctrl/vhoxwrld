import type { Locale } from '../i18n/translations'

// Copy for the VHOX maison layout: a full-bleed campaign cover, a section
// tab bar, a figures band, piece-by-piece panels and a client-service footer.
// Every statement stays within what is confirmed: SIGNAL pieces are in
// development, so no price, material, date or stock is stated here.

type Localized = Record<Locale, string>
const text = (es: string, en: string, pt: string, fr: string): Localized => ({ es, en, pt, fr })

export const maisonCopy = {
  announcement: text(
    'DROP 001: SIGNAL está en desarrollo. Acceso anticipado en el Inner Circle.',
    'DROP 001: SIGNAL is in development. Early access through the Inner Circle.',
    'DROP 001: SIGNAL está em desenvolvimento. Acesso antecipado no Inner Circle.',
    'DROP 001 : SIGNAL est en développement. Accès anticipé via l’Inner Circle.',
  ),
  announcementLink: text('Unirme', 'Join', 'Participar', 'Rejoindre'),
  navCollection: text('Colección', 'Collection', 'Coleção', 'Collection'),
  navGarments: text('Prendas', 'Garments', 'Peças', 'Pièces'),
  navChromatic: text('Chromatic Black', 'Chromatic Black', 'Chromatic Black', 'Chromatic Black'),
  navPremium: text('Premium', 'Premium', 'Premium', 'Premium'),
  navJournal: text('Journal', 'Journal', 'Journal', 'Journal'),
  navInner: text('Inner Circle', 'Inner Circle', 'Inner Circle', 'Inner Circle'),
  menuIcons: text('Las piezas', 'The pieces', 'As peças', 'Les pièces'),
  menuExplore: text('Explorar', 'Explore', 'Explorar', 'Explorer'),
  menuServices: text('Servicio al cliente', 'Client services', 'Atendimento', 'Service client'),
  menuManifesto: text('Manifiesto', 'Manifesto', 'Manifesto', 'Manifeste'),
  menuContact: text('Escríbenos', 'Write to us', 'Fale conosco', 'Nous écrire'),
  menuPolicies: text('Políticas', 'Policies', 'Políticas', 'Politiques'),
  menuClose: text('Cerrar', 'Close', 'Fechar', 'Fermer'),

  heroStatus: text('DROP 001 · SIGNAL · En desarrollo', 'DROP 001 · SIGNAL · In development', 'DROP 001 · SIGNAL · Em desenvolvimento', 'DROP 001 · SIGNAL · En développement'),
  heroTitle: text('De lejos, negro.', 'From a distance, black.', 'De longe, preto.', 'De loin, noir.'),
  heroTitleTwo: text('De cerca, VHOX.', 'Up close, VHOX.', 'De perto, VHOX.', 'De près, VHOX.'),
  heroSupport: text(
    'Streetwear premium en tonos casi negros. Violeta, cereza y tierra aparecen solo con la luz.',
    'Premium streetwear in near-black tones. Violet, cherry and earth appear only in the light.',
    'Streetwear premium em tons quase pretos. Violeta, cereja e terra aparecem só com a luz.',
    'Streetwear premium aux tons presque noirs. Violet, cerise et terre n’apparaissent qu’à la lumière.',
  ),
  heroPrimary: text('Explorar SIGNAL', 'Explore SIGNAL', 'Explorar SIGNAL', 'Explorer SIGNAL'),
  heroSecondary: text('Acceso anticipado', 'Early access', 'Acesso antecipado', 'Accès anticipé'),
  heroCaption: text('Imagen de campaña', 'Campaign image', 'Imagem de campanha', 'Image de campagne'),
  scroll: text('Desliza', 'Scroll', 'Role', 'Défiler'),

  tabsLabel: text('Secciones de la página', 'Page sections', 'Seções da página', 'Sections de la page'),
  tabOverview: text('Resumen', 'Overview', 'Resumo', 'Aperçu'),
  tabPieces: text('Las piezas', 'The pieces', 'As peças', 'Les pièces'),
  tabChromatic: text('Chromatic Black', 'Chromatic Black', 'Chromatic Black', 'Chromatic Black'),
  tabGarments: text('Prendas', 'Garments', 'Peças', 'Pièces'),
  tabPremium: text('Premium', 'Premium', 'Premium', 'Premium'),
  tabInner: text('Inner Circle', 'Inner Circle', 'Inner Circle', 'Inner Circle'),

  figuresTitle: text('El primer drop, en cifras.', 'The first drop, in figures.', 'O primeiro drop, em números.', 'Le premier drop, en chiffres.'),
  figures: [
    { value: '001', label: text('Drop', 'Drop', 'Drop', 'Drop') },
    { value: '03', label: text('Piezas planeadas', 'Planned pieces', 'Peças planejadas', 'Pièces prévues') },
    { value: '03', label: text('Tonos del negro', 'Tones of black', 'Tons do preto', 'Tons du noir') },
    { value: '04', label: text('Idiomas', 'Languages', 'Idiomas', 'Langues') },
  ],

  piecesTitle: text('Tres piezas. Un mismo negro.', 'Three pieces. One black.', 'Três peças. Um só preto.', 'Trois pièces. Un même noir.'),
  piecesIntro: text(
    'Cada pieza de SIGNAL se presenta con lo que ya está decidido y lo que falta confirmar. Nada se anuncia antes de tiempo.',
    'Each SIGNAL piece is shown with what is decided and what is still to be confirmed. Nothing is announced early.',
    'Cada peça do SIGNAL aparece com o que já está decidido e o que falta confirmar. Nada é anunciado antes da hora.',
    'Chaque pièce SIGNAL est présentée avec ce qui est décidé et ce qui reste à confirmer. Rien n’est annoncé trop tôt.',
  ),
  piecesTabs: text('Elige una pieza', 'Choose a piece', 'Escolha uma peça', 'Choisir une pièce'),
  specMaterial: text('Material', 'Material', 'Material', 'Matière'),
  specWeight: text('Gramaje', 'Fabric weight', 'Gramatura', 'Grammage'),
  specFit: text('Corte', 'Fit', 'Caimento', 'Coupe'),
  specRelease: text('Lanzamiento', 'Release', 'Lançamento', 'Sortie'),
  specPrice: text('Precio', 'Price', 'Preço', 'Prix'),
  pending: text('Por confirmar', 'To be confirmed', 'A confirmar', 'À confirmer'),
  viewPiece: text('Ver la pieza', 'View the piece', 'Ver a peça', 'Voir la pièce'),
  privateAccess: text('Pedir acceso', 'Request access', 'Pedir acesso', 'Demander l’accès'),
  inDevelopment: text('En desarrollo', 'In development', 'Em desenvolvimento', 'En développement'),

  chromaticTitle: text('El negro tiene más de un color.', 'Black has more than one colour.', 'O preto tem mais de uma cor.', 'Le noir a plus d’une couleur.'),
  chromaticCopy: text(
    'Chromatic Black es nuestra dirección visual: de lejos se lee negro, y con la luz, el ángulo y el movimiento aparece un subtono propio.',
    'Chromatic Black is our visual direction: black from a distance, with its own undertone revealed by light, angle and movement.',
    'Chromatic Black é a nossa direção visual: de longe parece preto e, com a luz, o ângulo e o movimento, surge um subtom próprio.',
    'Chromatic Black est notre direction visuelle : noir de loin, avec un sous-ton révélé par la lumière, l’angle et le mouvement.',
  ),
  chromaticLink: text('Leer el Journal', 'Read the Journal', 'Ler o Journal', 'Lire le Journal'),

  garmentsTitle: text('Prendas con carácter.', 'Clothes with character.', 'Peças com personalidade.', 'Des pièces de caractère.'),
  garmentsLink: text('Ver todas las prendas', 'View all garments', 'Ver todas as peças', 'Voir toutes les pièces'),
  previous: text('Anterior', 'Previous', 'Anterior', 'Précédent'),
  next: text('Siguiente', 'Next', 'Próxima', 'Suivant'),

  premiumLink: text('Descubrir Premium', 'Discover Premium', 'Descobrir Premium', 'Découvrir Premium'),

  nextTitle: text('Sigue explorando', 'Keep exploring', 'Continue explorando', 'Continuer l’exploration'),
  nextSteps: [
    { href: '/collections/', label: text('Explorar la colección', 'Explore the collection', 'Explorar a coleção', 'Explorer la collection') },
    { href: '#inner-circle', label: text('Unirme al Inner Circle', 'Join the Inner Circle', 'Entrar no Inner Circle', 'Rejoindre l’Inner Circle') },
    { href: '/manifesto/', label: text('Leer el manifiesto', 'Read the manifesto', 'Ler o manifesto', 'Lire le manifeste') },
    { href: 'mailto:contact@vhoxwrld.com', label: text('Escribirnos', 'Write to us', 'Falar conosco', 'Nous écrire') },
  ],

  footerLetterTitle: text('La carta de VHOX', 'The VHOX letter', 'A carta da VHOX', 'La lettre VHOX'),
  footerLetterCopy: text(
    'Avisos de drops, notas del Journal y acceso anticipado. Sin ruido.',
    'Drop notices, Journal notes and early access. No noise.',
    'Avisos de drops, notas do Journal e acesso antecipado. Sem ruído.',
    'Annonces de drops, notes du Journal et accès anticipé. Sans bruit.',
  ),
  footerLetterLink: text('Ir al Inner Circle', 'Go to the Inner Circle', 'Ir ao Inner Circle', 'Aller à l’Inner Circle'),
  footerHouse: text('La casa', 'The house', 'A casa', 'La maison'),
  footerLegal: text('Legal', 'Legal', 'Legal', 'Mentions légales'),
  footerRegion: text('Región e idioma', 'Region and language', 'Região e idioma', 'Région et langue'),
  footerTagline: text('Un movimiento exclusivo de VHOX.', 'An exclusive movement by VHOX.', 'Um movimento exclusivo da VHOX.', 'Un mouvement exclusif de VHOX.'),
  backToTop: text('Volver arriba', 'Back to top', 'Voltar ao topo', 'Retour en haut'),
}

export const maisonSections = [
  { id: 'overview', key: 'tabOverview' },
  { id: 'pieces', key: 'tabPieces' },
  { id: 'chromatic-black', key: 'tabChromatic' },
  { id: 'garments', key: 'tabGarments' },
  { id: 'premium', key: 'tabPremium' },
  { id: 'inner-circle', key: 'tabInner' },
] as const

// Full-screen campaign stage at the top of the home page: a slow cross-fade
// between three campaign images, one title and one call to action each.
// The first slide keeps the page's h1 and the preloaded hero images.
export type StageSlide = {
  id: string
  desktop: { src: string; width: number; height: number }
  mobile: { src: string; width: number; height: number }
  position: string
  eyebrow: Localized
  title: Localized
  support: Localized
  cta: Localized
  href: string
}

export const stageCopy = {
  label: text('Campaña VHOX', 'VHOX campaign', 'Campanha VHOX', 'Campagne VHOX'),
  slide: text('Imagen', 'Slide', 'Imagem', 'Image'),
  of: text('de', 'of', 'de', 'sur'),
  pause: text('Pausar', 'Pause', 'Pausar', 'Pause'),
  play: text('Reproducir', 'Play', 'Reproduzir', 'Lecture'),
  discover: text('Descubrir', 'Discover', 'Descobrir', 'Découvrir'),
  presentsEyebrow: text('VHOX presenta', 'VHOX presents', 'VHOX apresenta', 'VHOX présente'),
  presentsTitle: text('El negro, en movimiento.', 'Black, in motion.', 'O preto, em movimento.', 'Le noir, en mouvement.'),
  presentsCopy: text(
    'Una casa de streetwear que trabaja un solo color hasta que revela otros. DROP 001: SIGNAL es el primer capítulo.',
    'A streetwear house that works one colour until it reveals others. DROP 001: SIGNAL is the first chapter.',
    'Uma casa de streetwear que trabalha uma só cor até revelar outras. DROP 001: SIGNAL é o primeiro capítulo.',
    'Une maison de streetwear qui travaille une seule couleur jusqu’à en révéler d’autres. DROP 001 : SIGNAL en est le premier chapitre.',
  ),
  presentsCta: text('Ver las piezas', 'See the pieces', 'Ver as peças', 'Voir les pièces'),
}

export const stageSlides: StageSlide[] = [
  {
    id: 'signal',
    desktop: { src: '/chromatic-black/vhox-drop-001-family.webp', width: 1448, height: 1086 },
    mobile: { src: '/chromatic-black/vhox-campaign-brutalist.webp', width: 1122, height: 1402 },
    position: '50% 30%',
    eyebrow: maisonCopy.heroStatus,
    title: maisonCopy.heroTitle,
    support: maisonCopy.heroSupport,
    cta: maisonCopy.heroPrimary,
    href: '/collections/',
  },
  {
    id: 'violet',
    desktop: { src: '/chromatic-black/vhox-midnight-violet-tee.webp', width: 1448, height: 1086 },
    mobile: { src: '/chromatic-black/vhox-midnight-violet-tee.webp', width: 1448, height: 1086 },
    position: '50% 40%',
    eyebrow: text('Chromatic Black', 'Chromatic Black', 'Chromatic Black', 'Chromatic Black'),
    title: text('Violeta de medianoche.', 'Midnight violet.', 'Violeta da meia-noite.', 'Violet de minuit.'),
    support: text(
      'Un negro que guarda un violeta profundo. Se nota cuando la luz lo toca.',
      'A black that holds a deep violet. You see it when the light reaches it.',
      'Um preto que guarda um violeta profundo. Aparece quando a luz o toca.',
      'Un noir qui garde un violet profond. On le voit quand la lumière le touche.',
    ),
    cta: text('Descubrir el color', 'Discover the colour', 'Descobrir a cor', 'Découvrir la couleur'),
    href: '/#chromatic-black',
  },
  {
    id: 'premium',
    desktop: { src: '/chromatic-black/vhox-nylon-jacket.webp', width: 1254, height: 1254 },
    mobile: { src: '/chromatic-black/vhox-nylon-jacket.webp', width: 1254, height: 1254 },
    position: '50% 35%',
    eyebrow: text('VHOX Premium · En desarrollo', 'VHOX Premium · In development', 'VHOX Premium · Em desenvolvimento', 'VHOX Premium · En développement'),
    title: text('Hecho con calma.', 'Made without hurry.', 'Feito com calma.', 'Fait sans hâte.'),
    support: text(
      'Piezas con más tiempo de taller y detalles que se descubren de cerca.',
      'Pieces with more time in the workshop and details found up close.',
      'Peças com mais tempo de ateliê e detalhes que se descobrem de perto.',
      'Des pièces avec plus de temps en atelier et des détails qui se découvrent de près.',
    ),
    cta: text('Descubrir Premium', 'Discover Premium', 'Descobrir Premium', 'Découvrir Premium'),
    href: '/collections/#premium',
  },
]

// Images for the "keep exploring" tiles, in the order of maisonCopy.nextSteps.
export const nextStepImages = [
  '/chromatic-black/vhox-textured-black-tee.webp',
  '/chromatic-black/vhox-purple-detail.webp',
  '/chromatic-black/vhox-campaign-brutalist.webp',
  '/chromatic-black/vhox-black-cherry-tee.webp',
]
