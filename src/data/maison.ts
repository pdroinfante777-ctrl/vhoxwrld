import type { Locale } from '../i18n/translations'

// Copy for the VHOX maison layout: a full-bleed campaign cover, a section
// presentation band, explore cards, a grid of pieces and a client-service footer.
// Every statement stays within what is confirmed: SIGNAL pieces are in
// development, so no price, material, date or stock is stated here.

type Localized = Record<Locale, string>
const text = (es: string, en: string, pt: string, fr: string): Localized => ({ es, en, pt, fr })

export const maisonCopy = {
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

  pending: text('Por confirmar', 'To be confirmed', 'A confirmar', 'À confirmer'),
  inDevelopment: text('En desarrollo', 'In development', 'Em desenvolvimento', 'En développement'),

  previous: text('Anterior', 'Previous', 'Anterior', 'Précédent'),
  next: text('Siguiente', 'Next', 'Próxima', 'Suivant'),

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

// Home page order, after the stage and the "VHOX presenta" band: three
// "keep exploring" cards, a grid of every piece and garment family, the
// collection questions and the Inner Circle sign-up.
export const layoutCopy = {
  utilityLabel: text('Enlaces rápidos', 'Quick links', 'Links rápidos', 'Liens rapides'),
  utilityFaq: text('Preguntas', 'FAQs', 'Perguntas', 'Questions'),
  utilityContact: text('Contacto', 'Contact', 'Contato', 'Contact'),
  exploreKicker: text('Explora más', 'Explore more', 'Explore mais', 'Explorer plus'),
  exploreTitle: text('Sigue el recorrido VHOX', 'Continue through VHOX', 'Continue pela VHOX', 'Poursuivre avec VHOX'),
  lineupKicker: text('DROP 001 · SIGNAL y prendas', 'DROP 001 · SIGNAL and garments', 'DROP 001 · SIGNAL e peças', 'DROP 001 · SIGNAL et pièces'),
  lineupTitle: text('Las piezas', 'The pieces', 'As peças', 'Les pièces'),
  faqTitle: text('Preguntas frecuentes', 'Frequently asked questions', 'Perguntas frequentes', 'Questions fréquentes'),
}

export type ExploreCard = { id: string; image: string; width: number; height: number; title: Localized; body: Localized; href: string }

export const exploreCards: ExploreCard[] = [
  {
    id: 'chromatic-black',
    image: '/chromatic-black/vhox-purple-detail.webp', width: 1448, height: 1086,
    title: text('Descubre Chromatic Black', 'Discover Chromatic Black', 'Descubra Chromatic Black', 'Découvrir Chromatic Black'),
    body: text(
      'De lejos se lee negro. Con la luz, el ángulo y el movimiento aparece un subtono propio: violeta, cereza o tierra.',
      'Black from a distance. Light, angle and movement reveal an undertone of its own: violet, cherry or earth.',
      'De longe parece preto. Com a luz, o ângulo e o movimento surge um subtom próprio: violeta, cereja ou terra.',
      'Noir de loin. La lumière, l’angle et le mouvement révèlent un sous-ton propre : violet, cerise ou terre.',
    ),
    href: '/journal/',
  },
  {
    id: 'premium',
    image: '/garments/premium-atelier.webp', width: 1536, height: 1024,
    title: text('Descubre VHOX Premium', 'Discover VHOX Premium', 'Descubra VHOX Premium', 'Découvrir VHOX Premium'),
    body: text(
      'Volúmenes largos, capas abiertas y más tiempo de taller. Una dirección de prendas que sigue en desarrollo.',
      'Long silhouettes, open layers and more time in the workshop. A garment direction still in development.',
      'Volumes longos, camadas abertas e mais tempo de ateliê. Uma direção de peças ainda em desenvolvimento.',
      'Silhouettes longues, couches ouvertes et plus de temps en atelier. Une direction encore en développement.',
    ),
    href: '/collections/#premium',
  },
  {
    id: 'manifesto',
    image: '/chromatic-black/vhox-campaign-brutalist.webp', width: 1122, height: 1402,
    title: text('Descubre el manifiesto', 'Discover the manifesto', 'Descubra o manifesto', 'Découvrir le manifeste'),
    body: text(
      'Por qué VHOX trabaja un solo color, cómo decide cada forma y qué no va a hacer para seguir una tendencia.',
      'Why VHOX works one colour, how it decides each shape and what it will not do to follow a trend.',
      'Por que a VHOX trabalha uma só cor, como decide cada forma e o que não fará para seguir uma tendência.',
      'Pourquoi VHOX travaille une seule couleur, comment elle décide chaque forme et ce qu’elle refuse pour suivre une tendance.',
    ),
    href: '/manifesto/',
  },
]
