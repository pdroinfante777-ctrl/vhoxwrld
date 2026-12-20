import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { createContext, useContext, useState, useRef, useEffect, useMemo, StrictMode } from "react";
const CartContext = createContext(null);
function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
const currencies = ["USD", "MXN", "EUR"];
const currencyReference = {
  rates: {
    USD: 1,
    MXN: 17.8,
    EUR: 0.92
  }
};
const localeTags = {
  en: { USD: "en-US", MXN: "en-MX", EUR: "en-IE" },
  es: { USD: "es-US", MXN: "es-MX", EUR: "es-ES" },
  pt: { USD: "pt-US", MXN: "pt-MX", EUR: "pt-PT" },
  fr: { USD: "fr-US", MXN: "fr-MX", EUR: "fr-FR" }
};
const euroRegions = /* @__PURE__ */ new Set([
  "AT",
  "BE",
  "HR",
  "CY",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PT",
  "SK",
  "SI",
  "ES"
]);
function isCurrency(value) {
  return currencies.includes(value);
}
function detectCurrency(languages = [], timeZone = "") {
  const region = languages.map((language) => language.match(/[-_]([A-Z]{2})$/i)?.[1]?.toUpperCase()).find(Boolean);
  if (region === "MX" || timeZone.startsWith("America/Mexico")) return "MXN";
  if (region && euroRegions.has(region)) return "EUR";
  if (/Europe\/(Paris|Berlin|Madrid|Rome|Amsterdam|Brussels|Lisbon|Vienna|Dublin)/.test(timeZone)) return "EUR";
  return "USD";
}
function resolveInitialCurrency(storedCurrency, languages = [], timeZone = "") {
  return isCurrency(storedCurrency) ? storedCurrency : detectCurrency(languages, timeZone);
}
function convertFromUsd(amount, currency) {
  return amount * currencyReference.rates[currency];
}
function formatCurrency(amountInUsd, currency, locale) {
  return new Intl.NumberFormat(localeTags[locale][currency], {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "MXN" ? 0 : 2
  }).format(convertFromUsd(amountInUsd, currency));
}
const products = [
  {
    id: "signal-core-tee",
    slug: "signal-core-tee",
    name: "SIGNAL CORE TEE",
    subtitle: null,
    code: null,
    category: "VHOX / DROP 001 / SIGNAL",
    price: null,
    compareAtPrice: null,
    currency: "USD",
    description: {
      en: "A planned piece for DROP 001: SIGNAL. The current imagery is a campaign study only; the physical sample, specifications, release and official product media remain unconfirmed.",
      es: "Una pieza planeada para DROP 001: SIGNAL. Las imágenes actuales son únicamente un estudio de campaña; la muestra física, especificaciones, lanzamiento y medios oficiales siguen sin confirmarse.",
      pt: "Uma peça planejada para o DROP 001: SIGNAL. As imagens atuais são apenas um estudo de campanha; a amostra física, especificações, lançamento e mídia oficial seguem sem confirmação.",
      fr: "Une pièce prévue pour le DROP 001 : SIGNAL. Les images actuelles sont uniquement une étude de campagne ; l’échantillon physique, les spécifications, la sortie et les médias officiels restent à confirmer."
    },
    media: [
      {
        type: "image",
        src: "/chromatic-black/vhox-textured-black-tee.jpeg",
        alt: "Campaign study associated with SIGNAL CORE TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      },
      {
        type: "image",
        src: "/chromatic-black/vhox-purple-detail.jpeg",
        alt: "Detail campaign study associated with SIGNAL CORE TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      }
    ],
    thumbnails: [
      "/chromatic-black/vhox-textured-black-tee.jpeg",
      "/chromatic-black/vhox-purple-detail.jpeg"
    ],
    sizes: [],
    colors: [],
    materials: null,
    fabricWeight: null,
    sizeGuide: null,
    construction: null,
    features: [],
    fit: null,
    care: null,
    shipping: null,
    returns: null,
    availability: null,
    launchApproved: false,
    related: ["night-bloom-tee", "crystal-signal-tee"],
    purchaseUrl: null,
    visual: "slab"
  },
  {
    id: "night-bloom-tee",
    slug: "night-bloom-tee",
    name: "NIGHT BLOOM TEE",
    subtitle: null,
    code: null,
    category: "VHOX / DROP 001 / SIGNAL",
    price: null,
    compareAtPrice: null,
    currency: "USD",
    description: {
      en: "A planned piece for DROP 001: SIGNAL. The current imagery is a campaign study only; the physical sample, specifications, release and official product media remain unconfirmed.",
      es: "Una pieza planeada para DROP 001: SIGNAL. Las imágenes actuales son únicamente un estudio de campaña; la muestra física, especificaciones, lanzamiento y medios oficiales siguen sin confirmarse.",
      pt: "Uma peça planejada para o DROP 001: SIGNAL. As imagens atuais são apenas um estudo de campanha; a amostra física, especificações, lançamento e mídia oficial seguem sem confirmação.",
      fr: "Une pièce prévue pour le DROP 001 : SIGNAL. Les images actuelles sont uniquement une étude de campagne ; l’échantillon physique, les spécifications, la sortie et les médias officiels restent à confirmer."
    },
    media: [
      {
        type: "image",
        src: "/chromatic-black/vhox-black-cherry-tee.jpeg",
        alt: "Campaign study associated with NIGHT BLOOM TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      },
      {
        type: "image",
        src: "/chromatic-black/vhox-burnt-earth-tee.jpeg",
        alt: "Alternate campaign study associated with NIGHT BLOOM TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      }
    ],
    thumbnails: [
      "/chromatic-black/vhox-black-cherry-tee.jpeg",
      "/chromatic-black/vhox-burnt-earth-tee.jpeg"
    ],
    sizes: [],
    colors: [],
    materials: null,
    fabricWeight: null,
    sizeGuide: null,
    construction: null,
    features: [],
    fit: null,
    care: null,
    shipping: null,
    returns: null,
    availability: null,
    launchApproved: false,
    related: ["signal-core-tee", "crystal-signal-tee"],
    purchaseUrl: null,
    visual: "aperture"
  },
  {
    id: "crystal-signal-tee",
    slug: "crystal-signal-tee",
    name: "CRYSTAL SIGNAL TEE",
    subtitle: null,
    code: null,
    category: "VHOX / DROP 001 / SIGNAL",
    price: null,
    compareAtPrice: null,
    currency: "USD",
    description: {
      en: "A planned piece for DROP 001: SIGNAL. The current imagery is a campaign study only; the physical sample, specifications, release and official product media remain unconfirmed.",
      es: "Una pieza planeada para DROP 001: SIGNAL. Las imágenes actuales son únicamente un estudio de campaña; la muestra física, especificaciones, lanzamiento y medios oficiales siguen sin confirmarse.",
      pt: "Uma peça planejada para o DROP 001: SIGNAL. As imagens atuais são apenas um estudo de campanha; a amostra física, especificações, lançamento e mídia oficial seguem sem confirmação.",
      fr: "Une pièce prévue pour le DROP 001 : SIGNAL. Les images actuelles sont uniquement une étude de campagne ; l’échantillon physique, les spécifications, la sortie et les médias officiels restent à confirmer."
    },
    media: [
      {
        type: "image",
        src: "/chromatic-black/vhox-midnight-violet-tee.jpeg",
        alt: "Campaign study associated with CRYSTAL SIGNAL TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      },
      {
        type: "image",
        src: "/chromatic-black/vhox-drop-001-family.jpeg",
        alt: "Collection campaign study associated with CRYSTAL SIGNAL TEE; final product correspondence is unconfirmed",
        usage: "campaign-study",
        approvedForCommerce: false,
        objectFit: "contain"
      }
    ],
    thumbnails: [
      "/chromatic-black/vhox-midnight-violet-tee.jpeg",
      "/chromatic-black/vhox-drop-001-family.jpeg"
    ],
    sizes: [],
    colors: [],
    materials: null,
    fabricWeight: null,
    sizeGuide: null,
    construction: null,
    features: [],
    fit: null,
    care: null,
    shipping: null,
    returns: null,
    availability: null,
    launchApproved: false,
    related: ["signal-core-tee", "night-bloom-tee"],
    purchaseUrl: null,
    visual: "axis"
  }
];
function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
function getProductById(id) {
  return products.find((product) => product.id === id);
}
function getRelatedProducts(product) {
  return product.related.map(getProductById).filter((item) => Boolean(item));
}
function isProductPurchasable(product) {
  const hasApprovedProductMedia = product.media.some((media) => media.usage === "product" && media.approvedForCommerce && Boolean(media.src.trim()));
  const hasVariants = product.sizes.length > 0 && product.colors.length > 0;
  const hasConfirmedPrice = typeof product.price === "number" && Number.isFinite(product.price) && product.price > 0;
  const hasCompleteProductData = [
    product.materials,
    product.fabricWeight,
    product.sizeGuide,
    product.construction,
    product.fit,
    product.care,
    product.shipping,
    product.returns
  ].every((value) => Boolean(value?.trim()));
  const hasConfirmedCode = Boolean(product.code?.trim());
  const hasApprovedPurchaseUrl = isApprovedPurchaseUrl(product.purchaseUrl);
  return product.launchApproved && product.availability === "available" && hasConfirmedPrice && hasApprovedProductMedia && hasVariants && hasCompleteProductData && hasConfirmedCode && hasApprovedPurchaseUrl;
}
function isApprovedPurchaseUrl(value) {
  const candidate = value?.trim();
  if (!candidate) return false;
  if (Array.from(candidate).some((char) => char === "\\" || char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) return false;
  if (candidate.startsWith("/") && !candidate.startsWith("//")) return true;
  try {
    return new URL(candidate).protocol === "https:";
  } catch {
    return false;
  }
}
function formatProductPrice(product, currency, locale, pendingLabel = "PRICE PENDING") {
  if (product.price === null) return pendingLabel;
  return formatCurrency(product.price, currency, locale);
}
function productDescription(product, locale) {
  return product.description[locale];
}
function productPath(product) {
  return `/collections/${product.slug}/`;
}
const text$1 = (es2, en2, pt2, fr2) => ({ es: es2, en: en2, pt: pt2, fr: fr2 });
const maisonCopy = {
  announcement: text$1(
    "DROP 001: SIGNAL está en desarrollo. Acceso anticipado en el Inner Circle.",
    "DROP 001: SIGNAL is in development. Early access through the Inner Circle.",
    "DROP 001: SIGNAL está em desenvolvimento. Acesso antecipado no Inner Circle.",
    "DROP 001 : SIGNAL est en développement. Accès anticipé via l’Inner Circle."
  ),
  announcementLink: text$1("Unirme", "Join", "Participar", "Rejoindre"),
  navCollection: text$1("Colección", "Collection", "Coleção", "Collection"),
  navGarments: text$1("Prendas", "Garments", "Peças", "Pièces"),
  navChromatic: text$1("Chromatic Black", "Chromatic Black", "Chromatic Black", "Chromatic Black"),
  navPremium: text$1("Premium", "Premium", "Premium", "Premium"),
  navJournal: text$1("Journal", "Journal", "Journal", "Journal"),
  navInner: text$1("Inner Circle", "Inner Circle", "Inner Circle", "Inner Circle"),
  menuIcons: text$1("Las piezas", "The pieces", "As peças", "Les pièces"),
  menuExplore: text$1("Explorar", "Explore", "Explorar", "Explorer"),
  menuServices: text$1("Servicio al cliente", "Client services", "Atendimento", "Service client"),
  menuManifesto: text$1("Manifiesto", "Manifesto", "Manifesto", "Manifeste"),
  menuContact: text$1("Escríbenos", "Write to us", "Fale conosco", "Nous écrire"),
  menuPolicies: text$1("Políticas", "Policies", "Políticas", "Politiques"),
  menuClose: text$1("Cerrar", "Close", "Fechar", "Fermer"),
  heroStatus: text$1("DROP 001 · SIGNAL · En desarrollo", "DROP 001 · SIGNAL · In development", "DROP 001 · SIGNAL · Em desenvolvimento", "DROP 001 · SIGNAL · En développement"),
  heroTitle: text$1("De lejos, negro.", "From a distance, black.", "De longe, preto.", "De loin, noir."),
  heroTitleTwo: text$1("De cerca, VHOX.", "Up close, VHOX.", "De perto, VHOX.", "De près, VHOX."),
  heroSupport: text$1(
    "Streetwear premium en tonos casi negros. Violeta, cereza y tierra aparecen solo con la luz.",
    "Premium streetwear in near-black tones. Violet, cherry and earth appear only in the light.",
    "Streetwear premium em tons quase pretos. Violeta, cereja e terra aparecem só com a luz.",
    "Streetwear premium aux tons presque noirs. Violet, cerise et terre n’apparaissent qu’à la lumière."
  ),
  heroPrimary: text$1("Explorar SIGNAL", "Explore SIGNAL", "Explorar SIGNAL", "Explorer SIGNAL"),
  heroSecondary: text$1("Acceso anticipado", "Early access", "Acesso antecipado", "Accès anticipé"),
  heroCaption: text$1("Imagen de campaña", "Campaign image", "Imagem de campanha", "Image de campagne"),
  scroll: text$1("Desliza", "Scroll", "Role", "Défiler"),
  tabsLabel: text$1("Secciones de la página", "Page sections", "Seções da página", "Sections de la page"),
  tabOverview: text$1("Resumen", "Overview", "Resumo", "Aperçu"),
  tabPieces: text$1("Las piezas", "The pieces", "As peças", "Les pièces"),
  tabChromatic: text$1("Chromatic Black", "Chromatic Black", "Chromatic Black", "Chromatic Black"),
  tabGarments: text$1("Prendas", "Garments", "Peças", "Pièces"),
  tabPremium: text$1("Premium", "Premium", "Premium", "Premium"),
  tabInner: text$1("Inner Circle", "Inner Circle", "Inner Circle", "Inner Circle"),
  figuresTitle: text$1("El primer drop, en cifras.", "The first drop, in figures.", "O primeiro drop, em números.", "Le premier drop, en chiffres."),
  figures: [
    { value: "001", label: text$1("Drop", "Drop", "Drop", "Drop") },
    { value: "03", label: text$1("Piezas planeadas", "Planned pieces", "Peças planejadas", "Pièces prévues") },
    { value: "03", label: text$1("Tonos del negro", "Tones of black", "Tons do preto", "Tons du noir") },
    { value: "04", label: text$1("Idiomas", "Languages", "Idiomas", "Langues") }
  ],
  piecesTitle: text$1("Tres piezas. Un mismo negro.", "Three pieces. One black.", "Três peças. Um só preto.", "Trois pièces. Un même noir."),
  piecesIntro: text$1(
    "Cada pieza de SIGNAL se presenta con lo que ya está decidido y lo que falta confirmar. Nada se anuncia antes de tiempo.",
    "Each SIGNAL piece is shown with what is decided and what is still to be confirmed. Nothing is announced early.",
    "Cada peça do SIGNAL aparece com o que já está decidido e o que falta confirmar. Nada é anunciado antes da hora.",
    "Chaque pièce SIGNAL est présentée avec ce qui est décidé et ce qui reste à confirmer. Rien n’est annoncé trop tôt."
  ),
  piecesTabs: text$1("Elige una pieza", "Choose a piece", "Escolha uma peça", "Choisir une pièce"),
  specMaterial: text$1("Material", "Material", "Material", "Matière"),
  specWeight: text$1("Gramaje", "Fabric weight", "Gramatura", "Grammage"),
  specFit: text$1("Corte", "Fit", "Caimento", "Coupe"),
  specRelease: text$1("Lanzamiento", "Release", "Lançamento", "Sortie"),
  specPrice: text$1("Precio", "Price", "Preço", "Prix"),
  pending: text$1("Por confirmar", "To be confirmed", "A confirmar", "À confirmer"),
  viewPiece: text$1("Ver la pieza", "View the piece", "Ver a peça", "Voir la pièce"),
  privateAccess: text$1("Pedir acceso", "Request access", "Pedir acesso", "Demander l’accès"),
  inDevelopment: text$1("En desarrollo", "In development", "Em desenvolvimento", "En développement"),
  chromaticTitle: text$1("El negro tiene más de un color.", "Black has more than one colour.", "O preto tem mais de uma cor.", "Le noir a plus d’une couleur."),
  chromaticCopy: text$1(
    "Chromatic Black es nuestra dirección visual: de lejos se lee negro, y con la luz, el ángulo y el movimiento aparece un subtono propio.",
    "Chromatic Black is our visual direction: black from a distance, with its own undertone revealed by light, angle and movement.",
    "Chromatic Black é a nossa direção visual: de longe parece preto e, com a luz, o ângulo e o movimento, surge um subtom próprio.",
    "Chromatic Black est notre direction visuelle : noir de loin, avec un sous-ton révélé par la lumière, l’angle et le mouvement."
  ),
  chromaticLink: text$1("Leer el Journal", "Read the Journal", "Ler o Journal", "Lire le Journal"),
  garmentsTitle: text$1("Prendas con carácter.", "Clothes with character.", "Peças com personalidade.", "Des pièces de caractère."),
  garmentsLink: text$1("Ver todas las prendas", "View all garments", "Ver todas as peças", "Voir toutes les pièces"),
  previous: text$1("Anterior", "Previous", "Anterior", "Précédent"),
  next: text$1("Siguiente", "Next", "Próxima", "Suivant"),
  premiumLink: text$1("Descubrir Premium", "Discover Premium", "Descobrir Premium", "Découvrir Premium"),
  nextTitle: text$1("Siguientes pasos", "Next steps", "Próximos passos", "Prochaines étapes"),
  nextSteps: [
    { href: "/collections/", label: text$1("Explorar la colección", "Explore the collection", "Explorar a coleção", "Explorer la collection") },
    { href: "#inner-circle", label: text$1("Unirme al Inner Circle", "Join the Inner Circle", "Entrar no Inner Circle", "Rejoindre l’Inner Circle") },
    { href: "/manifesto/", label: text$1("Leer el manifiesto", "Read the manifesto", "Ler o manifesto", "Lire le manifeste") },
    { href: "mailto:contact@vhoxwrld.com", label: text$1("Escribirnos", "Write to us", "Falar conosco", "Nous écrire") }
  ],
  footerLetterTitle: text$1("La carta de VHOX", "The VHOX letter", "A carta da VHOX", "La lettre VHOX"),
  footerLetterCopy: text$1(
    "Avisos de drops, notas del Journal y acceso anticipado. Sin ruido.",
    "Drop notices, Journal notes and early access. No noise.",
    "Avisos de drops, notas do Journal e acesso antecipado. Sem ruído.",
    "Annonces de drops, notes du Journal et accès anticipé. Sans bruit."
  ),
  footerLetterLink: text$1("Ir al Inner Circle", "Go to the Inner Circle", "Ir ao Inner Circle", "Aller à l’Inner Circle"),
  footerHouse: text$1("La casa", "The house", "A casa", "La maison"),
  footerLegal: text$1("Legal", "Legal", "Legal", "Mentions légales"),
  footerRegion: text$1("Región e idioma", "Region and language", "Região e idioma", "Région et langue"),
  footerTagline: text$1("Un movimiento exclusivo de VHOX.", "An exclusive movement by VHOX.", "Um movimento exclusivo da VHOX.", "Un mouvement exclusif de VHOX."),
  backToTop: text$1("Volver arriba", "Back to top", "Voltar ao topo", "Retour en haut")
};
const maisonSections = [
  { id: "overview", key: "tabOverview" },
  { id: "pieces", key: "tabPieces" },
  { id: "chromatic-black", key: "tabChromatic" },
  { id: "garments", key: "tabGarments" },
  { id: "premium", key: "tabPremium" },
  { id: "inner-circle", key: "tabInner" }
];
const locales = ["en", "es", "pt", "fr"];
const en = {
  "meta.title": "VHOX — Chromatic Black | Independent Streetwear House",
  "meta.description": "VHOX develops premium near-black streetwear through weight, proportion and restraint. From a distance, black. Up close, VHOX.",
  "meta.cartDescription": "Local VHOX bag for commercially verified pieces. No payment is processed on this website.",
  "meta.notFoundDescription": "The requested VHOX route could not be found.",
  "language.label": "Language",
  "language.en": "English",
  "language.es": "Español",
  "language.pt": "Português",
  "language.fr": "Français",
  "currency.label": "Currency",
  "nav.home": "Home",
  "nav.shop": "Drop",
  "nav.details": "Chromatic Black",
  "nav.world": "Campaign",
  "nav.journal": "Journal",
  "nav.access": "Private access",
  "nav.lookbook": "Lookbook",
  "nav.research": "Research",
  "nav.testimonials": "Testimonials",
  "nav.contact": "Contact",
  "nav.primary": "Primary navigation",
  "nav.mobile": "Mobile navigation",
  "nav.open": "Open navigation menu",
  "nav.close": "Close navigation menu",
  "nav.homeLabel": "VHOX home",
  "nav.menuLabel": "Menu",
  "nav.drop001": "Collections",
  "nav.overlayCopy": "From a distance, black. Up close, VHOX.",
  "bag.label": "Shopping bag, {count} items",
  "bag.labelOne": "Shopping bag, 1 item",
  "hero.eyebrowOne": "VHOX / INDEPENDENT HOUSE",
  "brand.exclusiveMovement": "EXCLUSIVE MOVEMENT",
  "hero.title": "Darkness Revealed.",
  "hero.lineOne": "DARKNESS",
  "hero.lineTwo": "REVEALED",
  "hero.support": "NEAR BLACK. REVEALED IN MOTION.",
  "hero.collection": "EXPLORE COLLECTION",
  "hero.manifesto": "READ MANIFESTO",
  "hero.scroll": "SCROLL TO INITIATE",
  "hero.previous": "Previous campaign scene",
  "hero.next": "Next campaign scene",
  "hero.pause": "Pause campaign scenes",
  "hero.play": "Play campaign scenes",
  "hero.scenes": "Campaign scenes",
  "hero.showScene": "Show campaign scene",
  "hero.sceneBat": "BAT / THE ORIGINAL SIGNAL",
  "hero.sceneBatDetail": "IDENTITY TAKES FLIGHT",
  "hero.sceneRose": "ROSE / BEAUTY WITH AN EDGE",
  "hero.sceneRoseDetail": "TENSION BECOMES FORM",
  "hero.sceneVoid": "VOID / SPACE BECOMES PRESENCE",
  "hero.sceneVoidDetail": "ABSENCE LEAVES A MARK",
  "house.label": "HOUSE CODES / 01",
  "house.title": "A PRIVATE LANGUAGE OF MATERIAL AND FORM.",
  "house.intro": "Three disciplines define the VHOX house before any piece is allowed to become a product.",
  "house.hiddenTitle": "HIDDEN MATERIAL",
  "house.hiddenCopy": "VHOX studies near-black surfaces that reveal controlled undertones through light, angle, proximity and movement. Every physical result remains subject to real sample validation.",
  "house.exactTitle": "EXACT FORM",
  "house.exactCopy": "Volume, drape, proportion and the placement of every detail must feel intentional. Nothing enters the silhouette without purpose.",
  "house.privateTitle": "PRIVATE DISCIPLINE",
  "house.privateCopy": "VHOX does not chase noise or follow a trend cycle. The house builds a recognizable identity and a selective community through restraint.",
  "manifesto.label": "01 / MANIFESTO",
  "manifesto.intro": "VHOX creates an independent visual language through form, material and uncompromising identity.",
  "manifesto.lineOne": "DARKNESS IS NOT AN ABSENCE.",
  "manifesto.lineTwo": "IT IS A SURFACE WAITING TO RESPOND.",
  "manifesto.meta": "MATERIAL / LIGHT / MOVEMENT",
  "manifesto.closing": "Near black at rest.\nA hidden response in motion.",
  "fiber.label": "02 / FIBER STUDY",
  "fiber.note": "IDENTITY IN MOTION. FIVE FORMS, ONE VHOX SIGNAL.",
  "fiber.timeline": "Fiber study stages",
  "fiber.bat.name": "VHOX BAT",
  "fiber.bat.detail": "THE ORIGINAL SIGNAL TAKES FLIGHT",
  "fiber.shirt.name": "T-SHIRT FORM",
  "fiber.shirt.detail": "AN OVERSIZED STREETWEAR SILHOUETTE",
  "fiber.cap.name": "CAP FORM",
  "fiber.cap.detail": "STRUCTURE, CROWN AND DIRECTION",
  "fiber.hoodie.name": "HOODIE FORM",
  "fiber.hoodie.detail": "WEIGHT, SHELTER AND MOVEMENT",
  "fiber.wordmark.name": "VHOX SIGNAL",
  "fiber.wordmark.detail": "MOVEMENT CONDENSED INTO A MARK",
  "drop.label": "EDITORIAL STUDIES / UNCONFIRMED",
  "drop.title": "THREE STUDIES. ONE MATERIAL LANGUAGE.",
  "drop.description": "SIGNAL CORE TEE, NIGHT BLOOM TEE and CRYSTAL SIGNAL TEE are the planned pieces of DROP 001: SIGNAL. Campaign previews explore the direction; product imagery, specifications, price and release remain pending.",
  "drop.batCopy": "The original signal: sharp, nocturnal and impossible to mistake.",
  "drop.roseCopy": "Beauty held under tension. A softer form with an uncompromising edge.",
  "drop.voidCopy": "Presence built from absence, restraint and negative space.",
  "drop.explore": "Explore chapter",
  "categories.label": "GARMENT INDEX / VHOX",
  "categories.title": "THE MOVEMENT TAKES FORM.",
  "categories.description": "Each category extends the VHOX universe through original design, selected materials and precise construction.",
  "categories.shirt.name": "T-SHIRTS",
  "categories.shirt.state": "ORIGINAL GRAPHIC PIECES",
  "categories.cap.name": "CAPS",
  "categories.cap.state": "HEADWEAR / FUTURE MEDIA",
  "categories.shoe.name": "FOOTWEAR",
  "categories.shoe.state": "FUTURE DEVELOPMENT",
  "categories.future.name": "FUTURE DROPS",
  "categories.future.state": "NEW FORMS / NO DATE SET",
  "collection.label": "SELECTED FORMS / VHOX",
  "collection.title": "FORMS UNDER STUDY.",
  "collection.description": "These concepts remain outside commerce until VHOX approves physical samples, product media, specifications, price and availability. Their working names may change.",
  "details.label": "DETAIL STUDIES / VHOX",
  "details.title": "CONSTRUCTION SPEAKS QUIETLY.",
  "details.description": "A macro study of the elements that shape a VHOX piece. Final product specifications remain pending until verified.",
  "materialSystem.label": "VHOX MATERIAL SYSTEM / DIGITAL STUDY",
  "materialSystem.title": "DARKNESS WITH A HIDDEN RESPONSE.",
  "materialSystem.description": "Five near-black color studies react to simulated light, angle and distance without claiming a finished textile technology.",
  "materialSystem.digitalStudy": "DIGITAL MATERIAL STUDY",
  "materialSystem.activeLabel": "Select a VHOX material study",
  "materialSystem.controls": "Material simulation controls",
  "materialSystem.illumination": "LIGHT",
  "materialSystem.angle": "ANGLE",
  "materialSystem.distance": "DISTANCE",
  "materialSystem.disclaimer": "DIGITAL SIMULATION ONLY — PHYSICAL VALIDATION, COMPOSITION AND FINAL COLOR RESPONSE ARE PENDING.",
  "materialSystem.voidGreen": "A black-dominant surface that reveals a muted mineral green under directional light.",
  "materialSystem.abyssBlue": "A deep blue undertone emerging from a near-black field as the viewing angle changes.",
  "materialSystem.bloodRed": "A restrained dark-red signal visible only where simulated light crosses the surface.",
  "materialSystem.earthBrown": "A dense earthen undertone designed to remain almost black at normal distance.",
  "materialSystem.midnightPurple": "A nocturnal violet depth that appears through movement and close observation.",
  "details.embroidery": "EMBROIDERY",
  "details.embroideryCopy": "Thread, relief and placement treated as a permanent mark.",
  "details.textile": "TEXTILE",
  "details.textileCopy": "Surface and weight considered before any release reaches the world.",
  "details.seam": "SEAM",
  "details.seamCopy": "Structure appears through controlled lines and deliberate restraint.",
  "details.silhouette": "SILHOUETTE",
  "details.silhouetteCopy": "Volume and proportion define how the signal moves through space.",
  "product.mediaApproved": "APPROVED PRODUCT MEDIA",
  "product.mediaPending": "PRODUCT MEDIA PENDING",
  "product.campaignStudy": "Campaign study",
  "product.pricePending": "Price pending",
  "product.dataPending": "DATA PENDING",
  "product.variantPending": "VARIANT DATA PENDING",
  "product.comingSoon": "COMING SOON",
  "product.available": "AVAILABLE",
  "product.archived": "ARCHIVED",
  "product.view": "View product",
  "product.add": "Add to bag",
  "product.added": "{name} added to the bag",
  "product.conceptStudy": "Concept study",
  "product.physicalValidationPending": "PHYSICAL VALIDATION PENDING",
  "product.requestPrivateAccess": "Request private access",
  "product.color": "COLOR",
  "product.size": "SIZE",
  "product.quantity": "Quantity",
  "product.decrease": "Decrease quantity",
  "product.increase": "Increase quantity",
  "product.description": "DESCRIPTION",
  "product.returns": "Changes and returns",
  "product.weight": "Fabric weight",
  "product.sizeGuide": "Size guide",
  "product.technique": "Construction technique",
  "product.availability": "Availability",
  "product.campaignNotice": "Campaign study. Official product imagery remains pending.",
  "product.materials": "Materials",
  "product.features": "Features",
  "product.fit": "Fit",
  "product.care": "Care",
  "product.shipping": "Shipping",
  "product.gallery": "{name} gallery",
  "product.enlarge": "Enlarge image",
  "product.previousImage": "Previous image",
  "product.nextImage": "Next image",
  "product.thumbnails": "Product thumbnails",
  "product.showView": "Show view {number}",
  "product.enlargedView": "Enlarged view of {name}",
  "product.closeImage": "Close enlarged image",
  "product.infoPending": "Information pending confirmation.",
  "product.shop": "SHOP",
  "product.commerceNote": "The bag is local and does not process payments. Price and availability only appear when confirmed by VHOX.",
  "product.displayCurrencyNote": "Displayed in {currency} using a temporary reference rate. Final checkout currency and amount are confirmed by the authorized store.",
  "related.label": "RELATED / {code}",
  "related.title": "More from SIGNAL.",
  "related.pagination": "Related product pagination",
  "related.previous": "Previous page",
  "related.next": "Next page",
  "lookbook.label": "LOOKBOOK / FIELD STUDIES",
  "lookbook.title": "MOVEMENT, HELD IN FRAME.",
  "lookbook.description": "An editorial study of silhouette, texture and movement. Only approved VHOX imagery enters the frame.",
  "lookbook.pending": "VHOX / APPROVED MEDIA PENDING",
  "lookbook.open": "Open {label}",
  "lookbook.close": "CLOSE / ESC",
  "lookbook.closeLabel": "Close lookbook media",
  "research.label": "GARMENT RESEARCH / ACTIVE INDEX",
  "research.title": "THE WORK BEHIND THE FORM.",
  "research.description": "VHOX develops its own streetwear language through material, placement, construction and the identity carried by each piece.",
  "research.materials": "Materials",
  "research.materialsDetail": "Surface, weight, resistance and tactility.",
  "research.placement": "Placement",
  "research.placementDetail": "Graphics positioned as identity, not decoration.",
  "research.movement": "Movement",
  "research.movementDetail": "Garments understood through bodies in motion.",
  "research.urban": "Urban identity",
  "research.urbanDetail": "Built from the tension, rhythm and marks of the city.",
  "research.craft": "Craft",
  "research.craftDetail": "Print, stitch and finish treated with intention.",
  "process.label": "DESIGN / CONSTRUCTION",
  "process.title": "FROM SIGNAL TO FORM.",
  "process.description": "A VHOX study in original design, selected materials and precise construction. Every piece belongs to one independent language.",
  "process.identity": "IDENTITY",
  "process.identityDetail": "VHOX defines the graphic language, message and placement of every release.",
  "process.form": "FORM",
  "process.formDetail": "Each original concept is resolved through silhouette, proportion and material.",
  "process.make": "MAKE",
  "process.makeDetail": "Construction, finish and availability are confirmed before any piece is released.",
  "process.next": "NEXT DROP / DATE TO BE ANNOUNCED",
  "process.nextDetail": "New work enters the world only when the product, imagery and release details are real.",
  "process.updates": "REQUEST DROP UPDATES",
  "community.label": "08 / COMMUNITY SIGNAL",
  "community.titleOne": "FOLLOW THE",
  "community.titleTwo": "MOVEMENT.",
  "community.instagramDetail": "Campaigns, process and release signals will live in the approved VHOX social channel.",
  "community.instagramOpen": "OPEN INSTAGRAM",
  "community.letter": "DROP LETTER",
  "community.letterDetail": "Release signals, field notes and access to future drops, delivered when the channel is active.",
  "community.join": "JOIN BY EMAIL",
  "testimonials.label": "TESTIMONIALS / RESERVED",
  "testimonials.title": "REAL SIGNAL. NO FICTION.",
  "testimonials.description": "Only authentic voices verified by VHOX belong here. No names, ratings or endorsements are fabricated.",
  "testimonials.pending": "AWAITING APPROVED TESTIMONIAL",
  "testimonials.voice": "VERIFIED VOICE",
  "testimonials.response": "FIELD RESPONSE",
  "testimonials.note": "COMMUNITY NOTE",
  "closing.label": "10 / ACCESS POINT",
  "closing.titleOne": "ENTER THE WORLD",
  "closing.titleTwo": "OF VHOX.",
  "closing.cta": "Enter the collection",
  "world.label": "06 / VHOX WRLD",
  "world.title": "ENTER THE SIGNAL.",
  "world.description": "VHOX WRLD is the space between garment, identity and movement. A world built for those who move before permission is given.",
  "world.cta": "Request private access",
  "journal.label": "JOURNAL / FIELD NOTES",
  "journal.title": "THE WORLD BEHIND THE FORM.",
  "journal.description": "Editorial notes on the symbols, construction and material language of the VHOX house.",
  "journal.origin": "MOVIMIENTO EXCLUSIVO",
  "journal.originCopy": "How the first VHOX signal established the visual language of the movement.",
  "journal.drop": "INSIDE THE STUDIES",
  "journal.dropCopy": "A record of the three chapters and the tension that connects them.",
  "journal.world": "BUILDING VHOX WRLD",
  "journal.worldCopy": "The digital environment where product, culture and identity converge.",
  "journal.read": "Read field note",
  "inner.label": "inner circle",
  "inner.title": "Stay close.",
  "inner.description": "Enter the private list for confirmed release notes and access announcements from VHOX.",
  "inner.emailLabel": "Email address",
  "inner.emailPlaceholder": "YOUR EMAIL",
  "inner.submit": "REQUEST ACCESS",
  "inner.confirmed": "REQUEST RECORDED",
  "inner.note": "No release date, availability or access is promised until officially confirmed.",
  "inner.registrationPending": "Registration pending",
  "inner.registerExternal": "OPEN APPROVED REGISTRATION",
  "inner.localConfirmation": "The interface is ready. Live registration will activate when the approved mailing service is connected.",
  "footer.contact": "CONTACT",
  "footer.talk": "Let’s talk.",
  "footer.support": "SUPPORT",
  "footer.supportDetail": "Questions about releases, sizing, product care, orders and shipping.",
  "footer.movement": "AN EXCLUSIVE MOVEMENT BY VHOX",
  "footer.campaignAlt": "Black-and-white architectural VHOX campaign study with bat marks and a coming soon note",
  "footer.requestSupport": "REQUEST SUPPORT",
  "footer.navigation": "NAVIGATION",
  "footer.shop": "SHOP",
  "footer.explore": "EXPLORE",
  "footer.client": "CLIENT",
  "footer.social": "SOCIAL",
  "social.pending": "APPROVED CHANNELS PENDING",
  "footer.drop001": "CONCEPT STUDIES",
  "footer.beyondForm": "BEYOND FORM",
  "footer.details": "DETAIL STUDIES",
  "footer.world": "VHOX WRLD",
  "footer.journal": "JOURNAL",
  "footer.copyright": "© {year} VHOXWRLD — GARMENTS, IDENTITY AND MOVEMENT.",
  "footer.policies": "Policies",
  "footer.terms": "Terms",
  "footer.back": "BACK TO TOP ↑",
  "cart.meta": "BAG / LOCAL COMMERCE LAYER",
  "cart.title": "Your bag.",
  "cart.count": "{count} pieces. No payment is processed on this website.",
  "cart.countOne": "1 piece. No payment is processed on this website.",
  "cart.emptyLabel": "00 / EMPTY",
  "cart.empty": "The bag is empty.",
  "cart.view": "View collection",
  "cart.mediaPending": "MEDIA PENDING",
  "cart.remove": "REMOVE",
  "cart.summary": "Bag summary",
  "cart.subtotal": "SUBTOTAL",
  "cart.pending": "TO BE CONFIRMED",
  "cart.disclaimer": "Taxes, shipping and availability are confirmed only in the authorized store.",
  "cart.continue": "CONTINUE IN STORE",
  "cart.unavailable": "CHECKOUT UNAVAILABLE",
  "cart.clear": "EMPTY BAG",
  "notFound.label": "VHOX / OUTSIDE THE SYSTEM",
  "notFound.back": "RETURN TO VHOX"
};
const es = {
  ...en,
  "nav.details": "Chromatic Black",
  "nav.world": "Campaña",
  "nav.journal": "Journal",
  "nav.access": "Acceso privado",
  "nav.menuLabel": "Menú",
  "nav.drop001": "Colecciones",
  "nav.overlayCopy": "From a distance, black. Up close, VHOX.",
  "hero.lineOne": "OSCURIDAD",
  "hero.lineTwo": "REVELADA",
  "hero.eyebrowOne": "VHOX / CASA INDEPENDIENTE",
  "hero.support": "CASI NEGRO. REVELADO EN MOVIMIENTO.",
  "hero.collection": "EXPLORAR COLECCIÓN",
  "hero.previous": "Escena anterior de campaña",
  "hero.next": "Siguiente escena de campaña",
  "hero.pause": "Pausar escenas de campaña",
  "hero.play": "Reproducir escenas de campaña",
  "hero.scenes": "Escenas de campaña",
  "hero.showScene": "Mostrar escena de campaña",
  "hero.sceneBat": "BAT / LA SEÑAL ORIGINAL",
  "hero.sceneBatDetail": "LA IDENTIDAD ALZA EL VUELO",
  "hero.sceneRose": "ROSE / BELLEZA CON FILO",
  "hero.sceneRoseDetail": "LA TENSIÓN SE VUELVE FORMA",
  "hero.sceneVoid": "VOID / EL ESPACIO SE VUELVE PRESENCIA",
  "hero.sceneVoidDetail": "LA AUSENCIA DEJA UNA MARCA",
  "house.label": "CÓDIGOS DE LA CASA / 01",
  "house.title": "UN LENGUAJE PRIVADO DE MATERIAL Y FORMA.",
  "house.intro": "Tres disciplinas definen la casa VHOX antes de permitir que una pieza se convierta en producto.",
  "house.hiddenTitle": "MATERIAL OCULTO",
  "house.hiddenCopy": "VHOX estudia superficies casi negras que revelan tonos controlados mediante luz, ángulo, cercanía y movimiento. Cada resultado físico deberá validarse mediante muestras reales.",
  "house.exactTitle": "FORMA EXACTA",
  "house.exactCopy": "El volumen, la caída, la proporción y la colocación de cada detalle deben sentirse intencionales. Nada entra en la silueta sin propósito.",
  "house.privateTitle": "DISCIPLINA PRIVADA",
  "house.privateCopy": "VHOX no busca producir ruido ni seguir ciclos de tendencias. La casa construye una identidad reconocible y una comunidad selectiva mediante contención.",
  "manifesto.lineOne": "LA OSCURIDAD NO ES UNA AUSENCIA.",
  "manifesto.lineTwo": "ES UNA SUPERFICIE ESPERANDO RESPONDER.",
  "drop.label": "ESTUDIOS EDITORIALES / SIN CONFIRMAR",
  "drop.title": "TRES ESTUDIOS. UN SOLO LENGUAJE MATERIAL.",
  "drop.description": "SIGNAL CORE TEE, NIGHT BLOOM TEE y CRYSTAL SIGNAL TEE son las piezas planeadas de DROP 001: SIGNAL. La campaña explora la dirección; las fotos de producto, especificaciones, precio y lanzamiento siguen pendientes.",
  "drop.batCopy": "La señal original: afilada, nocturna e imposible de confundir.",
  "drop.roseCopy": "Belleza bajo tensión. Una forma más suave con un filo sin concesiones.",
  "drop.voidCopy": "Presencia construida desde la ausencia, la contención y el espacio negativo.",
  "drop.explore": "Explorar capítulo",
  "collection.label": "FORMAS SELECCIONADAS / VHOX",
  "details.label": "ESTUDIOS DE DETALLE / VHOX",
  "details.title": "LA CONSTRUCCIÓN HABLA EN SILENCIO.",
  "details.description": "Un estudio macro de los elementos que dan forma a una pieza VHOX. Las especificaciones finales permanecen pendientes hasta ser verificadas.",
  "materialSystem.label": "SISTEMA DE MATERIALES VHOX / ESTUDIO DIGITAL",
  "materialSystem.title": "OSCURIDAD CON UNA RESPUESTA OCULTA.",
  "materialSystem.description": "Cinco estudios de color casi negro reaccionan a luz, ángulo y distancia simulados sin afirmar una tecnología textil terminada.",
  "materialSystem.digitalStudy": "ESTUDIO DIGITAL DE MATERIAL",
  "materialSystem.activeLabel": "Selecciona un estudio de material VHOX",
  "materialSystem.controls": "Controles de simulación del material",
  "materialSystem.illumination": "LUZ",
  "materialSystem.angle": "ÁNGULO",
  "materialSystem.distance": "DISTANCIA",
  "materialSystem.disclaimer": "SIMULACIÓN DIGITAL — LA VALIDACIÓN FÍSICA, COMPOSICIÓN Y RESPUESTA FINAL DEL COLOR ESTÁN PENDIENTES.",
  "materialSystem.voidGreen": "Una superficie dominada por negro que revela un verde mineral discreto bajo luz direccional.",
  "materialSystem.abyssBlue": "Un subtono azul profundo emerge del campo casi negro al cambiar el ángulo de observación.",
  "materialSystem.bloodRed": "Una señal rojo oscuro contenida, visible solo donde la luz simulada cruza la superficie.",
  "materialSystem.earthBrown": "Un subtono terroso denso diseñado para permanecer casi negro a distancia normal.",
  "materialSystem.midnightPurple": "Una profundidad violeta nocturna que aparece mediante movimiento y observación cercana.",
  "details.embroidery": "BORDADO",
  "details.embroideryCopy": "Hilo, relieve y ubicación tratados como una marca permanente.",
  "details.textile": "TEXTIL",
  "details.textileCopy": "Superficie y peso considerados antes de que cualquier lanzamiento llegue al mundo.",
  "details.seam": "COSTURA",
  "details.seamCopy": "La estructura aparece mediante líneas controladas y contención deliberada.",
  "details.silhouette": "SILUETA",
  "details.silhouetteCopy": "El volumen y la proporción definen cómo se mueve la señal en el espacio.",
  "world.label": "06 / VHOX WRLD",
  "world.title": "ENTRA EN LA SEÑAL.",
  "world.description": "VHOX WRLD es el espacio entre prenda, identidad y movimiento. Un mundo construido para quienes se mueven antes de recibir permiso.",
  "world.cta": "Solicitar acceso privado",
  "journal.label": "JOURNAL / NOTAS DE CAMPO",
  "journal.title": "EL MUNDO DETRÁS DE LA FORMA.",
  "journal.description": "Notas editoriales sobre los símbolos, la construcción y el lenguaje material de la casa VHOX.",
  "journal.origin": "MOVIMIENTO EXCLUSIVO",
  "journal.originCopy": "Cómo la primera señal VHOX estableció el lenguaje visual del movimiento.",
  "journal.drop": "DENTRO DE LOS ESTUDIOS",
  "journal.dropCopy": "Un registro de los tres capítulos y la tensión que los conecta.",
  "journal.world": "CONSTRUYENDO VHOX WRLD",
  "journal.worldCopy": "El entorno digital donde convergen producto, cultura e identidad.",
  "journal.read": "Leer nota de campo",
  "inner.label": "círculo interno",
  "inner.title": "Sigue cerca.",
  "inner.description": "Entra en la lista privada para recibir notas confirmadas de lanzamiento y anuncios de acceso de VHOX.",
  "inner.emailLabel": "Correo electrónico",
  "inner.emailPlaceholder": "TU CORREO",
  "inner.submit": "SOLICITAR ACCESO",
  "inner.confirmed": "SOLICITUD REGISTRADA",
  "inner.note": "No se promete fecha, disponibilidad ni acceso hasta su confirmación oficial.",
  "inner.registrationPending": "Registro pendiente",
  "inner.registerExternal": "ABRIR REGISTRO APROBADO",
  "inner.localConfirmation": "La interfaz está lista. El registro real se activará al conectar el servicio de correo aprobado.",
  "footer.shop": "TIENDA",
  "footer.explore": "EXPLORAR",
  "footer.client": "CLIENTE",
  "footer.social": "SOCIAL",
  "social.pending": "CANALES APROBADOS PENDIENTES",
  "footer.drop001": "ESTUDIOS CONCEPTUALES",
  "footer.beyondForm": "MÁS ALLÁ DE LA FORMA",
  "footer.details": "ESTUDIOS DE DETALLE",
  "footer.world": "VHOX WRLD",
  "footer.journal": "JOURNAL",
  "meta.title": "VHOX — Chromatic Black | Casa de Streetwear Independiente",
  "meta.description": "VHOX desarrolla streetwear premium casi negro mediante peso, proporción y contención. From a distance, black. Up close, VHOX.",
  "meta.cartDescription": "Bolsa local de VHOX para piezas verificadas comercialmente. Ningún pago se procesa en esta web.",
  "meta.notFoundDescription": "No se encontró la ruta solicitada dentro de VHOX.",
  "language.label": "Idioma",
  "currency.label": "Moneda",
  "nav.home": "Inicio",
  "nav.shop": "Drop",
  "nav.research": "Investigación",
  "nav.testimonials": "Testimonios",
  "nav.contact": "Contacto",
  "nav.primary": "Navegación principal",
  "nav.mobile": "Navegación móvil",
  "nav.open": "Abrir menú de navegación",
  "nav.close": "Cerrar menú de navegación",
  "nav.homeLabel": "Inicio de VHOX",
  "bag.label": "Bolsa de compra, {count} productos",
  "bag.labelOne": "Bolsa de compra, 1 producto",
  "brand.exclusiveMovement": "MOVIMIENTO EXCLUSIVO",
  "hero.title": "Oscuridad revelada.",
  "hero.manifesto": "LEER MANIFIESTO",
  "hero.scroll": "DESPLÁZATE PARA INICIAR",
  "manifesto.intro": "VHOX crea un lenguaje visual independiente mediante forma, material e identidad sin concesiones.",
  "manifesto.meta": "MATERIAL / LUZ / MOVIMIENTO",
  "manifesto.closing": "Casi negro en reposo.\nUna respuesta oculta en movimiento.",
  "fiber.label": "02 / ESTUDIO DE FIBRAS",
  "fiber.note": "IDENTIDAD EN MOVIMIENTO. CINCO FORMAS, UNA SEÑAL VHOX.",
  "fiber.timeline": "Etapas del estudio de fibras",
  "fiber.bat.detail": "LA SEÑAL ORIGINAL ALZA EL VUELO",
  "fiber.shirt.name": "FORMA T-SHIRT",
  "fiber.shirt.detail": "UNA SILUETA STREETWEAR OVERSIZED",
  "fiber.cap.name": "FORMA GORRA",
  "fiber.cap.detail": "ESTRUCTURA, CORONA Y DIRECCIÓN",
  "fiber.hoodie.name": "FORMA HOODIE",
  "fiber.hoodie.detail": "PESO, REFUGIO Y MOVIMIENTO",
  "fiber.wordmark.detail": "EL MOVIMIENTO CONDENSADO EN UNA MARCA",
  "categories.label": "ÍNDICE DE PRENDAS / VHOX",
  "categories.title": "EL MOVIMIENTO TOMA FORMA.",
  "categories.description": "Cada categoría amplía el universo VHOX con diseño original, materiales seleccionados y construcción precisa.",
  "categories.shirt.state": "PIEZAS GRÁFICAS ORIGINALES",
  "categories.cap.name": "GORRAS",
  "categories.cap.state": "HEADWEAR / MEDIOS FUTUROS",
  "categories.shoe.name": "CALZADO",
  "categories.shoe.state": "DESARROLLO FUTURO",
  "categories.future.name": "PRÓXIMOS DROPS",
  "categories.future.state": "NUEVAS FORMAS / SIN FECHA",
  "collection.title": "FORMAS BAJO ESTUDIO.",
  "collection.description": "Estos conceptos permanecen fuera del comercio hasta que VHOX apruebe muestras físicas, medios, especificaciones, precio y disponibilidad. Sus nombres de trabajo pueden cambiar.",
  "product.mediaApproved": "MEDIOS DE PRODUCTO APROBADOS",
  "product.mediaPending": "MEDIOS DE PRODUCTO PENDIENTES",
  "product.campaignStudy": "Estudio de campaña",
  "product.pricePending": "Precio pendiente",
  "product.dataPending": "DATOS PENDIENTES",
  "product.variantPending": "DATOS DE VARIANTE PENDIENTES",
  "product.comingSoon": "PRÓXIMAMENTE",
  "product.available": "DISPONIBLE",
  "product.archived": "ARCHIVADO",
  "product.view": "Ver producto",
  "product.add": "Agregar a la bolsa",
  "product.added": "{name} agregado a la bolsa",
  "product.conceptStudy": "Estudio conceptual",
  "product.physicalValidationPending": "VALIDACIÓN FÍSICA PENDIENTE",
  "product.requestPrivateAccess": "Solicitar acceso privado",
  "product.size": "TALLA",
  "product.quantity": "Cantidad",
  "product.decrease": "Reducir cantidad",
  "product.increase": "Aumentar cantidad",
  "product.description": "DESCRIPCIÓN",
  "product.returns": "Cambios y devoluciones",
  "product.weight": "Gramaje",
  "product.sizeGuide": "Guía de tallas",
  "product.technique": "Técnica de construcción",
  "product.availability": "Disponibilidad",
  "product.campaignNotice": "Estudio de campaña. Las fotos oficiales de producto siguen pendientes.",
  "product.materials": "Materiales",
  "product.features": "Características",
  "product.care": "Cuidados",
  "product.shipping": "Envío",
  "product.gallery": "Galería de {name}",
  "product.enlarge": "Ampliar imagen",
  "product.previousImage": "Imagen anterior",
  "product.nextImage": "Imagen siguiente",
  "product.thumbnails": "Miniaturas del producto",
  "product.showView": "Mostrar vista {number}",
  "product.enlargedView": "Vista ampliada de {name}",
  "product.closeImage": "Cerrar imagen ampliada",
  "product.infoPending": "Información pendiente de confirmación.",
  "product.shop": "TIENDA",
  "product.commerceNote": "La bolsa es local y no procesa pagos. El precio y la disponibilidad aparecen únicamente cuando VHOX los confirma.",
  "product.displayCurrencyNote": "Mostrado en {currency} con un tipo de cambio temporal de referencia. La moneda y el importe finales se confirman en la tienda autorizada.",
  "related.title": "Más de SIGNAL.",
  "related.pagination": "Paginación de productos relacionados",
  "related.previous": "Página anterior",
  "related.next": "Página siguiente",
  "lookbook.description": "Un estudio editorial de silueta, textura y movimiento. Solo imágenes aprobadas por VHOX entran en escena.",
  "lookbook.pending": "VHOX / MEDIOS APROBADOS PENDIENTES",
  "lookbook.open": "Abrir {label}",
  "lookbook.close": "CERRAR / ESC",
  "lookbook.closeLabel": "Cerrar contenido del lookbook",
  "research.label": "INVESTIGACIÓN DE PRENDAS / ÍNDICE ACTIVO",
  "research.title": "EL TRABAJO DETRÁS DE LA FORMA.",
  "research.description": "VHOX desarrolla su propio lenguaje streetwear mediante material, colocación, construcción y la identidad de cada pieza.",
  "research.materials": "Materiales",
  "research.materialsDetail": "Superficie, peso, resistencia y tactilidad.",
  "research.placement": "Colocación",
  "research.placementDetail": "Gráficos colocados como identidad, no como decoración.",
  "research.movement": "Movimiento",
  "research.movementDetail": "Prendas comprendidas a través de cuerpos en movimiento.",
  "research.urban": "Identidad urbana",
  "research.urbanDetail": "Construida con la tensión, el ritmo y las marcas de la ciudad.",
  "research.craft": "Oficio",
  "research.craftDetail": "Impresión, costura y acabado tratados con intención.",
  "process.label": "DISEÑO / CONSTRUCCIÓN",
  "process.title": "DE LA SEÑAL A LA FORMA.",
  "process.description": "Un estudio VHOX de diseño original, materiales seleccionados y construcción precisa. Cada pieza pertenece a un lenguaje independiente.",
  "process.identity": "IDENTIDAD",
  "process.identityDetail": "VHOX define el lenguaje gráfico, el mensaje y la colocación de cada lanzamiento.",
  "process.form": "FORMA",
  "process.formDetail": "Cada concepto original se resuelve mediante silueta, proporción y material.",
  "process.make": "CREAR",
  "process.makeDetail": "La construcción, el acabado y la disponibilidad se confirman antes de lanzar cada pieza.",
  "process.next": "PRÓXIMO DROP / FECHA POR ANUNCIAR",
  "process.nextDetail": "El nuevo trabajo entra al mundo solo cuando el producto, las imágenes y los detalles del lanzamiento son reales.",
  "process.updates": "SOLICITAR ACTUALIZACIONES",
  "community.titleOne": "SIGUE EL",
  "community.instagramDetail": "Campañas, proceso y señales de lanzamientos vivirán en el canal social aprobado de VHOX.",
  "community.instagramOpen": "ABRIR INSTAGRAM",
  "community.letter": "CARTA DE DROPS",
  "community.letterDetail": "Señales de lanzamiento, notas de campo y acceso a próximos drops cuando el canal esté activo.",
  "community.join": "UNIRME POR EMAIL",
  "testimonials.label": "TESTIMONIOS / RESERVADO",
  "testimonials.title": "SEÑAL REAL. SIN FICCIÓN.",
  "testimonials.description": "Aquí solo tienen lugar voces auténticas verificadas por VHOX. No se inventan nombres, puntuaciones ni recomendaciones.",
  "testimonials.pending": "EN ESPERA DE TESTIMONIO APROBADO",
  "testimonials.voice": "VOZ VERIFICADA",
  "testimonials.response": "RESPUESTA DE CAMPO",
  "testimonials.note": "NOTA DE COMUNIDAD",
  "closing.label": "10 / PUNTO DE ACCESO",
  "closing.titleOne": "ENTRA AL MUNDO",
  "closing.titleTwo": "DE VHOX.",
  "closing.cta": "Entrar a la colección",
  "footer.contact": "CONTACTO",
  "footer.talk": "Hablemos.",
  "footer.support": "SOPORTE",
  "footer.supportDetail": "Consultas sobre lanzamientos, tallas, cuidados, pedidos y envíos.",
  "footer.movement": "UN MOVIMIENTO EXCLUSIVO DE VHOX",
  "footer.campaignAlt": "Estudio arquitectónico de campaña VHOX en blanco y negro con murciélagos y la nota próximamente",
  "footer.requestSupport": "SOLICITAR SOPORTE",
  "footer.navigation": "NAVEGACIÓN",
  "footer.copyright": "© {year} VHOXWRLD — PRENDAS, IDENTIDAD Y MOVIMIENTO.",
  "footer.policies": "Políticas",
  "footer.terms": "Términos",
  "footer.back": "VOLVER ARRIBA ↑",
  "cart.meta": "BOLSA / CAPA DE COMERCIO LOCAL",
  "cart.title": "Tu bolsa.",
  "cart.count": "{count} piezas. Ningún pago se procesa en esta web.",
  "cart.countOne": "1 pieza. Ningún pago se procesa en esta web.",
  "cart.empty": "La bolsa está vacía.",
  "cart.view": "Ver colección",
  "cart.mediaPending": "MEDIOS PENDIENTES",
  "cart.remove": "ELIMINAR",
  "cart.summary": "Resumen de la bolsa",
  "cart.subtotal": "SUBTOTAL",
  "cart.pending": "POR CONFIRMAR",
  "cart.disclaimer": "Impuestos, envío y disponibilidad se confirman únicamente en la tienda autorizada.",
  "cart.continue": "CONTINUAR EN TIENDA",
  "cart.unavailable": "CHECKOUT NO DISPONIBLE",
  "cart.clear": "VACIAR BOLSA",
  "notFound.label": "VHOX / FUERA DEL SISTEMA",
  "notFound.back": "REGRESAR A VHOX"
};
const pt = {
  ...en,
  "nav.details": "Chromatic Black",
  "nav.world": "Campanha",
  "nav.journal": "Journal",
  "nav.access": "Acesso privado",
  "nav.menuLabel": "Menu",
  "nav.drop001": "Coleções",
  "nav.overlayCopy": "From a distance, black. Up close, VHOX.",
  "hero.lineOne": "ESCURIDÃO",
  "hero.lineTwo": "REVELADA",
  "hero.eyebrowOne": "VHOX / CASA INDEPENDENTE",
  "hero.support": "QUASE PRETO. REVELADO EM MOVIMENTO.",
  "hero.collection": "EXPLORAR COLEÇÃO",
  "hero.previous": "Cena anterior da campanha",
  "hero.next": "Próxima cena da campanha",
  "hero.pause": "Pausar cenas da campanha",
  "hero.play": "Reproduzir cenas da campanha",
  "hero.scenes": "Cenas da campanha",
  "hero.showScene": "Mostrar cena da campanha",
  "hero.sceneBat": "BAT / O SINAL ORIGINAL",
  "hero.sceneBatDetail": "A IDENTIDADE LEVANTA VOO",
  "hero.sceneRose": "ROSE / BELEZA COM CORTE",
  "hero.sceneRoseDetail": "A TENSÃO SE TORNA FORMA",
  "hero.sceneVoid": "VOID / O ESPAÇO SE TORNA PRESENÇA",
  "hero.sceneVoidDetail": "A AUSÊNCIA DEIXA UMA MARCA",
  "house.label": "CÓDIGOS DA CASA / 01",
  "house.title": "UMA LINGUAGEM PRIVADA DE MATERIAL E FORMA.",
  "house.intro": "Três disciplinas definem a casa VHOX antes que qualquer peça possa se tornar um produto.",
  "house.hiddenTitle": "MATERIAL OCULTO",
  "house.hiddenCopy": "A VHOX estuda superfícies quase pretas que revelam tons controlados através de luz, ângulo, proximidade e movimento. Cada resultado físico depende de amostras reais.",
  "house.exactTitle": "FORMA EXATA",
  "house.exactCopy": "Volume, caimento, proporção e posição de cada detalhe devem ser intencionais. Nada entra na silhueta sem propósito.",
  "house.privateTitle": "DISCIPLINA PRIVADA",
  "house.privateCopy": "A VHOX não busca ruído nem segue ciclos de tendências. A casa constrói uma identidade reconhecível e uma comunidade seletiva com contenção.",
  "manifesto.lineOne": "A ESCURIDÃO NÃO É UMA AUSÊNCIA.",
  "manifesto.lineTwo": "É UMA SUPERFÍCIE ESPERANDO PARA RESPONDER.",
  "drop.label": "ESTUDOS EDITORIAIS / NÃO CONFIRMADOS",
  "drop.title": "TRÊS ESTUDOS. UMA LINGUAGEM MATERIAL.",
  "drop.description": "SIGNAL CORE TEE, NIGHT BLOOM TEE e CRYSTAL SIGNAL TEE são as peças planejadas do DROP 001: SIGNAL. A campanha explora a direção; fotos de produto, especificações, preço e lançamento seguem pendentes.",
  "drop.batCopy": "O sinal original: afiado, noturno e impossível de confundir.",
  "drop.roseCopy": "Beleza sob tensão. Uma forma mais suave com um corte sem concessões.",
  "drop.voidCopy": "Presença construída a partir da ausência, da contenção e do espaço negativo.",
  "drop.explore": "Explorar capítulo",
  "collection.label": "FORMAS SELECIONADAS / VHOX",
  "details.label": "ESTUDOS DE DETALHE / VHOX",
  "details.title": "A CONSTRUÇÃO FALA EM SILÊNCIO.",
  "details.description": "Um estudo macro dos elementos que dão forma a uma peça VHOX. As especificações finais permanecem pendentes até a verificação.",
  "materialSystem.label": "SISTEMA DE MATERIAIS VHOX / ESTUDO DIGITAL",
  "materialSystem.title": "ESCURIDÃO COM UMA RESPOSTA OCULTA.",
  "materialSystem.description": "Cinco estudos de cor quase preta reagem a luz, ângulo e distância simulados sem afirmar uma tecnologia têxtil final.",
  "materialSystem.digitalStudy": "ESTUDO DIGITAL DE MATERIAL",
  "materialSystem.activeLabel": "Selecione um estudo de material VHOX",
  "materialSystem.controls": "Controles da simulação de material",
  "materialSystem.illumination": "LUZ",
  "materialSystem.angle": "ÂNGULO",
  "materialSystem.distance": "DISTÂNCIA",
  "materialSystem.disclaimer": "SIMULAÇÃO DIGITAL — VALIDAÇÃO FÍSICA, COMPOSIÇÃO E RESPOSTA FINAL DE COR ESTÃO PENDENTES.",
  "materialSystem.voidGreen": "Uma superfície dominada pelo preto que revela um verde mineral discreto sob luz direcional.",
  "materialSystem.abyssBlue": "Um subtom azul profundo emerge do campo quase preto quando o ângulo de observação muda.",
  "materialSystem.bloodRed": "Um sinal vermelho escuro contido, visível apenas onde a luz simulada cruza a superfície.",
  "materialSystem.earthBrown": "Um subtom terroso denso criado para permanecer quase preto à distância normal.",
  "materialSystem.midnightPurple": "Uma profundidade violeta noturna que aparece com movimento e observação próxima.",
  "details.embroidery": "BORDADO",
  "details.embroideryCopy": "Linha, relevo e posição tratados como uma marca permanente.",
  "details.textile": "TÊXTIL",
  "details.textileCopy": "Superfície e peso considerados antes de qualquer lançamento chegar ao mundo.",
  "details.seam": "COSTURA",
  "details.seamCopy": "A estrutura aparece por meio de linhas controladas e contenção deliberada.",
  "details.silhouette": "SILHUETA",
  "details.silhouetteCopy": "Volume e proporção definem como o sinal se move pelo espaço.",
  "world.label": "06 / VHOX WRLD",
  "world.title": "ENTRE NO SINAL.",
  "world.description": "VHOX WRLD é o espaço entre peça, identidade e movimento. Um mundo construído para quem se move antes de receber permissão.",
  "world.cta": "Solicitar acesso privado",
  "journal.label": "JOURNAL / NOTAS DE CAMPO",
  "journal.title": "O MUNDO POR TRÁS DA FORMA.",
  "journal.description": "Notas editoriais sobre os símbolos, a construção e a linguagem material da casa VHOX.",
  "journal.origin": "MOVIMIENTO EXCLUSIVO",
  "journal.originCopy": "Como o primeiro sinal VHOX estabeleceu a linguagem visual do movimento.",
  "journal.drop": "DENTRO DOS ESTUDOS",
  "journal.dropCopy": "Um registro dos três capítulos e da tensão que os conecta.",
  "journal.world": "CONSTRUINDO VHOX WRLD",
  "journal.worldCopy": "O ambiente digital onde produto, cultura e identidade convergem.",
  "journal.read": "Ler nota de campo",
  "inner.label": "círculo interno",
  "inner.title": "Fique por perto.",
  "inner.description": "Entre na lista privada para receber notas confirmadas de lançamento e anúncios de acesso da VHOX.",
  "inner.emailLabel": "Endereço de e-mail",
  "inner.emailPlaceholder": "SEU E-MAIL",
  "inner.submit": "SOLICITAR ACESSO",
  "inner.confirmed": "SOLICITAÇÃO REGISTRADA",
  "inner.note": "Nenhuma data, disponibilidade ou acesso é prometido antes da confirmação oficial.",
  "inner.registrationPending": "Registro pendente",
  "inner.registerExternal": "ABRIR REGISTRO APROVADO",
  "inner.localConfirmation": "A interface está pronta. O cadastro real será ativado quando o serviço de e-mail aprovado for conectado.",
  "footer.shop": "LOJA",
  "footer.explore": "EXPLORAR",
  "footer.client": "CLIENTE",
  "footer.social": "SOCIAL",
  "social.pending": "CANAIS APROVADOS PENDENTES",
  "footer.drop001": "ESTUDOS CONCEITUAIS",
  "footer.beyondForm": "ALÉM DA FORMA",
  "footer.details": "ESTUDOS DE DETALHE",
  "footer.world": "VHOX WRLD",
  "footer.journal": "JOURNAL",
  "meta.title": "VHOX — Chromatic Black | Casa de Streetwear Independente",
  "meta.description": "A VHOX desenvolve streetwear premium quase preto por meio de peso, proporção e contenção. From a distance, black. Up close, VHOX.",
  "meta.cartDescription": "Sacola local VHOX para peças comercialmente verificadas. Nenhum pagamento é processado neste site.",
  "meta.notFoundDescription": "A rota solicitada não foi encontrada no universo VHOX.",
  "language.label": "Idioma",
  "currency.label": "Moeda",
  "nav.home": "Início",
  "nav.shop": "Drop",
  "nav.research": "Pesquisa",
  "nav.testimonials": "Depoimentos",
  "nav.contact": "Contato",
  "nav.primary": "Navegação principal",
  "nav.mobile": "Navegação móvel",
  "nav.open": "Abrir menu de navegação",
  "nav.close": "Fechar menu de navegação",
  "nav.homeLabel": "Início da VHOX",
  "bag.label": "Sacola, {count} itens",
  "bag.labelOne": "Sacola, 1 item",
  "brand.exclusiveMovement": "MOVIMENTO EXCLUSIVO",
  "hero.title": "Escuridão revelada.",
  "hero.manifesto": "LER MANIFESTO",
  "hero.scroll": "ROLE PARA INICIAR",
  "manifesto.intro": "A VHOX cria uma linguagem visual independente por meio de forma, material e identidade sem concessões.",
  "manifesto.meta": "MATERIAL / LUZ / MOVIMENTO",
  "manifesto.closing": "Quase preto em repouso.\nUma resposta oculta em movimento.",
  "fiber.label": "02 / ESTUDO DE FIBRAS",
  "fiber.note": "IDENTIDADE EM MOVIMENTO. CINCO FORMAS, UM SINAL VHOX.",
  "fiber.timeline": "Etapas do estudo de fibras",
  "fiber.bat.detail": "O SINAL ORIGINAL LEVANTA VOO",
  "fiber.shirt.name": "FORMA T-SHIRT",
  "fiber.shirt.detail": "UMA SILHUETA STREETWEAR OVERSIZED",
  "fiber.cap.name": "FORMA BONÉ",
  "fiber.cap.detail": "ESTRUTURA, COPA E DIREÇÃO",
  "fiber.hoodie.name": "FORMA MOLETOM",
  "fiber.hoodie.detail": "PESO, ABRIGO E MOVIMENTO",
  "fiber.wordmark.detail": "MOVIMENTO CONDENSADO EM UMA MARCA",
  "categories.label": "ÍNDICE DE PEÇAS / VHOX",
  "categories.title": "O MOVIMENTO TOMA FORMA.",
  "categories.description": "Cada categoria amplia o universo VHOX com design original, materiais selecionados e construção precisa.",
  "categories.shirt.state": "PEÇAS GRÁFICAS ORIGINAIS",
  "categories.cap.name": "BONÉS",
  "categories.cap.state": "HEADWEAR / MÍDIA FUTURA",
  "categories.shoe.name": "CALÇADOS",
  "categories.shoe.state": "DESENVOLVIMENTO FUTURO",
  "categories.future.name": "PRÓXIMOS DROPS",
  "categories.future.state": "NOVAS FORMAS / SEM DATA",
  "collection.title": "FORMAS EM ESTUDO.",
  "collection.description": "Estes conceitos permanecem fora do comércio até a VHOX aprovar amostras físicas, mídia, especificações, preço e disponibilidade. Seus nomes de trabalho podem mudar.",
  "product.mediaApproved": "MÍDIA DE PRODUTO APROVADA",
  "product.mediaPending": "MÍDIA DE PRODUTO PENDENTE",
  "product.campaignStudy": "Estudo de campanha",
  "product.pricePending": "Preço pendente",
  "product.dataPending": "DADOS PENDENTES",
  "product.variantPending": "DADOS DE VARIANTE PENDENTES",
  "product.comingSoon": "EM BREVE",
  "product.available": "DISPONÍVEL",
  "product.archived": "ARQUIVADO",
  "product.view": "Ver produto",
  "product.add": "Adicionar à sacola",
  "product.added": "{name} adicionado à sacola",
  "product.conceptStudy": "Estudo conceitual",
  "product.physicalValidationPending": "VALIDAÇÃO FÍSICA PENDENTE",
  "product.requestPrivateAccess": "Solicitar acesso privado",
  "product.size": "TAMANHO",
  "product.quantity": "Quantidade",
  "product.decrease": "Diminuir quantidade",
  "product.increase": "Aumentar quantidade",
  "product.description": "DESCRIÇÃO",
  "product.returns": "Trocas e devoluções",
  "product.weight": "Gramatura",
  "product.sizeGuide": "Guia de tamanhos",
  "product.technique": "Técnica de construção",
  "product.availability": "Disponibilidade",
  "product.campaignNotice": "Estudo de campanha. As fotos oficiais de produto seguem pendentes.",
  "product.materials": "Materiais",
  "product.features": "Características",
  "product.care": "Cuidados",
  "product.shipping": "Envio",
  "product.gallery": "Galeria de {name}",
  "product.enlarge": "Ampliar imagem",
  "product.previousImage": "Imagem anterior",
  "product.nextImage": "Próxima imagem",
  "product.thumbnails": "Miniaturas do produto",
  "product.showView": "Mostrar vista {number}",
  "product.enlargedView": "Vista ampliada de {name}",
  "product.closeImage": "Fechar imagem ampliada",
  "product.infoPending": "Informação aguardando confirmação.",
  "product.shop": "LOJA",
  "product.commerceNote": "A sacola é local e não processa pagamentos. Preço e disponibilidade só aparecem quando confirmados pela VHOX.",
  "product.displayCurrencyNote": "Exibido em {currency} usando uma taxa temporária de referência. A moeda e o valor finais são confirmados na loja autorizada.",
  "related.title": "Mais de SIGNAL.",
  "related.pagination": "Paginação de produtos relacionados",
  "related.previous": "Página anterior",
  "related.next": "Próxima página",
  "lookbook.description": "Um estudo editorial de silhueta, textura e movimento. Apenas imagens aprovadas pela VHOX entram em cena.",
  "lookbook.pending": "VHOX / MÍDIA APROVADA PENDENTE",
  "lookbook.open": "Abrir {label}",
  "lookbook.close": "FECHAR / ESC",
  "lookbook.closeLabel": "Fechar mídia do lookbook",
  "research.label": "PESQUISA DE PEÇAS / ÍNDICE ATIVO",
  "research.title": "O TRABALHO POR TRÁS DA FORMA.",
  "research.description": "VHOX desenvolve sua própria linguagem streetwear por meio de material, posicionamento, construção e identidade.",
  "research.materials": "Materiais",
  "research.materialsDetail": "Superfície, peso, resistência e tato.",
  "research.placement": "Posicionamento",
  "research.placementDetail": "Gráficos posicionados como identidade, não decoração.",
  "research.movement": "Movimento",
  "research.movementDetail": "Peças compreendidas através de corpos em movimento.",
  "research.urban": "Identidade urbana",
  "research.urbanDetail": "Construída a partir da tensão, ritmo e marcas da cidade.",
  "research.craft": "Ofício",
  "research.craftDetail": "Impressão, costura e acabamento tratados com intenção.",
  "process.label": "DESIGN / CONSTRUÇÃO",
  "process.title": "DO SINAL À FORMA.",
  "process.description": "Um estudo VHOX de design original, materiais selecionados e construção precisa. Cada peça pertence a uma linguagem independente.",
  "process.identityDetail": "VHOX define a linguagem gráfica, a mensagem e o posicionamento de cada lançamento.",
  "process.form": "FORMA",
  "process.formDetail": "Cada conceito original é resolvido por meio de silhueta, proporção e material.",
  "process.make": "FAZER",
  "process.makeDetail": "Construção, acabamento e disponibilidade são confirmados antes do lançamento de cada peça.",
  "process.next": "PRÓXIMO DROP / DATA A ANUNCIAR",
  "process.nextDetail": "O novo trabalho entra no mundo apenas quando produto, imagens e detalhes do lançamento são reais.",
  "process.updates": "SOLICITAR ATUALIZAÇÕES",
  "community.titleOne": "SIGA O",
  "community.instagramDetail": "Campanhas, processo e sinais de lançamento estarão no canal social aprovado da VHOX.",
  "community.instagramOpen": "ABRIR INSTAGRAM",
  "community.letter": "CARTA DE DROPS",
  "community.letterDetail": "Sinais de lançamento, notas de campo e acesso a futuros drops quando o canal estiver ativo.",
  "community.join": "ENTRAR POR E-MAIL",
  "testimonials.label": "DEPOIMENTOS / RESERVADO",
  "testimonials.title": "SINAL REAL. SEM FICÇÃO.",
  "testimonials.description": "Somente vozes autênticas verificadas pela VHOX pertencem a este espaço. Nenhum nome, nota ou endosso é inventado.",
  "testimonials.pending": "AGUARDANDO DEPOIMENTO APROVADO",
  "testimonials.voice": "VOZ VERIFICADA",
  "testimonials.response": "RESPOSTA DE CAMPO",
  "testimonials.note": "NOTA DA COMUNIDADE",
  "closing.label": "10 / PONTO DE ACESSO",
  "closing.titleOne": "ENTRE NO MUNDO",
  "closing.titleTwo": "DA VHOX.",
  "closing.cta": "Entrar na coleção",
  "footer.contact": "CONTATO",
  "footer.talk": "Vamos conversar.",
  "footer.support": "SUPORTE",
  "footer.supportDetail": "Dúvidas sobre lançamentos, tamanhos, cuidados, pedidos e envio.",
  "footer.movement": "UM MOVIMENTO EXCLUSIVO DA VHOX",
  "footer.campaignAlt": "Estudo arquitetônico de campanha VHOX em preto e branco com marcas de morcego e a nota em breve",
  "footer.requestSupport": "SOLICITAR SUPORTE",
  "footer.navigation": "NAVEGAÇÃO",
  "footer.copyright": "© {year} VHOXWRLD — PEÇAS, IDENTIDADE E MOVIMENTO.",
  "footer.policies": "Políticas",
  "footer.terms": "Termos",
  "footer.back": "VOLTAR AO TOPO ↑",
  "cart.meta": "SACOLA / CAMADA LOCAL DE COMÉRCIO",
  "cart.title": "Sua sacola.",
  "cart.count": "{count} peças. Nenhum pagamento é processado neste site.",
  "cart.countOne": "1 peça. Nenhum pagamento é processado neste site.",
  "cart.empty": "A sacola está vazia.",
  "cart.view": "Ver coleção",
  "cart.mediaPending": "MÍDIA PENDENTE",
  "cart.remove": "REMOVER",
  "cart.summary": "Resumo da sacola",
  "cart.subtotal": "SUBTOTAL",
  "cart.pending": "A CONFIRMAR",
  "cart.disclaimer": "Impostos, envio e disponibilidade são confirmados apenas na loja autorizada.",
  "cart.continue": "CONTINUAR NA LOJA",
  "cart.unavailable": "CHECKOUT INDISPONÍVEL",
  "cart.clear": "ESVAZIAR SACOLA",
  "notFound.label": "VHOX / FORA DO SISTEMA",
  "notFound.back": "VOLTAR À VHOX"
};
const fr = {
  ...en,
  "nav.details": "Chromatic Black",
  "nav.world": "Campagne",
  "nav.journal": "Journal",
  "nav.access": "Accès privé",
  "nav.menuLabel": "Menu",
  "nav.drop001": "Collections",
  "nav.overlayCopy": "From a distance, black. Up close, VHOX.",
  "hero.lineOne": "OBSCURITÉ",
  "hero.lineTwo": "RÉVÉLÉE",
  "hero.eyebrowOne": "VHOX / MAISON INDÉPENDANTE",
  "hero.support": "PRESQUE NOIR. RÉVÉLÉ EN MOUVEMENT.",
  "hero.collection": "EXPLORER LA COLLECTION",
  "hero.previous": "Scène de campagne précédente",
  "hero.next": "Scène de campagne suivante",
  "hero.pause": "Mettre les scènes en pause",
  "hero.play": "Lire les scènes de campagne",
  "hero.scenes": "Scènes de campagne",
  "hero.showScene": "Afficher la scène de campagne",
  "hero.sceneBat": "BAT / LE SIGNAL ORIGINAL",
  "hero.sceneBatDetail": "L’IDENTITÉ PREND SON ENVOL",
  "hero.sceneRose": "ROSE / LA BEAUTÉ AVEC UN TRANCHANT",
  "hero.sceneRoseDetail": "LA TENSION DEVIENT FORME",
  "hero.sceneVoid": "VOID / L’ESPACE DEVIENT PRÉSENCE",
  "hero.sceneVoidDetail": "L’ABSENCE LAISSE UNE MARQUE",
  "house.label": "CODES DE LA MAISON / 01",
  "house.title": "UN LANGAGE PRIVÉ DE MATIÈRE ET DE FORME.",
  "house.intro": "Trois disciplines définissent la maison VHOX avant qu’une pièce puisse devenir un produit.",
  "house.hiddenTitle": "MATIÈRE CACHÉE",
  "house.hiddenCopy": "VHOX étudie des surfaces presque noires qui révèlent des nuances contrôlées par la lumière, l’angle, la proximité et le mouvement. Chaque résultat physique exige de vrais échantillons.",
  "house.exactTitle": "FORME EXACTE",
  "house.exactCopy": "Le volume, le tombé, la proportion et la position de chaque détail doivent être intentionnels. Rien n’entre dans la silhouette sans raison.",
  "house.privateTitle": "DISCIPLINE PRIVÉE",
  "house.privateCopy": "VHOX ne recherche pas le bruit et ne suit pas les cycles de tendances. La maison construit une identité reconnaissable et une communauté sélective avec retenue.",
  "manifesto.lineOne": "L’OBSCURITÉ N’EST PAS UNE ABSENCE.",
  "manifesto.lineTwo": "C’EST UNE SURFACE QUI ATTEND DE RÉPONDRE.",
  "drop.label": "ÉTUDES ÉDITORIALES / NON CONFIRMÉES",
  "drop.title": "TROIS ÉTUDES. UN LANGAGE MATÉRIEL.",
  "drop.description": "SIGNAL CORE TEE, NIGHT BLOOM TEE et CRYSTAL SIGNAL TEE sont les pièces prévues du DROP 001 : SIGNAL. La campagne explore la direction ; photos produit, spécifications, prix et sortie restent à confirmer.",
  "drop.batCopy": "Le signal original : tranchant, nocturne et impossible à confondre.",
  "drop.roseCopy": "La beauté sous tension. Une forme plus douce avec un tranchant sans compromis.",
  "drop.voidCopy": "Une présence construite à partir de l’absence, de la retenue et de l’espace négatif.",
  "drop.explore": "Explorer le chapitre",
  "collection.label": "FORMES SÉLECTIONNÉES / VHOX",
  "details.label": "ÉTUDES DE DÉTAIL / VHOX",
  "details.title": "LA CONSTRUCTION PARLE À VOIX BASSE.",
  "details.description": "Une étude macro des éléments qui façonnent une pièce VHOX. Les spécifications finales restent en attente de vérification.",
  "materialSystem.label": "SYSTÈME DE MATIÈRES VHOX / ÉTUDE NUMÉRIQUE",
  "materialSystem.title": "L’OBSCURITÉ AVEC UNE RÉPONSE CACHÉE.",
  "materialSystem.description": "Cinq études de couleurs presque noires réagissent à la lumière, à l’angle et à la distance simulés sans revendiquer une technologie textile finalisée.",
  "materialSystem.digitalStudy": "ÉTUDE NUMÉRIQUE DE MATIÈRE",
  "materialSystem.activeLabel": "Sélectionner une étude de matière VHOX",
  "materialSystem.controls": "Commandes de simulation de matière",
  "materialSystem.illumination": "LUMIÈRE",
  "materialSystem.angle": "ANGLE",
  "materialSystem.distance": "DISTANCE",
  "materialSystem.disclaimer": "SIMULATION NUMÉRIQUE — VALIDATION PHYSIQUE, COMPOSITION ET RÉPONSE FINALE DE LA COULEUR EN ATTENTE.",
  "materialSystem.voidGreen": "Une surface dominée par le noir révélant un vert minéral discret sous une lumière directionnelle.",
  "materialSystem.abyssBlue": "Un sous-ton bleu profond émerge du champ presque noir lorsque l’angle d’observation change.",
  "materialSystem.bloodRed": "Un signal rouge sombre contenu, visible uniquement lorsque la lumière simulée traverse la surface.",
  "materialSystem.earthBrown": "Un sous-ton terreux dense conçu pour rester presque noir à distance normale.",
  "materialSystem.midnightPurple": "Une profondeur violette nocturne révélée par le mouvement et l’observation rapprochée.",
  "details.embroidery": "BRODERIE",
  "details.embroideryCopy": "Le fil, le relief et le placement sont traités comme une marque permanente.",
  "details.textile": "TEXTILE",
  "details.textileCopy": "La surface et le poids sont considérés avant que toute sortie atteigne le monde.",
  "details.seam": "COUTURE",
  "details.seamCopy": "La structure apparaît par des lignes contrôlées et une retenue volontaire.",
  "details.silhouette": "SILHOUETTE",
  "details.silhouetteCopy": "Le volume et la proportion définissent la manière dont le signal se déplace dans l’espace.",
  "world.label": "06 / VHOX WRLD",
  "world.title": "ENTREZ DANS LE SIGNAL.",
  "world.description": "VHOX WRLD est l’espace entre vêtement, identité et mouvement. Un monde construit pour celles et ceux qui avancent avant d’en recevoir la permission.",
  "world.cta": "Demander un accès privé",
  "journal.label": "JOURNAL / NOTES DE TERRAIN",
  "journal.title": "LE MONDE DERRIÈRE LA FORME.",
  "journal.description": "Notes éditoriales sur les symboles, la construction et le langage matériel de la maison VHOX.",
  "journal.origin": "MOVIMIENTO EXCLUSIVO",
  "journal.originCopy": "Comment le premier signal VHOX a établi le langage visuel du mouvement.",
  "journal.drop": "AU CŒUR DES ÉTUDES",
  "journal.dropCopy": "Un relevé des trois chapitres et de la tension qui les relie.",
  "journal.world": "CONSTRUIRE VHOX WRLD",
  "journal.worldCopy": "L’environnement numérique où convergent produit, culture et identité.",
  "journal.read": "Lire la note de terrain",
  "inner.label": "cercle intérieur",
  "inner.title": "Restons proches.",
  "inner.description": "Rejoignez la liste privée pour recevoir les notes de sortie confirmées et les annonces d’accès de VHOX.",
  "inner.emailLabel": "Adresse e-mail",
  "inner.emailPlaceholder": "VOTRE E-MAIL",
  "inner.submit": "DEMANDER L’ACCÈS",
  "inner.confirmed": "DEMANDE ENREGISTRÉE",
  "inner.note": "Aucune date, disponibilité ou accès n’est promis avant confirmation officielle.",
  "inner.registrationPending": "Inscription en attente",
  "inner.registerExternal": "OUVRIR L’INSCRIPTION APPROUVÉE",
  "inner.localConfirmation": "L’interface est prête. L’inscription réelle sera activée lorsque le service e-mail approuvé sera connecté.",
  "footer.shop": "BOUTIQUE",
  "footer.explore": "EXPLORER",
  "footer.client": "CLIENT",
  "footer.social": "SOCIAL",
  "social.pending": "CANAUX APPROUVÉS EN ATTENTE",
  "footer.drop001": "ÉTUDES CONCEPTUELLES",
  "footer.beyondForm": "AU-DELÀ DE LA FORME",
  "footer.details": "ÉTUDES DE DÉTAIL",
  "footer.world": "VHOX WRLD",
  "footer.journal": "JOURNAL",
  "meta.title": "VHOX — Chromatic Black | Maison Streetwear Indépendante",
  "meta.description": "VHOX développe un streetwear premium presque noir par le poids, la proportion et la retenue. From a distance, black. Up close, VHOX.",
  "meta.cartDescription": "Panier local VHOX réservé aux pièces commercialement vérifiées. Aucun paiement n’est traité sur ce site.",
  "meta.notFoundDescription": "La route demandée est introuvable dans l’univers VHOX.",
  "language.label": "Langue",
  "currency.label": "Devise",
  "nav.home": "Accueil",
  "nav.shop": "Drop",
  "nav.research": "Recherche",
  "nav.testimonials": "Témoignages",
  "nav.contact": "Contact",
  "nav.primary": "Navigation principale",
  "nav.mobile": "Navigation mobile",
  "nav.open": "Ouvrir le menu",
  "nav.close": "Fermer le menu",
  "nav.homeLabel": "Accueil VHOX",
  "bag.label": "Panier, {count} articles",
  "bag.labelOne": "Panier, 1 article",
  "brand.exclusiveMovement": "MOUVEMENT EXCLUSIF",
  "hero.title": "Obscurité révélée.",
  "hero.manifesto": "LIRE LE MANIFESTE",
  "hero.scroll": "FAITES DÉFILER POUR COMMENCER",
  "manifesto.intro": "VHOX crée un langage visuel indépendant par la forme, la matière et une identité sans compromis.",
  "manifesto.meta": "MATIÈRE / LUMIÈRE / MOUVEMENT",
  "manifesto.closing": "Presque noir au repos.\nUne réponse cachée en mouvement.",
  "fiber.label": "02 / ÉTUDE DES FIBRES",
  "fiber.note": "IDENTITÉ EN MOUVEMENT. CINQ FORMES, UN SIGNAL VHOX.",
  "fiber.timeline": "Étapes de l’étude des fibres",
  "fiber.bat.detail": "LE SIGNAL ORIGINAL PREND SON ENVOL",
  "fiber.shirt.name": "FORME T-SHIRT",
  "fiber.shirt.detail": "UNE SILHOUETTE STREETWEAR OVERSIZED",
  "fiber.cap.name": "FORME CASQUETTE",
  "fiber.cap.detail": "STRUCTURE, COURONNE ET DIRECTION",
  "fiber.hoodie.name": "FORME HOODIE",
  "fiber.hoodie.detail": "POIDS, ABRI ET MOUVEMENT",
  "fiber.wordmark.detail": "LE MOUVEMENT CONDENSÉ EN UNE MARQUE",
  "categories.label": "INDEX DES VÊTEMENTS / VHOX",
  "categories.title": "LE MOUVEMENT PREND FORME.",
  "categories.description": "Chaque catégorie prolonge l’univers VHOX par un design original, des matières sélectionnées et une construction précise.",
  "categories.shirt.state": "PIÈCES GRAPHIQUES ORIGINALES",
  "categories.cap.name": "CASQUETTES",
  "categories.cap.state": "HEADWEAR / MÉDIAS À VENIR",
  "categories.shoe.name": "CHAUSSURES",
  "categories.shoe.state": "DÉVELOPPEMENT FUTUR",
  "categories.future.name": "PROCHAINS DROPS",
  "categories.future.state": "NOUVELLES FORMES / SANS DATE",
  "collection.title": "FORMES À L’ÉTUDE.",
  "collection.description": "Ces concepts restent hors commerce jusqu’à l’approbation par VHOX des échantillons physiques, médias, spécifications, prix et disponibilité. Leurs noms de travail peuvent changer.",
  "product.mediaApproved": "MÉDIAS PRODUIT APPROUVÉS",
  "product.mediaPending": "MÉDIAS PRODUIT EN ATTENTE",
  "product.campaignStudy": "Étude de campagne",
  "product.pricePending": "Prix en attente",
  "product.dataPending": "DONNÉES EN ATTENTE",
  "product.variantPending": "VARIANTE EN ATTENTE",
  "product.comingSoon": "BIENTÔT",
  "product.available": "DISPONIBLE",
  "product.archived": "ARCHIVÉ",
  "product.view": "Voir le produit",
  "product.add": "Ajouter au panier",
  "product.added": "{name} ajouté au panier",
  "product.conceptStudy": "Étude conceptuelle",
  "product.physicalValidationPending": "VALIDATION PHYSIQUE EN ATTENTE",
  "product.requestPrivateAccess": "Demander un accès privé",
  "product.size": "TAILLE",
  "product.quantity": "Quantité",
  "product.decrease": "Réduire la quantité",
  "product.increase": "Augmenter la quantité",
  "product.description": "DESCRIPTION",
  "product.returns": "Échanges et retours",
  "product.weight": "Grammage",
  "product.sizeGuide": "Guide des tailles",
  "product.technique": "Technique de construction",
  "product.availability": "Disponibilité",
  "product.campaignNotice": "Étude de campagne. Les photos officielles du produit restent à confirmer.",
  "product.materials": "Matériaux",
  "product.features": "Caractéristiques",
  "product.care": "Entretien",
  "product.shipping": "Livraison",
  "product.gallery": "Galerie de {name}",
  "product.enlarge": "Agrandir l’image",
  "product.previousImage": "Image précédente",
  "product.nextImage": "Image suivante",
  "product.thumbnails": "Miniatures du produit",
  "product.showView": "Afficher la vue {number}",
  "product.enlargedView": "Vue agrandie de {name}",
  "product.closeImage": "Fermer l’image agrandie",
  "product.infoPending": "Information en attente de confirmation.",
  "product.shop": "BOUTIQUE",
  "product.commerceNote": "Le panier est local et ne traite aucun paiement. Prix et disponibilité apparaissent uniquement après confirmation de VHOX.",
  "product.displayCurrencyNote": "Affiché en {currency} avec un taux temporaire de référence. La devise et le montant finaux sont confirmés par la boutique autorisée.",
  "related.title": "Plus de SIGNAL.",
  "related.pagination": "Pagination des produits associés",
  "related.previous": "Page précédente",
  "related.next": "Page suivante",
  "lookbook.description": "Une étude éditoriale de silhouette, de texture et de mouvement. Seules les images approuvées par VHOX entrent dans le cadre.",
  "lookbook.pending": "VHOX / MÉDIAS APPROUVÉS EN ATTENTE",
  "lookbook.open": "Ouvrir {label}",
  "lookbook.close": "FERMER / ESC",
  "lookbook.closeLabel": "Fermer le média du lookbook",
  "research.label": "RECHERCHE VÊTEMENT / INDEX ACTIF",
  "research.title": "LE TRAVAIL DERRIÈRE LA FORME.",
  "research.description": "VHOX développe son propre langage streetwear par la matière, le placement, la construction et l’identité de chaque pièce.",
  "research.materials": "Matériaux",
  "research.materialsDetail": "Surface, poids, résistance et tactilité.",
  "research.placement": "Placement",
  "research.placementDetail": "Des graphismes placés comme identité, pas comme décoration.",
  "research.movement": "Mouvement",
  "research.movementDetail": "Des vêtements compris à travers les corps en mouvement.",
  "research.urban": "Identité urbaine",
  "research.urbanDetail": "Construite à partir de la tension, du rythme et des marques de la ville.",
  "research.craft": "Savoir-faire",
  "research.craftDetail": "Impression, couture et finition traitées avec intention.",
  "process.label": "DESIGN / CONSTRUCTION",
  "process.title": "DU SIGNAL À LA FORME.",
  "process.description": "Une étude VHOX du design original, des matières sélectionnées et de la construction précise. Chaque pièce appartient à un langage indépendant.",
  "process.identity": "IDENTITÉ",
  "process.identityDetail": "VHOX définit le langage graphique, le message et le placement de chaque sortie.",
  "process.form": "FORME",
  "process.formDetail": "Chaque concept original se résout par la silhouette, la proportion et la matière.",
  "process.make": "CRÉER",
  "process.makeDetail": "La construction, la finition et la disponibilité sont confirmées avant chaque sortie.",
  "process.next": "PROCHAIN DROP / DATE À ANNONCER",
  "process.nextDetail": "Le nouveau travail entre dans le monde uniquement lorsque le produit, les images et les détails de lancement sont réels.",
  "process.updates": "RECEVOIR LES ACTUALITÉS",
  "community.titleOne": "SUIVEZ LE",
  "community.instagramDetail": "Campagnes, processus et signaux de sortie vivront sur le canal social VHOX approuvé.",
  "community.instagramOpen": "OUVRIR INSTAGRAM",
  "community.letter": "LETTRE DES DROPS",
  "community.letterDetail": "Signaux de sortie, notes de terrain et accès aux prochains drops lorsque le canal sera actif.",
  "community.join": "REJOINDRE PAR E-MAIL",
  "testimonials.label": "TÉMOIGNAGES / RÉSERVÉ",
  "testimonials.title": "SIGNAL RÉEL. SANS FICTION.",
  "testimonials.description": "Seules les voix authentiques vérifiées par VHOX ont leur place ici. Aucun nom, avis ou soutien n’est inventé.",
  "testimonials.pending": "TÉMOIGNAGE APPROUVÉ EN ATTENTE",
  "testimonials.voice": "VOIX VÉRIFIÉE",
  "testimonials.response": "RÉPONSE TERRAIN",
  "testimonials.note": "NOTE COMMUNAUTAIRE",
  "closing.label": "10 / POINT D’ACCÈS",
  "closing.titleOne": "ENTREZ DANS LE MONDE",
  "closing.titleTwo": "DE VHOX.",
  "closing.cta": "Entrer dans la collection",
  "footer.contact": "CONTACT",
  "footer.talk": "Parlons-nous.",
  "footer.support": "ASSISTANCE",
  "footer.supportDetail": "Questions sur les sorties, les tailles, l’entretien, les commandes et la livraison.",
  "footer.movement": "UN MOUVEMENT EXCLUSIF PAR VHOX",
  "footer.campaignAlt": "Étude architecturale de campagne VHOX en noir et blanc avec chauves-souris et mention prochainement",
  "footer.requestSupport": "DEMANDER DE L’AIDE",
  "footer.navigation": "NAVIGATION",
  "footer.copyright": "© {year} VHOXWRLD — VÊTEMENTS, IDENTITÉ ET MOUVEMENT.",
  "footer.policies": "Politiques",
  "footer.terms": "Conditions",
  "footer.back": "RETOUR EN HAUT ↑",
  "cart.meta": "PANIER / COUCHE COMMERCE LOCALE",
  "cart.title": "Votre panier.",
  "cart.count": "{count} pièces. Aucun paiement n’est traité sur ce site.",
  "cart.countOne": "1 pièce. Aucun paiement n’est traité sur ce site.",
  "cart.empty": "Le panier est vide.",
  "cart.view": "Voir la collection",
  "cart.mediaPending": "MÉDIA EN ATTENTE",
  "cart.remove": "RETIRER",
  "cart.summary": "Résumé du panier",
  "cart.subtotal": "SOUS-TOTAL",
  "cart.pending": "À CONFIRMER",
  "cart.disclaimer": "Taxes, livraison et disponibilité sont confirmées uniquement par la boutique autorisée.",
  "cart.continue": "CONTINUER EN BOUTIQUE",
  "cart.unavailable": "CHECKOUT INDISPONIBLE",
  "cart.clear": "VIDER LE PANIER",
  "notFound.label": "VHOX / HORS DU SYSTÈME",
  "notFound.back": "RETOURNER À VHOX"
};
const translations = { en, es, pt, fr };
function isLocale(value) {
  return locales.includes(value);
}
function detectLocale(languages = []) {
  for (const language of languages) {
    const candidate = language.toLowerCase().split("-")[0];
    if (isLocale(candidate)) return candidate;
  }
  return "en";
}
function translate(locale, key, variables = {}) {
  return Object.entries(variables).reduce(
    (value, [name, replacement]) => value.replaceAll(`{${name}}`, String(replacement)),
    translations[locale][key]
  );
}
const LocaleContext = createContext(null);
function resolveInitialLocale(storedLocale, languages = []) {
  return isLocale(storedLocale) ? storedLocale : detectLocale(languages);
}
const localeStorageKey = "vhox-locale-v1";
function readInitialLocale() {
  try {
    return resolveInitialLocale(localStorage.getItem(localeStorageKey), navigator.languages);
  } catch {
    return detectLocale(typeof navigator === "undefined" ? [] : navigator.languages);
  }
}
function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
function BagIcon() {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("path", { d: "M5.5 8.5h13l1 12h-15l1-12Z" }),
    /* @__PURE__ */ jsx("path", { d: "M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9" })
  ] });
}
const officialLogo = "/brand/vhox-logo-source.png";
const officialBat = "/brand/vhox-bat-header-symbol.png";
function BrandMark({
  className = "",
  decorative = false,
  variant = "wordmark"
}) {
  const isBat = variant === "bat";
  return /* @__PURE__ */ jsx("span", { className: `brand-mark brand-mark--${variant} ${className}`.trim(), children: /* @__PURE__ */ jsx(
    "img",
    {
      src: isBat ? officialBat : officialLogo,
      width: isBat ? "992" : "1254",
      height: isBat ? "536" : "1254",
      alt: decorative ? "" : isBat ? "VHOX bat symbol" : "VHOX",
      "aria-hidden": decorative || void 0,
      decoding: "async"
    }
  ) });
}
const CurrencyContext = createContext(null);
function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used inside CurrencyProvider");
  return context;
}
function MarketControls({ placement, tabIndex }) {
  const { locale, setLocale, t } = useLocale();
  const { currency, setCurrency } = useCurrency();
  return /* @__PURE__ */ jsxs("div", { className: `market-controls market-controls--${placement}`, children: [
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: t("language.label") }),
      /* @__PURE__ */ jsx(
        "select",
        {
          value: locale,
          tabIndex,
          "aria-label": t("language.label"),
          onChange: (event) => setLocale(event.target.value),
          children: locales.map((item) => /* @__PURE__ */ jsx("option", { value: item, children: t(`language.${item}`) }, item))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: t("currency.label") }),
      /* @__PURE__ */ jsx(
        "select",
        {
          value: currency,
          tabIndex,
          "aria-label": t("currency.label"),
          onChange: (event) => setCurrency(event.target.value),
          children: currencies.map((item) => /* @__PURE__ */ jsx("option", { value: item, children: item }, item))
        }
      )
    ] })
  ] });
}
function MaisonHeader({ overlay }) {
  const { t, locale } = useLocale();
  const copy2 = maisonCopy;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalQuantity } = useCart();
  const showBag = totalQuantity > 0 || products.some(isProductPurchasable);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector("a[href], button, select")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(panelRef.current?.querySelectorAll("a[href], button, select") ?? []);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      toggle?.focus();
    };
  }, [open]);
  const close = () => setOpen(false);
  const solid = !overlay || scrolled || open;
  const exploreLinks = [
    { href: "/collections/", label: copy2.navCollection[locale] },
    { href: "/collections/#garments", label: copy2.navGarments[locale] },
    { href: "/#chromatic-black", label: copy2.navChromatic[locale] },
    { href: "/collections/#premium", label: `VHOX ${copy2.navPremium[locale]}` },
    { href: "/journal/", label: copy2.navJournal[locale] },
    { href: "/manifesto/", label: copy2.menuManifesto[locale] },
    { href: "/#inner-circle", label: copy2.navInner[locale] }
  ];
  return /* @__PURE__ */ jsxs("header", { className: `mx-header${solid ? " mx-header--solid" : ""}${open ? " mx-header--open" : ""}`, children: [
    /* @__PURE__ */ jsxs("p", { className: "mx-header__announcement", children: [
      /* @__PURE__ */ jsx("span", { children: copy2.announcement[locale] }),
      /* @__PURE__ */ jsx("a", { href: "/#inner-circle", children: copy2.announcementLink[locale] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mx-header__bar", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-header__start", children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            ref: toggleRef,
            className: "mx-header__toggle",
            type: "button",
            "aria-expanded": open,
            "aria-controls": "mx-menu",
            "aria-label": open ? t("nav.close") : t("nav.open"),
            onClick: () => setOpen((current) => !current),
            children: [
              /* @__PURE__ */ jsxs("span", { className: "mx-header__burger", "aria-hidden": "true", children: [
                /* @__PURE__ */ jsx("i", {}),
                /* @__PURE__ */ jsx("i", {})
              ] }),
              /* @__PURE__ */ jsx("span", { className: "mx-header__toggle-label", children: open ? copy2.menuClose[locale] : t("nav.menuLabel") })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("nav", { className: "mx-header__links", "aria-label": t("nav.primary"), children: [
          /* @__PURE__ */ jsx("a", { href: "/collections/", children: copy2.navCollection[locale] }),
          /* @__PURE__ */ jsx("a", { href: "/#chromatic-black", children: copy2.navChromatic[locale] }),
          /* @__PURE__ */ jsx("a", { href: "/collections/#premium", children: copy2.navPremium[locale] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("a", { className: "mx-header__brand", href: "/", "aria-label": t("nav.homeLabel"), onClick: close, children: /* @__PURE__ */ jsx(BrandMark, { decorative: true }) }),
      /* @__PURE__ */ jsxs("div", { className: "mx-header__end", children: [
        /* @__PURE__ */ jsxs("nav", { className: "mx-header__links", "aria-label": t("nav.journal"), children: [
          /* @__PURE__ */ jsx("a", { href: "/journal/", children: copy2.navJournal[locale] }),
          /* @__PURE__ */ jsx("a", { href: "/#inner-circle", children: copy2.navInner[locale] })
        ] }),
        showBag && /* @__PURE__ */ jsxs("a", { className: "mx-header__bag", href: "/cart/", "aria-label": totalQuantity === 1 ? t("bag.labelOne") : t("bag.label", { count: totalQuantity }), children: [
          /* @__PURE__ */ jsx(BagIcon, {}),
          totalQuantity > 0 && /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: totalQuantity })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: panelRef,
        id: "mx-menu",
        className: "mx-menu",
        role: "dialog",
        "aria-modal": open ? true : void 0,
        "aria-label": t("nav.mobile"),
        inert: !open,
        "aria-hidden": !open,
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) close();
        },
        children: /* @__PURE__ */ jsxs("div", { className: "mx-menu__panel", children: [
          /* @__PURE__ */ jsxs("section", { className: "mx-menu__icons", "aria-labelledby": "mx-menu-icons", children: [
            /* @__PURE__ */ jsx("h2", { id: "mx-menu-icons", children: copy2.menuIcons[locale] }),
            /* @__PURE__ */ jsx("ul", { children: products.map((product) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: productPath(product), onClick: close, children: [
              product.media[0] && /* @__PURE__ */ jsx("img", { src: product.media[0].src, alt: "", loading: "lazy", decoding: "async" }),
              /* @__PURE__ */ jsxs("span", { children: [
                product.name,
                /* @__PURE__ */ jsx("small", { children: copy2.inDevelopment[locale] })
              ] })
            ] }) }, product.id)) })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "mx-menu__explore", "aria-label": copy2.menuExplore[locale], children: [
            /* @__PURE__ */ jsx("h2", { children: copy2.menuExplore[locale] }),
            exploreLinks.map((link) => /* @__PURE__ */ jsx("a", { href: link.href, onClick: close, children: link.label }, link.href))
          ] }),
          /* @__PURE__ */ jsxs("section", { className: "mx-menu__services", "aria-labelledby": "mx-menu-services", children: [
            /* @__PURE__ */ jsx("h2", { id: "mx-menu-services", children: copy2.menuServices[locale] }),
            /* @__PURE__ */ jsxs("a", { href: "mailto:contact@vhoxwrld.com", children: [
              copy2.menuContact[locale],
              /* @__PURE__ */ jsx("small", { children: "contact@vhoxwrld.com" })
            ] }),
            /* @__PURE__ */ jsx("a", { href: "/policies.html", children: copy2.menuPolicies[locale] }),
            /* @__PURE__ */ jsx(MarketControls, { placement: "mobile", tabIndex: open ? 0 : -1 })
          ] })
        ] })
      }
    )
  ] });
}
function resolvePublicUrl(value) {
  return null;
}
const instagramUrl = resolvePublicUrl();
const tiktokUrl = resolvePublicUrl();
const youtubeUrl = resolvePublicUrl();
const socialProfiles = [
  { label: "Instagram", url: instagramUrl },
  { label: "TikTok", url: tiktokUrl },
  { label: "YouTube", url: youtubeUrl }
].filter((profile) => Boolean(profile.url));
const year = (/* @__PURE__ */ new Date()).getFullYear();
function MaisonFooter() {
  const { t, locale } = useLocale();
  const copy2 = maisonCopy;
  return /* @__PURE__ */ jsxs("footer", { id: "contact", className: "mx-footer", children: [
    /* @__PURE__ */ jsxs("section", { className: "mx-footer__letter", "aria-labelledby": "mx-letter-title", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { id: "mx-letter-title", children: copy2.footerLetterTitle[locale] }),
        /* @__PURE__ */ jsx("p", { children: copy2.footerLetterCopy[locale] })
      ] }),
      /* @__PURE__ */ jsx("a", { className: "mx-button mx-button--light", href: "/#inner-circle", children: copy2.footerLetterLink[locale] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mx-footer__columns", children: [
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "mx-footer-collection", children: [
        /* @__PURE__ */ jsx("h2", { id: "mx-footer-collection", children: copy2.navCollection[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/collections/", children: "DROP 001: SIGNAL" }),
        products.map((product) => /* @__PURE__ */ jsx("a", { href: productPath(product), children: product.name }, product.id)),
        /* @__PURE__ */ jsx("a", { href: "/collections/#garments", children: copy2.navGarments[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/collections/#premium", children: "VHOX Premium" })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "mx-footer-services", children: [
        /* @__PURE__ */ jsx("h2", { id: "mx-footer-services", children: copy2.menuServices[locale] }),
        /* @__PURE__ */ jsx("a", { href: "mailto:contact@vhoxwrld.com", children: "contact@vhoxwrld.com" }),
        /* @__PURE__ */ jsx("a", { href: "mailto:contact@vhoxwrld.com?subject=VHOX%20Support", children: copy2.menuContact[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/cart/", children: t("cart.title") })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "mx-footer-house", children: [
        /* @__PURE__ */ jsx("h2", { id: "mx-footer-house", children: copy2.footerHouse[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/#chromatic-black", children: "Chromatic Black" }),
        /* @__PURE__ */ jsx("a", { href: "/journal/", children: copy2.navJournal[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/manifesto/", children: copy2.menuManifesto[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/#inner-circle", children: copy2.navInner[locale] })
      ] }),
      /* @__PURE__ */ jsxs("nav", { "aria-labelledby": "mx-footer-legal", children: [
        /* @__PURE__ */ jsx("h2", { id: "mx-footer-legal", children: copy2.footerLegal[locale] }),
        /* @__PURE__ */ jsx("a", { href: "/policies.html", children: t("footer.policies") }),
        /* @__PURE__ */ jsx("a", { href: "/terms.html", children: t("footer.terms") })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mx-footer__meta", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-footer__social", children: [
        /* @__PURE__ */ jsx("h2", { children: t("footer.social") }),
        socialProfiles.length > 0 ? socialProfiles.map((profile) => /* @__PURE__ */ jsx("a", { href: profile.url, target: "_blank", rel: "noopener noreferrer", children: profile.label }, profile.label)) : /* @__PURE__ */ jsx("p", { children: t("social.pending") })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-footer__region", children: [
        /* @__PURE__ */ jsx("h2", { children: copy2.footerRegion[locale] }),
        /* @__PURE__ */ jsx(MarketControls, { placement: "footer" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mx-footer__base", children: [
      /* @__PURE__ */ jsx("a", { className: "mx-footer__brand", href: "/", "aria-label": t("nav.homeLabel"), children: /* @__PURE__ */ jsx(BrandMark, { decorative: true }) }),
      /* @__PURE__ */ jsx("p", { children: copy2.footerTagline[locale] }),
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        year,
        " VHOX WRLD"
      ] }),
      /* @__PURE__ */ jsxs("a", { href: "#main-content", children: [
        copy2.backToTop[locale],
        " ↑"
      ] })
    ] })
  ] });
}
function ArrowIcon() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 20 20", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "M3 10h13M11 4l6 6-6 6" }) });
}
const sharedPhrase = {
  heroLineOne: "FROM A DISTANCE, BLACK.",
  heroLineTwo: "UP CLOSE, VHOX."
};
const chromaticBlackCopy = {
  en: {
    ...sharedPhrase,
    heroEyebrow: "DROP 001 / SIGNAL",
    heroSupport: "Premium streetwear. Near-black tones, oversized silhouettes. Movimiento Exclusivo.",
    heroPrimary: "Explore SIGNAL",
    heroSecondary: "Discover Chromatic Black",
    heroAlt: "VHOX model wearing an oversized near-black streetwear silhouette inside brutalist architecture",
    heroFooterOne: "Quiet presence / controlled detail",
    heroFooterTwo: "Release details pending",
    codeLabel: "THE VHOX COLOR CODE",
    codeTitle: "Black is only the first impression.",
    codeParagraphOne: "Chromatic Black is our visual direction: black from a distance, a dark undertone revealed by light, angle and movement.",
    codeParagraphTwo: "These campaign studies express the intention. Physical samples and final textile properties remain to be validated.",
    studiesLabel: "CHROMATIC STUDIES / 001—003",
    studiesTitle: "Darkness, developed in color.",
    studiesIntro: "Campaign color studies. Final product colors remain unconfirmed.",
    studies: [
      { name: "BLACK CHERRY", description: "A deep oxblood that reads black until it catches light." },
      { name: "BURNT EARTH", description: "A smoked brown grounded in near-black pigment." },
      { name: "MIDNIGHT VIOLET", description: "A restrained violet revealed through depth and movement." }
    ],
    detailLabel: "A QUIET SIGNATURE",
    detailTitle: "Recognized by those who look closer.",
    detailCopy: "A restrained bat mark, developed through tone and texture. The identity is present without competing with the person wearing it.",
    detailAlt: "Macro view of dark VHOX fabric and violet tonal bat embroidery",
    detailCodes: ["Surface study", "Oversized silhouette direction", "Tonal identity study"],
    collectionLabel: "DROP 001 / SIGNAL",
    collectionTitle: "Built to enter your rotation.",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE and CRYSTAL SIGNAL TEE are the planned pieces of DROP 001: SIGNAL. Campaign previews explore the direction; product imagery, specifications, price and release remain pending.",
    pieces: [
      { name: "SIGNAL CORE TEE", detail: "Release preview / final details pending", action: "Explore piece" },
      { name: "NIGHT BLOOM TEE", detail: "Release preview / final details pending", action: "Explore piece" },
      { name: "CRYSTAL SIGNAL TEE", detail: "Release preview / final details pending", action: "Explore piece" }
    ],
    collectionAlt: [
      "Editorial VHOX t-shirt study; final association with SIGNAL CORE TEE remains pending",
      "Editorial VHOX t-shirt study; final association with NIGHT BLOOM TEE remains pending",
      "Editorial VHOX t-shirt study; final association with CRYSTAL SIGNAL TEE remains pending"
    ],
    campaignLabel: "VHOX / CHROMATIC BLACK",
    campaignTitle: "One shade is never the whole story.",
    campaignAlt: "VHOX near-black streetwear family in a midnight-violet color study",
    campaignAction: "Release information"
  },
  es: {
    ...sharedPhrase,
    heroEyebrow: "DROP 001 / SIGNAL",
    heroSupport: "Streetwear premium. Tonos casi negros, siluetas oversized. Movimiento Exclusivo.",
    heroPrimary: "Explorar SIGNAL",
    heroSecondary: "Descubrir Chromatic Black",
    heroAlt: "Modelo VHOX con una silueta streetwear oversized casi negra dentro de arquitectura brutalista",
    heroFooterOne: "Presencia silenciosa / detalle controlado",
    heroFooterTwo: "Detalles del lanzamiento pendientes",
    codeLabel: "EL CÓDIGO DE COLOR VHOX",
    codeTitle: "El negro es solo la primera impresión.",
    codeParagraphOne: "Chromatic Black es nuestra dirección visual: negro a distancia, un subtono oscuro revelado por la luz, el ángulo y el movimiento.",
    codeParagraphTwo: "Estos estudios de campaña expresan la intención. Las muestras físicas y propiedades textiles finales siguen por validar.",
    studiesLabel: "ESTUDIOS CROMÁTICOS / 001—003",
    studiesTitle: "Oscuridad, desarrollada en color.",
    studiesIntro: "Estudios de color de campaña. Los colores finales de producto siguen sin confirmar.",
    studies: [
      { name: "BLACK CHERRY", description: "Un tono sangre profundo que parece negro hasta recibir luz." },
      { name: "BURNT EARTH", description: "Un marrón ahumado arraigado en pigmento casi negro." },
      { name: "MIDNIGHT VIOLET", description: "Un violeta contenido revelado por profundidad y movimiento." }
    ],
    detailLabel: "UNA FIRMA SILENCIOSA",
    detailTitle: "Reconocida por quienes miran de cerca.",
    detailCopy: "Un murciélago discreto desarrollado mediante tono y textura. La identidad está presente sin competir con quien lleva la prenda.",
    detailAlt: "Vista macro de tejido oscuro VHOX y bordado tonal violeta de murciélago",
    detailCodes: ["Estudio de superficie", "Dirección de silueta oversized", "Estudio de identidad tonal"],
    collectionLabel: "DROP 001 / SIGNAL",
    collectionTitle: "Construido para entrar en tu rotación.",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE y CRYSTAL SIGNAL TEE son las piezas planeadas de DROP 001: SIGNAL. La campaña explora la dirección; las fotos de producto, especificaciones, precio y lanzamiento siguen pendientes.",
    pieces: [
      { name: "SIGNAL CORE TEE", detail: "Vista previa / detalles finales pendientes", action: "Explorar pieza" },
      { name: "NIGHT BLOOM TEE", detail: "Vista previa / detalles finales pendientes", action: "Explorar pieza" },
      { name: "CRYSTAL SIGNAL TEE", detail: "Vista previa / detalles finales pendientes", action: "Explorar pieza" }
    ],
    collectionAlt: [
      "Estudio editorial de playera VHOX; la asociación final con SIGNAL CORE TEE está pendiente",
      "Estudio editorial de playera VHOX; la asociación final con NIGHT BLOOM TEE está pendiente",
      "Estudio editorial de playera VHOX; la asociación final con CRYSTAL SIGNAL TEE está pendiente"
    ],
    campaignLabel: "VHOX / CHROMATIC BLACK",
    campaignTitle: "Un solo tono nunca cuenta toda la historia.",
    campaignAlt: "Familia streetwear VHOX casi negra en un estudio de color violeta nocturno",
    campaignAction: "Información del lanzamiento"
  },
  pt: {
    ...sharedPhrase,
    heroEyebrow: "DROP 001 / SIGNAL",
    heroSupport: "Streetwear premium. Tons quase pretos, silhuetas oversized. Movimiento Exclusivo.",
    heroPrimary: "Explorar SIGNAL",
    heroSecondary: "Descobrir Chromatic Black",
    heroAlt: "Modelo VHOX usando uma silhueta streetwear oversized quase preta em arquitetura brutalista",
    heroFooterOne: "Presença silenciosa / detalhe controlado",
    heroFooterTwo: "Detalhes do lançamento pendentes",
    codeLabel: "O CÓDIGO DE COR VHOX",
    codeTitle: "O preto é apenas a primeira impressão.",
    codeParagraphOne: "Chromatic Black é nossa direção visual: preto à distância, um subtom escuro revelado pela luz, pelo ângulo e pelo movimento.",
    codeParagraphTwo: "Estes estudos de campanha expressam a intenção. Amostras físicas e propriedades têxteis finais ainda precisam de validação.",
    studiesLabel: "ESTUDOS CROMÁTICOS / 001—003",
    studiesTitle: "Escuridão, desenvolvida em cor.",
    studiesIntro: "Estudos de cor da campanha. As cores finais de produto seguem sem confirmação.",
    studies: [
      { name: "BLACK CHERRY", description: "Um oxblood profundo que parece preto até encontrar a luz." },
      { name: "BURNT EARTH", description: "Um marrom defumado ancorado em pigmento quase preto." },
      { name: "MIDNIGHT VIOLET", description: "Um violeta contido revelado pela profundidade e pelo movimento." }
    ],
    detailLabel: "UMA ASSINATURA SILENCIOSA",
    detailTitle: "Reconhecida por quem olha de perto.",
    detailCopy: "Uma marca de morcego discreta, desenvolvida por tom e textura. A identidade está presente sem competir com quem veste a peça.",
    detailAlt: "Vista macro de tecido VHOX escuro e bordado tonal violeta de morcego",
    detailCodes: ["Estudo de superfície", "Direção de silhueta oversized", "Estudo de identidade tonal"],
    collectionLabel: "DROP 001 / SIGNAL",
    collectionTitle: "Feito para entrar na sua rotação.",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE e CRYSTAL SIGNAL TEE são as peças planejadas do DROP 001: SIGNAL. A campanha explora a direção; fotos de produto, especificações, preço e lançamento seguem pendentes.",
    pieces: [
      { name: "SIGNAL CORE TEE", detail: "Prévia do lançamento / detalhes finais pendentes", action: "Explorar peça" },
      { name: "NIGHT BLOOM TEE", detail: "Prévia do lançamento / detalhes finais pendentes", action: "Explorar peça" },
      { name: "CRYSTAL SIGNAL TEE", detail: "Prévia do lançamento / detalhes finais pendentes", action: "Explorar peça" }
    ],
    collectionAlt: [
      "Estudo editorial de camiseta VHOX; a associação final com SIGNAL CORE TEE está pendente",
      "Estudo editorial de camiseta VHOX; a associação final com NIGHT BLOOM TEE está pendente",
      "Estudo editorial de camiseta VHOX; a associação final com CRYSTAL SIGNAL TEE está pendente"
    ],
    campaignLabel: "VHOX / CHROMATIC BLACK",
    campaignTitle: "Um único tom nunca conta toda a história.",
    campaignAlt: "Família streetwear VHOX quase preta em um estudo de cor violeta noturno",
    campaignAction: "Informações do lançamento"
  },
  fr: {
    ...sharedPhrase,
    heroEyebrow: "DROP 001 / SIGNAL",
    heroSupport: "Streetwear premium. Tons presque noirs, silhouettes oversized. Movimiento Exclusivo.",
    heroPrimary: "Explorer SIGNAL",
    heroSecondary: "Découvrir Chromatic Black",
    heroAlt: "Mannequin VHOX portant une silhouette streetwear oversized presque noire dans une architecture brutaliste",
    heroFooterOne: "Présence silencieuse / détail contrôlé",
    heroFooterTwo: "Détails de sortie à confirmer",
    codeLabel: "LE CODE COULEUR VHOX",
    codeTitle: "Le noir n’est que la première impression.",
    codeParagraphOne: "Chromatic Black est notre direction visuelle : noir de loin, un sous-ton sombre révélé par la lumière, l’angle et le mouvement.",
    codeParagraphTwo: "Ces études de campagne expriment une intention. Les échantillons physiques et propriétés textiles finales restent à valider.",
    studiesLabel: "ÉTUDES CHROMATIQUES / 001—003",
    studiesTitle: "L’obscurité, développée en couleur.",
    studiesIntro: "Études de couleur de campagne. Les couleurs finales des produits restent à confirmer.",
    studies: [
      { name: "BLACK CHERRY", description: "Un oxblood profond qui paraît noir avant de rencontrer la lumière." },
      { name: "BURNT EARTH", description: "Un brun fumé ancré dans un pigment presque noir." },
      { name: "MIDNIGHT VIOLET", description: "Un violet retenu révélé par la profondeur et le mouvement." }
    ],
    detailLabel: "UNE SIGNATURE SILENCIEUSE",
    detailTitle: "Reconnue par ceux qui regardent de plus près.",
    detailCopy: "Une marque chauve-souris discrète, développée par le ton et la texture. L’identité reste présente sans rivaliser avec la personne qui porte la pièce.",
    detailAlt: "Vue macro d’un tissu VHOX sombre et d’une broderie tonale violette en forme de chauve-souris",
    detailCodes: ["Étude de surface", "Direction de silhouette oversized", "Étude d’identité tonale"],
    collectionLabel: "DROP 001 / SIGNAL",
    collectionTitle: "Conçu pour entrer dans votre rotation.",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE et CRYSTAL SIGNAL TEE sont les pièces prévues du DROP 001 : SIGNAL. La campagne explore la direction ; photos produit, spécifications, prix et sortie restent à confirmer.",
    pieces: [
      { name: "SIGNAL CORE TEE", detail: "Aperçu de sortie / détails finaux en attente", action: "Explorer la pièce" },
      { name: "NIGHT BLOOM TEE", detail: "Aperçu de sortie / détails finaux en attente", action: "Explorer la pièce" },
      { name: "CRYSTAL SIGNAL TEE", detail: "Aperçu de sortie / détails finaux en attente", action: "Explorer la pièce" }
    ],
    collectionAlt: [
      "Étude éditoriale de t-shirt VHOX ; l’association finale avec SIGNAL CORE TEE reste en attente",
      "Étude éditoriale de t-shirt VHOX ; l’association finale avec NIGHT BLOOM TEE reste en attente",
      "Étude éditoriale de t-shirt VHOX ; l’association finale avec CRYSTAL SIGNAL TEE reste en attente"
    ],
    campaignLabel: "VHOX / CHROMATIC BLACK",
    campaignTitle: "Une seule teinte ne raconte jamais toute l’histoire.",
    campaignAlt: "Famille streetwear VHOX presque noire dans une étude violet nocturne",
    campaignAction: "Informations de sortie"
  }
};
const text = (es2, en2, pt2, fr2) => ({ es: es2, en: en2, pt: pt2, fr: fr2 });
const image = (name, alt, width = 1122, height = 1402) => ({ name, alt, width, height });
const garmentCopy = {
  title: text("Prendas con carácter.", "Clothes with character.", "Peças com personalidade.", "Des pièces de caractère."),
  intro: text("Chaquetas, playeras y capas amplias. El universo VHOX toma nuevas formas.", "Jackets, tees and generous layers. The VHOX world takes new shapes.", "Jaquetas, camisetas e camadas amplas. O universo VHOX ganha novas formas.", "Vestes, t-shirts et superpositions amples. L’univers VHOX prend de nouvelles formes."),
  note: text("Propuestas visuales de prendas en desarrollo. Detalles y disponibilidad por confirmar.", "Visual proposals for garments in development. Details and availability to be confirmed.", "Propostas visuais de peças em desenvolvimento. Detalhes e disponibilidade a confirmar.", "Propositions visuelles de pièces en développement. Détails et disponibilité à confirmer."),
  explore: text("Explorar las prendas", "Explore the garments", "Explorar as peças", "Explorer les pièces"),
  collection: text("Prendas", "Garments", "Peças", "Pièces"),
  premiumTitle: text("VHOX Premium", "VHOX Premium", "VHOX Premium", "VHOX Premium"),
  premiumDescription: text("Otra forma de llevar el negro. Volúmenes largos, capas abiertas y color que aparece con la luz.", "Another way to wear black. Long silhouettes, open layers and colour revealed by light.", "Outra forma de vestir o preto. Volumes longos, camadas abertas e cor que aparece com a luz.", "Une autre façon de porter le noir. Des volumes longs, des superpositions ouvertes et une couleur révélée par la lumière."),
  premiumNote: text("Conceptos de campaña para una nueva dirección de prendas.", "Campaign concepts for a new garment direction.", "Conceitos de campanha para uma nova direção de peças.", "Concepts de campagne pour une nouvelle direction vestimentaire."),
  atelier: text("Negro, a la luz del día.", "Black, in daylight.", "Preto, à luz do dia.", "Le noir, à la lumière du jour."),
  courtyard: text("El color vive en las capas.", "Colour lives in the layers.", "A cor vive nas camadas.", "La couleur vit dans les superpositions."),
  enlarge: text("Ampliar imagen", "Enlarge image", "Ampliar imagem", "Agrandir l’image"),
  close: text("Cerrar imagen", "Close image", "Fechar imagem", "Fermer l’image"),
  next: text("Imagen siguiente", "Next image", "Próxima imagem", "Image suivante"),
  previous: text("Imagen anterior", "Previous image", "Imagem anterior", "Image précédente"),
  show: text("Ver", "View", "Ver", "Voir"),
  unavailable: text("No se pudo cargar esta imagen.", "This image could not be loaded.", "Não foi possível carregar esta imagem.", "Cette image n’a pas pu être chargée.")
};
const garmentStories = [
  {
    id: "jackets",
    title: text("Chaquetas", "Jackets", "Jaquetas", "Vestes"),
    description: text("Negro sobre blanco. Superficies marcadas y una silueta amplia.", "Black over white. Worn surfaces and a generous silhouette.", "Preto sobre branco. Superfícies marcadas e uma silhueta ampla.", "Du noir sur blanc. Des surfaces marquées et une silhouette ample."),
    images: [
      image("jacket-story", text("Vistas de una chaqueta negra sobre sudadera blanca, con detalles del pecho y bolsillo", "Views of a black jacket over a white hoodie, with chest and pocket details", "Vistas de uma jaqueta preta sobre moletom branco, com detalhes do peito e bolso", "Vues d’une veste noire sur un sweat blanc, avec détails de la poitrine et de la poche"), 1024, 1536),
      image("jacket-distressed", text("Chaqueta negra de aspecto desgastado sobre sudadera blanca, en percha", "Distressed-looking black jacket over a white hoodie on a hanger", "Jaqueta preta de aparência desgastada sobre moletom branco, no cabide", "Veste noire à l’aspect usé sur un sweat blanc, sur cintre"))
    ]
  },
  {
    id: "tees",
    title: text("Playeras", "T-shirts", "Camisetas", "T-shirts"),
    description: text("Violeta y cereza que se abren hacia el blanco. Caída amplia, gesto tranquilo.", "Violet and cherry fading into white. A loose silhouette, an easy stance.", "Violeta e cereja que se abrem para o branco. Caimento amplo, postura tranquila.", "Violet et cerise s’ouvrent sur le blanc. Une coupe ample, une allure tranquille."),
    images: [
      image("tee-violet", text("Playera amplia en degradado violeta y blanco, modelo de pie", "Oversized violet-to-white gradient tee on a standing model", "Camiseta ampla em degradê violeta e branco, modelo em pé", "T-shirt ample en dégradé violet et blanc, mannequin debout")),
      image("tee-burgundy", text("Playera amplia en degradado cereza y blanco, vista frontal", "Oversized cherry-to-white gradient tee, front view", "Camiseta ampla em degradê cereja e branco, vista frontal", "T-shirt ample en dégradé cerise et blanc, vue de face")),
      image("tee-violet-seated", text("Playera violeta y blanca sobre modelo sentado en una calle húmeda", "Violet and white tee on a model seated on a wet street", "Camiseta violeta e branca em modelo sentado numa rua molhada", "T-shirt violet et blanc sur un mannequin assis dans une rue humide"))
    ]
  },
  {
    id: "hoodies",
    title: text("Sudaderas", "Hoodies", "Moletons", "Sweats à capuche"),
    description: text("Gráfica oscura, capucha y proporciones sueltas. Una misma pieza en movimiento y de cerca.", "Dark graphics, a hood and loose proportions. One piece in motion and up close.", "Gráfica escura, capuz e proporções soltas. A mesma peça em movimento e de perto.", "Graphisme sombre, capuche et proportions amples. Une même pièce en mouvement et de près."),
    images: [
      image("hoodie-front", text("Sudadera gris con cierre y gráfica negra, vista frontal sobre modelo", "Grey zip hoodie with black graphics, front view on model", "Moletom cinza com zíper e gráfica preta, vista frontal no modelo", "Sweat gris zippé à motifs noirs, vue de face sur mannequin")),
      image("hoodie-back", text("Espalda y capucha de la sudadera gris con gráfica negra", "Back and hood of the grey hoodie with black graphics", "Costas e capuz do moletom cinza com gráfica preta", "Dos et capuche du sweat gris à motifs noirs")),
      image("hoodie-walking", text("Sudadera gráfica gris sobre modelo caminando", "Grey graphic hoodie on a walking model", "Moletom gráfico cinza em modelo caminhando", "Sweat gris graphique sur un mannequin en marche"))
    ]
  },
  {
    id: "racing",
    title: text("Racing", "Racing", "Racing", "Racing"),
    description: text("Paneles en contraste. Verde profundo, rojo y crema sobre una base negra.", "Contrasting panels. Deep green, red and cream against black.", "Painéis contrastantes. Verde profundo, vermelho e creme sobre uma base preta.", "Des empiècements contrastés. Vert profond, rouge et crème sur une base noire."),
    images: [
      image("racing-green", text("Chaqueta racing negra, crema y verde con acentos naranja, vista frontal", "Black, cream and green racing jacket with orange accents, front view", "Jaqueta racing preta, creme e verde com detalhes laranja, vista frontal", "Veste racing noire, crème et verte à touches orange, vue de face")),
      image("racing-red", text("Chaqueta racing negra, crema y roja, vista lateral sobre modelo", "Black, cream and red racing jacket, side view on model", "Jaqueta racing preta, creme e vermelha, vista lateral no modelo", "Veste racing noire, crème et rouge, vue de profil sur mannequin")),
      image("racing-green-street", text("Conjunto con chaqueta racing verde, crema y negra en la calle", "Street look with a green, cream and black racing jacket", "Look de rua com jaqueta racing verde, creme e preta", "Silhouette de rue avec veste racing verte, crème et noire"))
    ]
  }
];
const premiumImages = [
  image("premium-atelier", text("Concepto VHOX Premium: sobrecamisa negra y pantalón amplio junto a una ventana de taller", "VHOX Premium concept: black overshirt and wide trousers beside an atelier window", "Conceito VHOX Premium: sobrecamisa preta e calça ampla junto à janela de um ateliê", "Concept VHOX Premium : surchemise noire et pantalon ample près d’une fenêtre d’atelier"), 1536, 1024),
  image("premium-courtyard", text("Concepto VHOX Premium: abrigo oscuro sobre sudadera burdeos en un patio de concreto", "VHOX Premium concept: dark coat over a burgundy hoodie in a concrete courtyard", "Conceito VHOX Premium: casaco escuro sobre moletom bordô em um pátio de concreto", "Concept VHOX Premium : manteau sombre sur un sweat bordeaux dans une cour en béton"))
];
const copy = maisonCopy;
function trackPadding(track) {
  return parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
}
function garmentSources(image2) {
  const smallWidth = image2.width > image2.height ? 640 : Math.round(800 * image2.width / image2.height);
  return {
    src: `/garments/${image2.name}.webp`,
    srcSet: `/garments/${image2.name}-small.webp ${smallWidth}w, /garments/${image2.name}.webp ${image2.width}w`
  };
}
function MaisonHero() {
  const { locale } = useLocale();
  const alt = chromaticBlackCopy[locale].heroAlt;
  return /* @__PURE__ */ jsxs("section", { id: "overview", className: "mx-hero", "aria-labelledby": "hero-title", children: [
    /* @__PURE__ */ jsxs("picture", { className: "mx-hero__media", children: [
      /* @__PURE__ */ jsx("source", { media: "(min-width: 900px)", srcSet: "/chromatic-black/vhox-drop-001-family.jpeg", width: "1448", height: "1086" }),
      /* @__PURE__ */ jsx("img", { src: "/chromatic-black/vhox-campaign-brutalist.jpeg", width: "1122", height: "1402", alt, fetchPriority: "high", decoding: "async" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mx-hero__shade", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs("div", { className: "mx-hero__content", children: [
      /* @__PURE__ */ jsx("p", { className: "mx-hero__status", children: copy.heroStatus[locale] }),
      /* @__PURE__ */ jsxs("h1", { id: "hero-title", className: "mx-hero__title", children: [
        /* @__PURE__ */ jsx("span", { children: copy.heroTitle[locale] }),
        /* @__PURE__ */ jsx("span", { children: copy.heroTitleTwo[locale] })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mx-hero__support", children: copy.heroSupport[locale] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-hero__actions", children: [
        /* @__PURE__ */ jsx("a", { className: "mx-button mx-button--light", href: "/collections/", children: copy.heroPrimary[locale] }),
        /* @__PURE__ */ jsx("a", { className: "mx-button mx-button--ghost", href: "#inner-circle", children: copy.heroSecondary[locale] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mx-hero__caption", "aria-hidden": "true", children: copy.heroCaption[locale] }),
    /* @__PURE__ */ jsxs("a", { className: "mx-hero__scroll", href: "#figures", children: [
      copy.scroll[locale],
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true" })
    ] })
  ] });
}
function MaisonSectionTabs() {
  const { locale } = useLocale();
  const [active, setActive] = useState(maisonSections[0].id);
  useEffect(() => {
    const targets = maisonSections.map((section) => document.getElementById(section.id)).filter((element) => Boolean(element));
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const watcher = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach((target) => watcher.observe(target));
    return () => watcher.disconnect();
  }, []);
  return /* @__PURE__ */ jsx("nav", { className: "mx-tabs", "aria-label": copy.tabsLabel[locale], children: /* @__PURE__ */ jsxs("div", { className: "mx-tabs__track", children: [
    /* @__PURE__ */ jsx("span", { className: "mx-tabs__name", children: "DROP 001 · SIGNAL" }),
    maisonSections.map((section) => /* @__PURE__ */ jsx("a", { href: `#${section.id}`, "aria-current": active === section.id ? "true" : void 0, children: copy[section.key][locale] }, section.id))
  ] }) });
}
function MaisonFigures() {
  const { locale } = useLocale();
  return /* @__PURE__ */ jsxs("section", { id: "figures", className: "mx-figures", "aria-labelledby": "figures-title", children: [
    /* @__PURE__ */ jsx("h2", { id: "figures-title", className: "mx-figures__title", children: copy.figuresTitle[locale] }),
    /* @__PURE__ */ jsx("dl", { className: "mx-figures__list", children: copy.figures.map((figure) => /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("dt", { children: figure.label[locale] }),
      /* @__PURE__ */ jsx("dd", { children: figure.value })
    ] }, figure.label.en)) })
  ] });
}
function MaisonPieces() {
  const { locale } = useLocale();
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const product = products[active];
  const media = product.media[0];
  const focusTab = (index) => {
    const next = (index + products.length) % products.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  const specs = [
    { label: copy.specMaterial[locale], value: product.materials },
    { label: copy.specWeight[locale], value: product.fabricWeight },
    { label: copy.specFit[locale], value: product.fit },
    { label: copy.specRelease[locale], value: null },
    { label: copy.specPrice[locale], value: null }
  ];
  return /* @__PURE__ */ jsxs("section", { id: "pieces", className: "mx-pieces", "aria-labelledby": "pieces-title", children: [
    /* @__PURE__ */ jsxs("header", { className: "mx-head", children: [
      /* @__PURE__ */ jsx("h2", { id: "pieces-title", children: copy.piecesTitle[locale] }),
      /* @__PURE__ */ jsx("p", { children: copy.piecesIntro[locale] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mx-pieces__tabs", role: "tablist", "aria-label": copy.piecesTabs[locale], children: products.map((item, index) => /* @__PURE__ */ jsx(
      "button",
      {
        ref: (element) => {
          tabRefs.current[index] = element;
        },
        id: `mx-piece-tab-${item.id}`,
        type: "button",
        role: "tab",
        "aria-selected": index === active,
        "aria-controls": "mx-piece-panel",
        tabIndex: index === active ? 0 : -1,
        onClick: () => setActive(index),
        onKeyDown: (event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            focusTab(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            focusTab(index - 1);
          }
        },
        children: item.name
      },
      item.id
    )) }),
    /* @__PURE__ */ jsxs("div", { id: "mx-piece-panel", className: "mx-pieces__panel", role: "tabpanel", "aria-labelledby": `mx-piece-tab-${product.id}`, children: [
      /* @__PURE__ */ jsxs("figure", { className: "mx-pieces__media", children: [
        media && /* @__PURE__ */ jsx("img", { src: media.src, alt: media.alt, loading: "lazy", decoding: "async" }, media.src),
        /* @__PURE__ */ jsx("figcaption", { children: copy.heroCaption[locale] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-pieces__body", children: [
        /* @__PURE__ */ jsx("p", { className: "mx-pieces__status", children: copy.inDevelopment[locale] }),
        /* @__PURE__ */ jsx("h3", { children: product.name }),
        /* @__PURE__ */ jsx("p", { children: productDescription(product, locale) }),
        /* @__PURE__ */ jsx("dl", { className: "mx-pieces__specs", children: specs.map((spec) => /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("dt", { children: spec.label }),
          /* @__PURE__ */ jsx("dd", { children: spec.value ?? copy.pending[locale] })
        ] }, spec.label)) }),
        /* @__PURE__ */ jsxs("div", { className: "mx-pieces__actions", children: [
          /* @__PURE__ */ jsx("a", { className: "mx-button mx-button--dark", href: productPath(product), children: copy.viewPiece[locale] }),
          /* @__PURE__ */ jsxs("a", { className: "mx-link", href: "#inner-circle", children: [
            copy.privateAccess[locale],
            /* @__PURE__ */ jsx(ArrowIcon, {})
          ] })
        ] })
      ] })
    ] })
  ] });
}
const toneImages = [
  { src: "/chromatic-black/vhox-black-cherry-tee.jpeg", width: 1122, height: 1402 },
  { src: "/chromatic-black/vhox-burnt-earth-tee.jpeg", width: 1122, height: 1402 },
  { src: "/chromatic-black/vhox-midnight-violet-tee.jpeg", width: 1448, height: 1086 }
];
function MaisonChromatic() {
  const { locale } = useLocale();
  const chromatic = chromaticBlackCopy[locale];
  return /* @__PURE__ */ jsxs("section", { id: "chromatic-black", className: "mx-chromatic", "aria-labelledby": "chromatic-title", children: [
    /* @__PURE__ */ jsx("figure", { className: "mx-chromatic__lead", children: /* @__PURE__ */ jsx("img", { src: "/chromatic-black/vhox-purple-detail.jpeg", width: "1448", height: "1086", alt: chromatic.detailAlt, loading: "lazy", decoding: "async" }) }),
    /* @__PURE__ */ jsxs("div", { className: "mx-chromatic__copy", children: [
      /* @__PURE__ */ jsx("h2", { id: "chromatic-title", children: copy.chromaticTitle[locale] }),
      /* @__PURE__ */ jsx("p", { children: copy.chromaticCopy[locale] }),
      /* @__PURE__ */ jsxs("a", { className: "mx-link mx-link--light", href: "/journal/", children: [
        copy.chromaticLink[locale],
        /* @__PURE__ */ jsx(ArrowIcon, {})
      ] })
    ] }),
    /* @__PURE__ */ jsx("ul", { className: "mx-chromatic__tones", children: chromatic.studies.map((study, index) => /* @__PURE__ */ jsxs("li", { children: [
      /* @__PURE__ */ jsx("img", { src: toneImages[index].src, width: toneImages[index].width, height: toneImages[index].height, alt: "", loading: "lazy", decoding: "async" }),
      /* @__PURE__ */ jsx("h3", { children: study.name }),
      /* @__PURE__ */ jsx("p", { children: study.description })
    ] }, study.name)) })
  ] });
}
function MaisonGarments() {
  const { locale } = useLocale();
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const slides = garmentStories.flatMap((story) => story.images.map((image2) => ({ story, image: image2 })));
  const goTo = (target) => {
    const next = Math.max(0, Math.min(slides.length - 1, target));
    const track = trackRef.current;
    const slide = track?.children[next];
    if (track && slide) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: slide.offsetLeft - trackPadding(track), behavior: smooth ? "smooth" : "auto" });
    }
    setIndex(next);
  };
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children);
    const start = track.scrollLeft + trackPadding(track);
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const nearest = atEnd ? children.length - 1 : children.reduce((best, child, position) => Math.abs(child.offsetLeft - start) < Math.abs(children[best].offsetLeft - start) ? position : best, 0);
    if (nearest !== index) setIndex(nearest);
  };
  return /* @__PURE__ */ jsxs("section", { id: "garments", className: "mx-garments", "aria-labelledby": "garments-title", children: [
    /* @__PURE__ */ jsxs("header", { className: "mx-head mx-head--row", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { id: "garments-title", children: copy.garmentsTitle[locale] }),
        /* @__PURE__ */ jsx("p", { children: garmentCopy.intro[locale] })
      ] }),
      /* @__PURE__ */ jsxs("a", { className: "mx-link", href: "/collections/#garments", children: [
        copy.garmentsLink[locale],
        /* @__PURE__ */ jsx(ArrowIcon, {})
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: trackRef,
        className: "mx-garments__track",
        tabIndex: 0,
        "aria-label": copy.garmentsTitle[locale],
        onScroll,
        onKeyDown: (event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
        },
        children: slides.map(({ story, image: image2 }) => {
          const sources = garmentSources(image2);
          return /* @__PURE__ */ jsxs("figure", { className: "mx-garments__slide", children: [
            /* @__PURE__ */ jsx("img", { src: sources.src, srcSet: sources.srcSet, sizes: "(max-width: 700px) 78vw, 30vw", width: image2.width, height: image2.height, alt: image2.alt[locale], loading: "lazy", decoding: "async" }),
            /* @__PURE__ */ jsxs("figcaption", { children: [
              /* @__PURE__ */ jsx("span", { children: story.title[locale] }),
              /* @__PURE__ */ jsx("small", { children: copy.inDevelopment[locale] })
            ] })
          ] }, image2.name);
        })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "mx-garments__controls", children: [
      /* @__PURE__ */ jsxs("span", { className: "mx-garments__count", "aria-live": "polite", children: [
        index + 1,
        " / ",
        slides.length
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => goTo(index - 1), disabled: index === 0, "aria-label": copy.previous[locale], children: "←" }),
        /* @__PURE__ */ jsx("button", { type: "button", onClick: () => goTo(index + 1), disabled: index === slides.length - 1, "aria-label": copy.next[locale], children: "→" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "mx-note", children: garmentCopy.note[locale] })
  ] });
}
function MaisonPremium() {
  const { locale } = useLocale();
  const [atelier, courtyard] = premiumImages;
  const atelierSources = garmentSources(atelier);
  const courtyardSources = garmentSources(courtyard);
  return /* @__PURE__ */ jsxs("section", { id: "premium", className: "mx-premium", "aria-labelledby": "premium-title", children: [
    /* @__PURE__ */ jsx("figure", { className: "mx-premium__wide", children: /* @__PURE__ */ jsx("img", { src: atelierSources.src, srcSet: atelierSources.srcSet, sizes: "100vw", width: atelier.width, height: atelier.height, alt: atelier.alt[locale], loading: "lazy", decoding: "async" }) }),
    /* @__PURE__ */ jsxs("div", { className: "mx-premium__copy", children: [
      /* @__PURE__ */ jsx("h2", { id: "premium-title", children: garmentCopy.premiumTitle[locale] }),
      /* @__PURE__ */ jsx("p", { children: garmentCopy.premiumDescription[locale] }),
      /* @__PURE__ */ jsx("a", { className: "mx-button mx-button--dark", href: "/collections/#premium", children: copy.premiumLink[locale] }),
      /* @__PURE__ */ jsx("p", { className: "mx-note", children: garmentCopy.premiumNote[locale] })
    ] }),
    /* @__PURE__ */ jsxs("figure", { className: "mx-premium__tall", children: [
      /* @__PURE__ */ jsx("img", { src: courtyardSources.src, srcSet: courtyardSources.srcSet, sizes: "(max-width: 900px) 100vw, 40vw", width: courtyard.width, height: courtyard.height, alt: courtyard.alt[locale], loading: "lazy", decoding: "async" }),
      /* @__PURE__ */ jsx("figcaption", { children: garmentCopy.courtyard[locale] })
    ] })
  ] });
}
function MaisonNextSteps() {
  const { locale } = useLocale();
  return /* @__PURE__ */ jsxs("nav", { className: "mx-next", "aria-labelledby": "mx-next-title", children: [
    /* @__PURE__ */ jsx("h2", { id: "mx-next-title", children: copy.nextTitle[locale] }),
    /* @__PURE__ */ jsx("ul", { children: copy.nextSteps.map((step) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: step.href, children: [
      step.label[locale],
      /* @__PURE__ */ jsx(ArrowIcon, {})
    ] }) }, step.href)) })
  ] });
}
function resolveWaitlistUrl(value) {
  return null;
}
const waitlistUrl = resolveWaitlistUrl();
const waitlistIsConfigured = waitlistUrl !== null;
const siteOrigin = "https://vhoxwrld.com";
const defaultSocialImage = `${siteOrigin}/chromatic-black/vhox-og-chromatic.png`;
function normalizePath(path) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${clean}/` : "/";
}
function canonicalUrl(path) {
  return new URL(normalizePath(path), siteOrigin).toString();
}
function setMeta(selector, content) {
  document.querySelector(selector)?.setAttribute("content", content);
}
function applyPageMetadata({
  title,
  description,
  path,
  robots,
  locale = "en",
  type = "website",
  image: image2 = defaultSocialImage
}) {
  const url = canonicalUrl(path);
  document.title = title;
  document.documentElement.lang = locale;
  setMeta('meta[name="description"]', description);
  setMeta('meta[name="robots"]', robots);
  setMeta('meta[property="og:type"]', type);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', url);
  setMeta('meta[property="og:image"]', image2);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);
  setMeta('meta[name="twitter:image"]', image2);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
}
let lastPageView = "";
const viewedEntities = /* @__PURE__ */ new Set();
function initializeAnalytics() {
  return false;
}
function trackPageView(path, title) {
  if (!initializeAnalytics() || !window.gtag) return;
  const pageLocation = canonicalUrl(path);
  if (lastPageView === pageLocation) return;
  lastPageView = pageLocation;
  window.gtag("event", "page_view", { page_title: title, page_location: pageLocation, page_path: new URL(pageLocation).pathname });
}
function trackEvent(name, parameters = {}) {
  if (!initializeAnalytics() || !window.gtag) return;
  window.gtag("event", name, parameters);
}
function trackEntityView(key, name, parameters) {
  if (viewedEntities.has(key)) return;
  viewedEntities.add(key);
  trackEvent(name, parameters);
}
function useAnalyticsPage(path, title) {
  useEffect(() => {
    trackPageView(path, title);
  }, [path, title]);
}
function InnerCircle() {
  const { t } = useLocale();
  return /* @__PURE__ */ jsx("section", { id: "inner-circle", className: "inner-circle section", "aria-labelledby": "inner-circle-title", children: /* @__PURE__ */ jsxs("div", { className: "inner-circle__body", children: [
    /* @__PURE__ */ jsx("h2", { id: "inner-circle-title", "data-reveal": true, children: t("inner.title") }),
    /* @__PURE__ */ jsxs("div", { className: "inner-circle__access", "data-reveal": true, children: [
      /* @__PURE__ */ jsx("p", { children: t("inner.description") }),
      waitlistIsConfigured && waitlistUrl ? /* @__PURE__ */ jsxs("a", { className: "button button--primary inner-circle__external", href: waitlistUrl, target: "_blank", rel: "noopener noreferrer", onClick: () => trackEvent("generate_lead", { method: "approved_waitlist", content_type: "inner_circle" }), children: [
        t("inner.registerExternal"),
        " ",
        /* @__PURE__ */ jsx(ArrowIcon, {})
      ] }) : /* @__PURE__ */ jsx("p", { className: "inner-circle__pending", role: "status", children: t("inner.registrationPending") }),
      /* @__PURE__ */ jsx("p", { className: "inner-circle__note", children: t("inner.note") })
    ] })
  ] }) });
}
const fallbackShopUrl = "#collection";
function resolveShopUrl(value) {
  return fallbackShopUrl;
}
const shopUrl = resolveShopUrl();
function isExternalShopUrl(value) {
  return value.startsWith("https://");
}
const shopIsExternal = isExternalShopUrl(shopUrl);
function CartPage() {
  const { items, totalQuantity, updateQuantity, removeItem, clearCart } = useCart();
  const { locale, t } = useLocale();
  const { currency, formatFromUsd } = useCurrency();
  const lines = items.flatMap((line) => {
    const product = getProductById(line.productId);
    return product && isProductPurchasable(product) ? [{ line, product }] : [];
  });
  const allPricesConfirmed = lines.length > 0 && lines.every(({ product }) => isProductPurchasable(product));
  const subtotal = lines.reduce((total, { line, product }) => total + (product.price ?? 0) * line.quantity, 0);
  useEffect(() => {
    window.scrollTo(0, 0);
    trackEntityView("cart", "view_cart", {
      currency,
      value: subtotal,
      items: lines.map(({ line, product }) => ({ item_id: product.id, item_name: product.name, price: product.price, quantity: line.quantity }))
    });
  }, [currency, lines, subtotal]);
  return /* @__PURE__ */ jsxs("section", { className: "cart-page", "aria-labelledby": "cart-title", children: [
    /* @__PURE__ */ jsxs("header", { className: "cart-page__header", children: [
      /* @__PURE__ */ jsx("h1", { id: "cart-title", children: t("cart.title") }),
      /* @__PURE__ */ jsx("p", { children: totalQuantity === 1 ? t("cart.countOne") : t("cart.count", { count: totalQuantity }) })
    ] }),
    lines.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "cart-empty", children: [
      /* @__PURE__ */ jsx("h2", { children: t("cart.empty") }),
      /* @__PURE__ */ jsxs("a", { className: "button button--primary", href: "/collections/", children: [
        t("cart.view"),
        " ",
        /* @__PURE__ */ jsx(ArrowIcon, {})
      ] })
    ] }) : /* @__PURE__ */ jsxs("div", { className: "cart-layout", children: [
      /* @__PURE__ */ jsx("div", { className: "cart-lines", children: lines.map(({ line, product }, index) => {
        const media = product.media[0];
        return /* @__PURE__ */ jsxs("article", { className: "cart-line", children: [
          /* @__PURE__ */ jsx("a", { className: `cart-line__visual product-card__visual--${product.visual}`, href: productPath(product), children: media?.type === "image" ? /* @__PURE__ */ jsx("img", { src: media.src, alt: media.alt, style: { objectFit: media.objectFit ?? "contain", objectPosition: media.objectPosition } }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("span", { className: "product-card__geometry", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { children: t("cart.mediaPending") })
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: "cart-line__info", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              String(index + 1).padStart(2, "0"),
              " / ",
              product.code
            ] }),
            /* @__PURE__ */ jsx("h2", { children: /* @__PURE__ */ jsx("a", { href: productPath(product), children: product.name }) }),
            /* @__PURE__ */ jsx("p", { children: [line.color, line.size].filter(Boolean).join(" / ") || t("product.variantPending") }),
            /* @__PURE__ */ jsx("strong", { children: formatProductPrice(product, currency, locale, t("product.pricePending")) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "cart-line__actions", children: [
            /* @__PURE__ */ jsxs("div", { className: "quantity-control", "aria-label": `${t("product.quantity")} ${product.name}`, children: [
              /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `${t("product.decrease")} ${product.name}`, onClick: () => updateQuantity(line.key, line.quantity - 1), children: "−" }),
              /* @__PURE__ */ jsx("output", { children: line.quantity }),
              /* @__PURE__ */ jsx("button", { type: "button", "aria-label": `${t("product.increase")} ${product.name}`, onClick: () => updateQuantity(line.key, line.quantity + 1), children: "+" })
            ] }),
            /* @__PURE__ */ jsx("button", { type: "button", className: "cart-line__remove", onClick: () => {
              removeItem(line.key);
              trackEvent("remove_from_cart", { currency: product.currency, value: (product.price ?? 0) * line.quantity, items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity: line.quantity }] });
            }, children: t("cart.remove") })
          ] })
        ] }, line.key);
      }) }),
      /* @__PURE__ */ jsxs("aside", { className: "cart-summary", "aria-label": t("cart.summary"), children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "SUMMARY / ",
          String(totalQuantity).padStart(2, "0")
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { children: t("cart.subtotal") }),
          /* @__PURE__ */ jsx("strong", { children: allPricesConfirmed ? formatFromUsd(subtotal) : t("cart.pending") })
        ] }),
        allPricesConfirmed && /* @__PURE__ */ jsx("p", { children: t("product.displayCurrencyNote", { currency }) }),
        /* @__PURE__ */ jsx("p", { children: t("cart.disclaimer") }),
        shopIsExternal && allPricesConfirmed ? /* @__PURE__ */ jsxs("a", { className: "button button--primary", href: shopUrl, target: "_blank", rel: "noopener noreferrer", onClick: () => trackEvent("begin_checkout", { currency, value: subtotal, items: lines.map(({ line, product }) => ({ item_id: product.id, item_name: product.name, price: product.price, quantity: line.quantity })) }), children: [
          t("cart.continue"),
          " ",
          /* @__PURE__ */ jsx(ArrowIcon, {})
        ] }) : /* @__PURE__ */ jsx("button", { className: "button button--primary", type: "button", disabled: true, children: t("cart.unavailable") }),
        /* @__PURE__ */ jsx("button", { type: "button", className: "cart-summary__clear", onClick: clearCart, children: t("cart.clear") })
      ] })
    ] })
  ] });
}
function ProductGallery({ product }) {
  const { t } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedSource, setFailedSource] = useState(null);
  const pointerStart = useRef(null);
  const galleryRef = useRef(null);
  const lightboxTriggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const activeMedia = product.media[activeIndex];
  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [product.id]);
  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    const triggerAtOpen = lightboxTriggerRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      triggerAtOpen?.focus();
    };
  }, [lightboxOpen]);
  const move = (direction) => {
    if (product.media.length < 2) return;
    setActiveIndex((current) => (current + direction + product.media.length) % product.media.length);
  };
  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  const handlePointerMove = (event) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const image2 = galleryRef.current?.querySelector(".product-gallery__main-media");
    if (!image2) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width * 100;
    const y = (event.clientY - bounds.top) / bounds.height * 100;
    image2.style.transformOrigin = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
  };
  return /* @__PURE__ */ jsxs("div", { className: "product-gallery", "aria-label": t("product.gallery", { name: product.name }), children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: galleryRef,
        className: "product-gallery__stage",
        tabIndex: 0,
        onKeyDown: handleKeyDown,
        onPointerMove: handlePointerMove,
        onPointerDown: (event) => {
          pointerStart.current = event.clientX;
        },
        onPointerUp: (event) => {
          if (pointerStart.current === null) return;
          const distance = event.clientX - pointerStart.current;
          pointerStart.current = null;
          if (Math.abs(distance) > 44) move(distance > 0 ? -1 : 1);
        },
        children: [
          activeMedia && activeMedia.src !== failedSource ? activeMedia.type === "image" ? /* @__PURE__ */ jsx("button", { ref: lightboxTriggerRef, className: "product-gallery__lightbox-trigger", type: "button", onClick: () => setLightboxOpen(true), "aria-label": t("product.enlarge"), children: /* @__PURE__ */ jsx(
            "img",
            {
              className: "product-gallery__main-media",
              src: activeMedia.src,
              alt: activeMedia.alt,
              onError: () => setFailedSource(activeMedia.src),
              decoding: "async",
              style: { objectFit: activeMedia.objectFit ?? "contain", objectPosition: activeMedia.objectPosition }
            },
            activeMedia.src
          ) }) : /* @__PURE__ */ jsx("video", { className: "product-gallery__main-media", src: activeMedia.src, poster: activeMedia.poster, onError: () => setFailedSource(activeMedia.src), controls: true, playsInline: true, "aria-label": activeMedia.alt }, activeMedia.src) : /* @__PURE__ */ jsxs("div", { className: `product-gallery__placeholder product-card__visual--${product.visual}`, children: [
            /* @__PURE__ */ jsx("span", { className: "product-card__geometry", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { className: "product-card__garment-guide", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("span", { children: t("product.mediaPending") })
          ] }),
          product.media.length > 1 && /* @__PURE__ */ jsxs("div", { className: "product-gallery__arrows", children: [
            /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("product.previousImage"), onClick: () => move(-1), children: "←" }),
            /* @__PURE__ */ jsxs("span", { children: [
              String(activeIndex + 1).padStart(2, "0"),
              " / ",
              String(product.media.length).padStart(2, "0")
            ] }),
            /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("product.nextImage"), onClick: () => move(1), children: "→" })
          ] })
        ]
      }
    ),
    product.media.length > 1 && /* @__PURE__ */ jsx("div", { className: "product-gallery__thumbs", "aria-label": t("product.thumbnails"), children: product.media.map((media, index) => /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("product.showView", { number: index + 1 }), "aria-pressed": activeIndex === index, onClick: () => setActiveIndex(index), children: media.thumbnail || media.type === "image" ? /* @__PURE__ */ jsx("img", { src: media.thumbnail ?? media.src, alt: "", loading: "lazy" }) : /* @__PURE__ */ jsx("span", { children: String(index + 1).padStart(2, "0") }) }, media.src)) }),
    lightboxOpen && activeMedia?.type === "image" && /* @__PURE__ */ jsxs("div", { className: "product-lightbox", role: "dialog", "aria-modal": "true", "aria-label": t("product.enlargedView", { name: product.name }), onMouseDown: (event) => {
      if (event.target === event.currentTarget) setLightboxOpen(false);
    }, children: [
      /* @__PURE__ */ jsx("button", { ref: closeButtonRef, type: "button", onClick: () => setLightboxOpen(false), "aria-label": t("product.closeImage"), children: t("lookbook.close") }),
      /* @__PURE__ */ jsx("img", { src: activeMedia.src, alt: activeMedia.alt })
    ] })
  ] });
}
function ProductCard({ product, compact = false }) {
  const { locale, t } = useLocale();
  const { currency } = useCurrency();
  const { addItem } = useCart();
  const primary = product.media[0];
  const purchasable = isProductPurchasable(product);
  return /* @__PURE__ */ jsxs("article", { className: `product-card ${compact ? "product-card--compact" : ""}`, children: [
    /* @__PURE__ */ jsxs(
      "a",
      {
        className: `product-card__visual product-card__visual--${product.visual}`,
        href: productPath(product),
        "data-cursor": "VIEW",
        "aria-label": `${t("product.view")} ${product.name}`,
        onClick: () => trackEvent("select_item", { item_list_id: "vhox-drop-001-signal", item_list_name: "VHOX Drop 001: Signal", items: [{ item_id: product.id, item_name: product.name, item_category: product.category }] }),
        children: [
          primary ? /* @__PURE__ */ jsx(Fragment, { children: primary.type === "image" ? /* @__PURE__ */ jsx(
            "img",
            {
              className: "product-card__image product-card__image--primary",
              src: primary.src,
              alt: primary.alt,
              loading: "lazy",
              decoding: "async",
              style: { objectFit: primary.objectFit, objectPosition: primary.objectPosition }
            }
          ) : /* @__PURE__ */ jsx("video", { className: "product-card__image product-card__image--primary", src: primary.src, poster: primary.poster, muted: true, loop: true, playsInline: true, preload: "metadata", "aria-label": primary.alt }) }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("span", { className: "product-card__geometry", "aria-hidden": "true" }) }),
          /* @__PURE__ */ jsx("span", { className: "product-card__media-status", children: /* @__PURE__ */ jsx("span", { children: primary?.usage === "campaign-study" ? t("product.campaignStudy") : !primary ? t("product.mediaPending") : "" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "product-card__meta", children: [
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsx("a", { href: productPath(product), children: product.name }) }) }),
      /* @__PURE__ */ jsx("span", { className: "status-dot", children: purchasable ? t("product.available") : t("product.conceptStudy") })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "product-card__commerce", children: [
      /* @__PURE__ */ jsx("span", { children: formatProductPrice(product, currency, locale, t("product.pricePending")) }),
      product.compareAtPrice !== null && /* @__PURE__ */ jsx("del", { children: formatProductPrice({ ...product, price: product.compareAtPrice }, currency, locale) })
    ] }),
    !compact && /* @__PURE__ */ jsx("p", { children: productDescription(product, locale) }),
    /* @__PURE__ */ jsxs("div", { className: "product-card__actions", children: [
      /* @__PURE__ */ jsxs("a", { className: "product-card__link", href: productPath(product), "data-cursor": "VIEW", children: [
        t("product.view"),
        " ",
        /* @__PURE__ */ jsx(ArrowIcon, {})
      ] }),
      purchasable ? /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            addItem(product, { size: product.sizes[0], color: product.colors[0] });
            trackEvent("add_to_cart", { currency: product.currency, value: product.price, items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity: 1 }] });
          },
          "aria-label": `${t("product.add")} ${product.name}`,
          children: t("product.add")
        }
      ) : /* @__PURE__ */ jsx("a", { href: "/#inner-circle", "data-cursor": "ENTER", children: t("product.requestPrivateAccess") })
    ] })
  ] });
}
function RelatedProducts({ product }) {
  const { t } = useLocale();
  const related = getRelatedProducts(product);
  const [page, setPage] = useState(0);
  const pageSize = 4;
  const pageCount = Math.max(1, Math.ceil(related.length / pageSize));
  const visible = related.slice(page * pageSize, page * pageSize + pageSize);
  if (!related.length) return null;
  return /* @__PURE__ */ jsxs("section", { className: "related-products section", "aria-labelledby": "related-title", children: [
    /* @__PURE__ */ jsxs("div", { className: "related-products__header", children: [
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", { id: "related-title", children: t("related.title") }) }),
      pageCount > 1 && /* @__PURE__ */ jsxs("div", { className: "related-products__controls", "aria-label": t("related.pagination"), children: [
        /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("related.previous"), disabled: pageCount === 1, onClick: () => setPage((current) => (current - 1 + pageCount) % pageCount), children: "←" }),
        /* @__PURE__ */ jsxs("span", { children: [
          String(page + 1).padStart(2, "0"),
          " / ",
          String(pageCount).padStart(2, "0")
        ] }),
        /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("related.next"), disabled: pageCount === 1, onClick: () => setPage((current) => (current + 1) % pageCount), children: "→" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "related-products__grid", children: visible.map((item, index) => /* @__PURE__ */ jsx(ProductCard, { product: item, index, compact: true }, item.id)) })
  ] });
}
function Breadcrumbs({ items }) {
  return /* @__PURE__ */ jsx("nav", { className: "breadcrumbs", "aria-label": "Breadcrumb", children: /* @__PURE__ */ jsx("ol", { children: items.map((item, index) => /* @__PURE__ */ jsx("li", { children: item.href ? /* @__PURE__ */ jsx("a", { href: item.href, children: item.label }) : /* @__PURE__ */ jsx("span", { "aria-current": "page", children: item.label }) }, `${item.label}-${index}`)) }) });
}
const seoCopy = {
  en: {
    home: { title: "VHOX — Chromatic Black | Premium Streetwear", description: "VHOX develops premium near-black streetwear through weight, proportion and restraint. From a distance, black. Up close, VHOX.", h1: "FROM A DISTANCE, BLACK. UP CLOSE, VHOX." },
    collections: { "title": "DROP 001: SIGNAL — VHOX Collection", "description": "SIGNAL CORE TEE, NIGHT BLOOM TEE and CRYSTAL SIGNAL TEE are the planned pieces of DROP 001: SIGNAL. Campaign previews explore the direction; product imagery, specifications, price and release remain pending.", "h1": "SIGNAL." },
    journal: { title: "VHOX Journal — Material, Identity & Chromatic Black", description: "Read VHOX field notes on near-black color, garment construction, proportion and the independent identity behind Chromatic Black.", h1: "BEYOND THE SURFACE." },
    manifesto: { title: "VHOX Manifesto — An Independent Streetwear Language", description: "Discover the VHOX manifesto: a disciplined language of near-black material, exact form and identity without compromise.", h1: "DARKNESS IS A SURFACE." },
    breadcrumbHome: "Home",
    share: "Share",
    shared: "Link copied",
    copyLink: "Copy link",
    inBrief: "In brief",
    contents: "Contents",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE and CRYSTAL SIGNAL TEE are the planned pieces of DROP 001: SIGNAL. Campaign previews explore the direction; product imagery, specifications, price and release remain pending.",
    collectionCta: "ENTER THE INNER CIRCLE",
    collectionStatus: "Collection readiness",
    concept: "Study",
    status: "Status",
    pending: "Pending physical and commercial confirmation",
    faqTitle: "Collection questions",
    faq: [
      { question: "Are the SIGNAL pieces available to purchase?", answer: "Not yet. They are editorial concept studies and remain outside commerce until VHOX confirms physical samples, approved media, specifications, price and availability." },
      { question: "Are materials and sizing confirmed?", answer: "No. Materials, fit and size information are marked pending until physical validation is complete." },
      { question: "Will every study be restocked?", answer: "No restock policy has been confirmed. VHOX will publish availability and release terms only when they are approved." },
      { question: "How can I receive confirmed release information?", answer: "Use the official VHOX contact or enter the Inner Circle when approved registration is active. No date or access is promised before official confirmation." }
    ],
    journalIntro: "The Journal gathers the symbols, construction studies and decisions that shape VHOX WRLD. Only published field notes appear here; future articles remain unpublished until approved.",
    journalCta: "READ THE MANIFESTO",
    manifestoIntro: "VHOX builds an independent language through restraint: material that changes through movement, form resolved with intention and identity protected from trend cycles.",
    manifestoCta: "EXPLORE THE COLLECTION STUDIES"
  },
  es: {
    home: { title: "VHOX — Chromatic Black | Streetwear Premium", description: "VHOX desarrolla streetwear premium casi negro mediante peso, proporción y contención. From a distance, black. Up close, VHOX.", h1: "FROM A DISTANCE, BLACK. UP CLOSE, VHOX." },
    collections: { "title": "DROP 001: SIGNAL — Colección VHOX", "description": "SIGNAL CORE TEE, NIGHT BLOOM TEE y CRYSTAL SIGNAL TEE son las piezas planeadas de DROP 001: SIGNAL. La campaña explora la dirección; las fotos de producto, especificaciones, precio y lanzamiento siguen pendientes.", "h1": "SIGNAL." },
    journal: { title: "VHOX Journal — Material, Identidad y Chromatic Black", description: "Lee notas de campo VHOX sobre color casi negro, construcción, proporción e identidad independiente detrás de Chromatic Black.", h1: "MÁS ALLÁ DE LA SUPERFICIE." },
    manifesto: { title: "Manifiesto VHOX — Un Lenguaje Streetwear Independiente", description: "Descubre el manifiesto VHOX: una disciplina de material casi negro, forma exacta e identidad sin compromisos.", h1: "LA OSCURIDAD ES UNA SUPERFICIE." },
    breadcrumbHome: "Inicio",
    share: "Compartir",
    shared: "Enlace copiado",
    copyLink: "Copiar enlace",
    inBrief: "En breve",
    contents: "Contenido",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE y CRYSTAL SIGNAL TEE son las piezas planeadas de DROP 001: SIGNAL. La campaña explora la dirección; las fotos de producto, especificaciones, precio y lanzamiento siguen pendientes.",
    collectionCta: "ENTRAR AL CÍRCULO INTERNO",
    collectionStatus: "Estado de la colección",
    concept: "Estudio",
    status: "Estado",
    pending: "Pendiente de confirmación física y comercial",
    faqTitle: "Preguntas sobre la colección",
    faq: [
      { question: "¿Las piezas SIGNAL están disponibles para comprar?", answer: "Todavía no. Son estudios editoriales y permanecen fuera de venta hasta que VHOX confirme muestras físicas, medios aprobados, especificaciones, precio y disponibilidad." },
      { question: "¿Los materiales y tallas están confirmados?", answer: "No. Los materiales, el ajuste y las tallas permanecen pendientes hasta completar la validación física." },
      { question: "¿Todos los estudios tendrán reposición?", answer: "No existe una política de reposición confirmada. VHOX publicará disponibilidad y condiciones únicamente cuando estén aprobadas." },
      { question: "¿Cómo recibo información confirmada del lanzamiento?", answer: "Usa el contacto oficial de VHOX o entra al Inner Circle cuando el registro aprobado esté activo. No se promete fecha ni acceso antes de la confirmación oficial." }
    ],
    journalIntro: "El Journal reúne símbolos, estudios de construcción y decisiones que dan forma a VHOX WRLD. Solo aparecen notas publicadas; los artículos futuros permanecen fuera del sitio hasta su aprobación.",
    journalCta: "LEER EL MANIFIESTO",
    manifestoIntro: "VHOX construye un lenguaje independiente mediante contención: material que cambia con el movimiento, forma resuelta con intención e identidad protegida de los ciclos de tendencia.",
    manifestoCta: "EXPLORAR LOS ESTUDIOS DE COLECCIÓN"
  },
  pt: {
    home: { title: "VHOX — Chromatic Black | Streetwear Premium", description: "A VHOX desenvolve streetwear premium quase preto por meio de peso, proporção e contenção. From a distance, black. Up close, VHOX.", h1: "FROM A DISTANCE, BLACK. UP CLOSE, VHOX." },
    collections: { "title": "DROP 001: SIGNAL — Coleção VHOX", "description": "SIGNAL CORE TEE, NIGHT BLOOM TEE e CRYSTAL SIGNAL TEE são as peças planejadas do DROP 001: SIGNAL. A campanha explora a direção; fotos de produto, especificações, preço e lançamento seguem pendentes.", "h1": "SIGNAL." },
    journal: { title: "VHOX Journal — Material, Identidade e Chromatic Black", description: "Leia notas VHOX sobre cor quase preta, construção, proporção e a identidade independente por trás de Chromatic Black.", h1: "ALÉM DA SUPERFÍCIE." },
    manifesto: { title: "Manifesto VHOX — Uma Linguagem Streetwear Independente", description: "Conheça o manifesto VHOX: disciplina de material quase preto, forma exata e identidade sem concessões.", h1: "A ESCURIDÃO É UMA SUPERFÍCIE." },
    breadcrumbHome: "Início",
    share: "Compartilhar",
    shared: "Link copiado",
    copyLink: "Copiar link",
    inBrief: "Em resumo",
    contents: "Conteúdo",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE e CRYSTAL SIGNAL TEE são as peças planejadas do DROP 001: SIGNAL. A campanha explora a direção; fotos de produto, especificações, preço e lançamento seguem pendentes.",
    collectionCta: "ENTRAR NO CÍRCULO INTERNO",
    collectionStatus: "Estado da coleção",
    concept: "Estudo",
    status: "Estado",
    pending: "Confirmação física e comercial pendente",
    faqTitle: "Perguntas sobre a coleção",
    faq: [
      { question: "as peças SIGNAL estão disponíveis para compra?", answer: "Ainda não. São estudos editoriais e permanecem fora do comércio até a VHOX confirmar amostras físicas, mídia aprovada, especificações, preço e disponibilidade." },
      { question: "Materiais e tamanhos estão confirmados?", answer: "Não. Materiais, caimento e tamanhos permanecem pendentes até a validação física." },
      { question: "Todos os estudos terão reposição?", answer: "Nenhuma política de reposição foi confirmada. A VHOX publicará disponibilidade e termos somente após aprovação." },
      { question: "Como recebo informações confirmadas de lançamento?", answer: "Use o contato oficial VHOX ou entre no Inner Circle quando o cadastro aprovado estiver ativo. Nenhuma data ou acesso é prometido antes da confirmação oficial." }
    ],
    journalIntro: "O Journal reúne símbolos, estudos de construção e decisões que formam a VHOX WRLD. Somente notas publicadas aparecem aqui; artigos futuros permanecem inéditos até aprovação.",
    journalCta: "LER O MANIFESTO",
    manifestoIntro: "A VHOX constrói uma linguagem independente por meio da contenção: material que muda com o movimento, forma resolvida com intenção e identidade protegida dos ciclos de tendência.",
    manifestoCta: "EXPLORAR OS ESTUDOS DE COLEÇÃO"
  },
  fr: {
    home: { title: "VHOX — Chromatic Black | Streetwear Premium", description: "VHOX développe un streetwear premium presque noir par le poids, la proportion et la retenue. From a distance, black. Up close, VHOX.", h1: "FROM A DISTANCE, BLACK. UP CLOSE, VHOX." },
    collections: { "title": "DROP 001 : SIGNAL — Collection VHOX", "description": "SIGNAL CORE TEE, NIGHT BLOOM TEE et CRYSTAL SIGNAL TEE sont les pièces prévues du DROP 001 : SIGNAL. La campagne explore la direction ; photos produit, spécifications, prix et sortie restent à confirmer.", "h1": "SIGNAL." },
    journal: { title: "VHOX Journal — Matière, Identité et Chromatic Black", description: "Lisez les notes VHOX sur la couleur presque noire, la construction, la proportion et l’identité de Chromatic Black.", h1: "AU-DELÀ DE LA SURFACE." },
    manifesto: { title: "Manifeste VHOX — Un Langage Streetwear Indépendant", description: "Découvrez le manifeste VHOX : matière presque noire, forme exacte et identité sans compromis.", h1: "L’OBSCURITÉ EST UNE SURFACE." },
    breadcrumbHome: "Accueil",
    share: "Partager",
    shared: "Lien copié",
    copyLink: "Copier le lien",
    inBrief: "En bref",
    contents: "Sommaire",
    collectionIntro: "SIGNAL CORE TEE, NIGHT BLOOM TEE et CRYSTAL SIGNAL TEE sont les pièces prévues du DROP 001 : SIGNAL. La campagne explore la direction ; photos produit, spécifications, prix et sortie restent à confirmer.",
    collectionCta: "ENTRER DANS LE CERCLE PRIVÉ",
    collectionStatus: "État de la collection",
    concept: "Étude",
    status: "État",
    pending: "Confirmation physique et commerciale en attente",
    faqTitle: "Questions sur la collection",
    faq: [
      { question: "les pièces SIGNAL sont-ils disponibles à l’achat ?", answer: "Pas encore. Ce sont des études éditoriales hors commerce jusqu’à confirmation des échantillons, médias approuvés, spécifications, prix et disponibilité par VHOX." },
      { question: "Les matières et tailles sont-elles confirmées ?", answer: "Non. Les matières, la coupe et les tailles restent en attente jusqu’à la validation physique." },
      { question: "Chaque étude sera-t-elle réapprovisionnée ?", answer: "Aucune politique de réapprovisionnement n’est confirmée. VHOX publiera disponibilité et conditions uniquement après approbation." },
      { question: "Comment recevoir les informations de lancement confirmées ?", answer: "Utilisez le contact officiel VHOX ou rejoignez l’Inner Circle lorsque l’inscription approuvée sera active. Aucune date ni accès ne sont promis avant confirmation." }
    ],
    journalIntro: "Le Journal réunit les symboles, études de construction et décisions qui façonnent VHOX WRLD. Seules les notes publiées apparaissent ici ; les futurs articles restent inédits jusqu’à validation.",
    journalCta: "LIRE LE MANIFESTE",
    manifestoIntro: "VHOX construit un langage indépendant par la retenue : matière révélée par le mouvement, forme résolue avec intention et identité protégée des cycles de tendance.",
    manifestoCta: "EXPLORER LES ÉTUDES DE COLLECTION"
  }
};
async function copyText(value) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(value);
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Clipboard copy unavailable");
  } finally {
    textarea.remove();
  }
}
function ShareButton({ path, title, description }) {
  const { locale } = useLocale();
  const copy2 = seoCopy[locale];
  const [message, setMessage] = useState("");
  const url = canonicalUrl(path);
  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: description, url });
        trackEvent("share", { method: "web_share", content_type: "page", item_id: path });
        return;
      }
      await copyText(url);
      setMessage(copy2.shared);
      trackEvent("share", { method: "clipboard", content_type: "page", item_id: path });
      window.setTimeout(() => setMessage(""), 2200);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage(copy2.copyLink);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "share-control", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", onClick: share, "aria-describedby": "share-status", children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "↗" }),
      copy2.share
    ] }),
    /* @__PURE__ */ jsx("span", { id: "share-status", className: "sr-only", role: "status", "aria-live": "polite", children: message })
  ] });
}
function MobileStickyCta({ href, label, meta }) {
  return /* @__PURE__ */ jsxs("aside", { className: "mobile-sticky-cta", "aria-label": label, children: [
    meta && /* @__PURE__ */ jsx("span", { children: meta }),
    /* @__PURE__ */ jsxs("a", { href, children: [
      label,
      /* @__PURE__ */ jsx("b", { "aria-hidden": "true", children: "↗" })
    ] })
  ] });
}
`${canonicalUrl("/")}brand/vhox-logo-source.png`;
function breadcrumbSchema(items) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: canonicalUrl(item.path) })) };
}
function faqSchema(items) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
}
function StructuredData({ id, data }) {
  useEffect(() => {
    const existing = document.getElementById(id);
    const script = existing instanceof HTMLScriptElement ? existing : document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(data).replaceAll("<", "\\u003c");
    if (!existing) document.head.append(script);
    return () => script.remove();
  }, [data, id]);
  return null;
}
function ProductPage({ product }) {
  const { addItem } = useCart();
  const { locale, t } = useLocale();
  const { currency } = useCurrency();
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [announcement, setAnnouncement] = useState("");
  const description = productDescription(product, locale);
  const purchasable = isProductPurchasable(product);
  const seo = seoCopy[locale];
  useEffect(() => {
    window.scrollTo(0, 0);
    trackEntityView(`product:${product.id}`, "view_item", {
      items: [{ item_id: product.id, item_name: product.name, item_category: product.category, ...product.price !== null ? { price: product.price } : {} }]
    });
  }, [product]);
  const addToCart = () => {
    if (!purchasable) return;
    addItem(product, { quantity, size, color });
    trackEvent("add_to_cart", { currency: product.currency, value: (product.price ?? 0) * quantity, items: [{ item_id: product.id, item_name: product.name, price: product.price, quantity, item_variant: [size, color].filter(Boolean).join(" / ") }] });
    setAnnouncement(t("product.added", { name: product.name }));
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(StructuredData, { id: "vhox-product-breadcrumb-schema", data: breadcrumbSchema([{ name: seo.breadcrumbHome, path: "/" }, { name: "Collections", path: "/collections/" }, { name: product.name, path: `/collections/${product.slug}/` }]) }),
    /* @__PURE__ */ jsxs("article", { className: "product-page", "aria-labelledby": "product-title", children: [
      /* @__PURE__ */ jsxs("div", { className: "product-page__gallery-column", children: [
        /* @__PURE__ */ jsx(ProductGallery, { product }),
        product.media.some((media) => media.usage === "campaign-study") && /* @__PURE__ */ jsx("p", { className: "product-page__commerce-note", children: t("product.campaignNotice") })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "product-page__info", children: [
        /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ label: seo.breadcrumbHome, href: "/" }, { label: t("product.shop"), href: "/collections/" }, { label: product.name }] }),
        !purchasable && /* @__PURE__ */ jsx("span", { className: "concept-badge", children: t("product.conceptStudy") }),
        /* @__PURE__ */ jsx("span", { className: "product-page__category", children: product.category }),
        /* @__PURE__ */ jsx("h1", { id: "product-title", children: product.name }),
        product.subtitle && /* @__PURE__ */ jsx("p", { className: "product-page__subtitle", children: product.subtitle }),
        /* @__PURE__ */ jsxs("div", { className: "product-page__price", children: [
          /* @__PURE__ */ jsx("span", { children: formatProductPrice(product, currency, locale, t("product.pricePending")) }),
          product.compareAtPrice !== null && /* @__PURE__ */ jsx("del", { children: formatProductPrice({ ...product, price: product.compareAtPrice }, currency, locale) })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "product-page__description", children: description }),
        /* @__PURE__ */ jsx(ShareButton, { path: `/collections/${product.slug}/`, title: `${product.name} — VHOX`, description }),
        purchasable && product.colors.length > 0 && /* @__PURE__ */ jsxs("fieldset", { className: "product-options", children: [
          /* @__PURE__ */ jsxs("legend", { children: [
            t("product.color"),
            " ",
            /* @__PURE__ */ jsx("span", { children: color })
          ] }),
          /* @__PURE__ */ jsx("div", { children: product.colors.map((item) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": color === item, onClick: () => setColor(item), children: item }, item)) })
        ] }),
        purchasable && product.sizes.length > 0 && /* @__PURE__ */ jsxs("fieldset", { className: "product-options", children: [
          /* @__PURE__ */ jsxs("legend", { children: [
            t("product.size"),
            " ",
            /* @__PURE__ */ jsx("span", { children: size })
          ] }),
          /* @__PURE__ */ jsx("div", { children: product.sizes.map((item) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": size === item, onClick: () => setSize(item), children: item }, item)) })
        ] }),
        purchasable ? /* @__PURE__ */ jsxs("div", { id: "product-purchase", className: "product-purchase", children: [
          /* @__PURE__ */ jsxs("div", { className: "quantity-control", "aria-label": t("product.quantity"), children: [
            /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("product.decrease"), onClick: () => setQuantity((current) => Math.max(1, current - 1)), children: "−" }),
            /* @__PURE__ */ jsx("output", { "aria-live": "polite", children: quantity }),
            /* @__PURE__ */ jsx("button", { type: "button", "aria-label": t("product.increase"), onClick: () => setQuantity((current) => Math.min(10, current + 1)), children: "+" })
          ] }),
          /* @__PURE__ */ jsx("button", { className: "button button--primary product-purchase__add", type: "button", onClick: addToCart, children: t("product.add") })
        ] }) : /* @__PURE__ */ jsx("div", { className: "product-concept-access", children: /* @__PURE__ */ jsx("a", { className: "button button--primary", href: "/#inner-circle", children: t("product.requestPrivateAccess") }) }),
        product.price !== null && /* @__PURE__ */ jsx("p", { className: "product-page__commerce-note", children: t("product.displayCurrencyNote", { currency }) }),
        /* @__PURE__ */ jsx("p", { className: "sr-only", "aria-live": "polite", children: announcement }),
        /* @__PURE__ */ jsxs("div", { className: "product-specs", children: [
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.materials") }),
            /* @__PURE__ */ jsx("p", { children: product.materials ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.features") }),
            /* @__PURE__ */ jsx("p", { children: product.features.join(" / ") || t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.fit") }),
            /* @__PURE__ */ jsx("p", { children: product.fit ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.care") }),
            /* @__PURE__ */ jsx("p", { children: product.care ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.shipping") }),
            /* @__PURE__ */ jsx("p", { children: product.shipping ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.returns") }),
            /* @__PURE__ */ jsx("p", { children: product.returns ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.weight") }),
            /* @__PURE__ */ jsx("p", { children: product.fabricWeight ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.sizeGuide") }),
            /* @__PURE__ */ jsx("p", { children: product.sizeGuide ?? t("product.infoPending") })
          ] }),
          /* @__PURE__ */ jsxs("details", { children: [
            /* @__PURE__ */ jsx("summary", { children: t("product.technique") }),
            /* @__PURE__ */ jsx("p", { children: product.construction ?? t("product.infoPending") })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(RelatedProducts, { product }),
    /* @__PURE__ */ jsx(
      MobileStickyCta,
      {
        href: purchasable ? "#product-purchase" : "/#inner-circle",
        label: purchasable ? t("product.add") : t("product.requestPrivateAccess"),
        meta: purchasable ? formatProductPrice(product, currency, locale, t("product.pricePending")) : "SIGNAL"
      }
    )
  ] });
}
function NotFoundPage() {
  const { t } = useLocale();
  return /* @__PURE__ */ jsxs("section", { className: "not-found-page", "aria-labelledby": "not-found-title", children: [
    /* @__PURE__ */ jsx(BrandMark, {}),
    /* @__PURE__ */ jsx("span", { children: t("notFound.label") }),
    /* @__PURE__ */ jsx("h1", { id: "not-found-title", children: "404." }),
    /* @__PURE__ */ jsx("a", { className: "button", href: "/", children: t("notFound.back") })
  ] });
}
const editorialCopy = {
  es: {
    selection: "La primera selección.",
    preview: "Tres piezas en desarrollo. Imágenes de campaña; producto final, precio y fecha por confirmar.",
    explore: "Ver la colección",
    studyTitle: "El negro, de cerca.",
    studyDescription: "Violeta, cereza y tierra. Tres aproximaciones al color que da forma al universo Chromatic Black.",
    detailTitle: "Superficie. Silueta. Detalle.",
    detailDescription: "Un estudio visual del volumen amplio y la marca tonal. El detalle se observa en la imagen; la composición y el acabado del producto final siguen por confirmar.",
    detailNote: "Estudio de campaña. No es una muestra de producción.",
    identity: "VHOX explora la relación entre prenda e identidad. Una silueta amplia, una paleta contenida y espacio para quien la lleva.",
    identityLink: "Leer el manifiesto"
  },
  en: {
    selection: "The first selection.",
    preview: "Three pieces in development. Campaign imagery; final products, prices and release date to be confirmed.",
    explore: "View the collection",
    studyTitle: "Black, up close.",
    studyDescription: "Violet, cherry and earth. Three approaches to color shaping the Chromatic Black world.",
    detailTitle: "Surface. Silhouette. Detail.",
    detailDescription: "A visual study of generous volume and a tonal mark. The detail is visible in the image; final product composition and finish remain to be confirmed.",
    detailNote: "Campaign study. Not a production sample.",
    identity: "VHOX explores the relationship between clothing and identity. A generous silhouette, a restrained palette and room for the person wearing it.",
    identityLink: "Read the manifesto"
  },
  pt: {
    selection: "A primeira seleção.",
    preview: "Três peças em desenvolvimento. Imagens de campanha; produtos finais, preços e data por confirmar.",
    explore: "Ver a coleção",
    studyTitle: "O preto, de perto.",
    studyDescription: "Violeta, cereja e terra. Três abordagens à cor que dá forma ao universo Chromatic Black.",
    detailTitle: "Superfície. Silhueta. Detalhe.",
    detailDescription: "Um estudo visual do volume amplo e da marca tonal. O detalhe é visível na imagem; a composição e o acabamento do produto final ainda serão confirmados.",
    detailNote: "Estudo de campanha. Não é uma amostra de produção.",
    identity: "A VHOX explora a relação entre roupa e identidade. Uma silhueta ampla, uma paleta contida e espaço para quem a veste.",
    identityLink: "Ler o manifesto"
  },
  fr: {
    selection: "La première sélection.",
    preview: "Trois pièces en développement. Visuels de campagne ; produits définitifs, prix et date à confirmer.",
    explore: "Voir la collection",
    studyTitle: "Le noir, de près.",
    studyDescription: "Violet, cerise et terre. Trois approches de la couleur qui façonnent l’univers Chromatic Black.",
    detailTitle: "Surface. Silhouette. Détail.",
    detailDescription: "Une étude visuelle du volume ample et de la marque tonale. Le détail apparaît dans l’image ; la composition et la finition du produit définitif restent à confirmer.",
    detailNote: "Étude de campagne. Ce n’est pas un échantillon de production.",
    identity: "VHOX explore la relation entre vêtement et identité. Une silhouette ample, une palette retenue et une place pour la personne qui la porte.",
    identityLink: "Lire le manifeste"
  }
};
function EditorialGallery({ images, title }) {
  const { locale } = useLocale();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [failedSource, setFailedSource] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const media = images[active];
  const move = (direction) => setActive((current) => (current + direction + images.length) % images.length);
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [open]);
  if (!media) return null;
  const picture = (expanded = false) => failedSource === media.name ? /* @__PURE__ */ jsx("p", { role: "status", children: garmentCopy.unavailable[locale] }) : /* @__PURE__ */ jsx(
    "img",
    {
      src: `/garments/${media.name}.webp`,
      srcSet: expanded ? void 0 : `/garments/${media.name}-small.webp ${media.width > media.height ? 640 : Math.round(800 * media.width / media.height)}w, /garments/${media.name}.webp ${media.width}w`,
      sizes: expanded ? void 0 : "(max-width: 700px) calc(100vw - 40px), 46vw",
      width: media.width,
      height: media.height,
      alt: media.alt[locale],
      loading: expanded ? "eager" : "lazy",
      decoding: "async",
      onError: () => setFailedSource(media.name)
    }
  );
  return /* @__PURE__ */ jsxs("div", { className: "garment-gallery", children: [
    /* @__PURE__ */ jsxs("button", { className: "garment-gallery__stage", ref: triggerRef, type: "button", onClick: () => setOpen(true), "aria-label": `${garmentCopy.enlarge[locale]}: ${title}`, children: [
      picture(),
      /* @__PURE__ */ jsx("span", { className: "garment-gallery__enlarge", "aria-hidden": "true", children: "↗" })
    ] }),
    images.length > 1 && /* @__PURE__ */ jsx("div", { className: "garment-gallery__views", "aria-label": title, children: images.map((item, index) => /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": index === active, "aria-label": `${garmentCopy.show[locale]}: ${item.alt[locale]}`, onClick: () => setActive(index), children: /* @__PURE__ */ jsx("img", { src: `/garments/${item.name}-thumb.webp`, alt: "", width: item.width, height: item.height, loading: "lazy" }) }, item.name)) }),
    /* @__PURE__ */ jsx("dialog", { ref: dialogRef, className: "garment-lightbox", "aria-label": title, onClose: () => setOpen(false), onCancel: () => setOpen(false), onKeyDown: (event) => {
      if (event.key === "Tab") {
        const buttons = event.currentTarget.querySelectorAll("button");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
    }, onClick: (event) => {
      if (event.target === event.currentTarget) setOpen(false);
    }, children: open && /* @__PURE__ */ jsxs("div", { className: "garment-lightbox__body", children: [
      /* @__PURE__ */ jsxs("button", { ref: closeRef, className: "garment-lightbox__close", type: "button", onClick: () => setOpen(false), children: [
        garmentCopy.close[locale],
        " ×"
      ] }),
      picture(true),
      /* @__PURE__ */ jsxs("div", { className: "garment-lightbox__caption", children: [
        images.length > 1 && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": garmentCopy.previous[locale], onClick: () => move(-1), children: "←" }),
        /* @__PURE__ */ jsx("p", { "aria-live": "polite", children: media.alt[locale] }),
        images.length > 1 && /* @__PURE__ */ jsx("button", { type: "button", "aria-label": garmentCopy.next[locale], onClick: () => move(1), children: "→" })
      ] })
    ] }) })
  ] });
}
function GarmentEditorials({ preview = false }) {
  const { locale } = useLocale();
  return /* @__PURE__ */ jsxs("section", { id: "garments", className: `garment-edit${preview ? " garment-edit--preview" : ""}`, "aria-labelledby": "garments-title", children: [
    /* @__PURE__ */ jsxs("header", { className: "garment-edit__heading", children: [
      /* @__PURE__ */ jsx("h2", { id: "garments-title", children: garmentCopy.title[locale] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { children: garmentCopy.intro[locale] }),
        preview && /* @__PURE__ */ jsxs("a", { className: "editorial-link", href: "/collections/#garments", children: [
          garmentCopy.explore[locale],
          /* @__PURE__ */ jsx(ArrowIcon, {})
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "garment-edit__grid", children: (preview ? [garmentStories[0], garmentStories[3]] : garmentStories).map((story) => /* @__PURE__ */ jsxs("article", { className: `garment-story garment-story--${story.id}`, children: [
      /* @__PURE__ */ jsx(EditorialGallery, { images: preview ? [story.images[0]] : story.images, title: story.title[locale] }),
      /* @__PURE__ */ jsx("h3", { children: story.title[locale] }),
      /* @__PURE__ */ jsx("p", { children: story.description[locale] })
    ] }, story.id)) }),
    /* @__PURE__ */ jsx("p", { className: "garment-edit__note", children: garmentCopy.note[locale] })
  ] });
}
function PremiumEditorial() {
  const { locale } = useLocale();
  return /* @__PURE__ */ jsxs("section", { id: "premium", className: "premium-edit", "aria-labelledby": "premium-title", children: [
    /* @__PURE__ */ jsxs("header", { children: [
      /* @__PURE__ */ jsx("h2", { id: "premium-title", children: garmentCopy.premiumTitle[locale] }),
      /* @__PURE__ */ jsx("p", { children: garmentCopy.premiumDescription[locale] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "premium-edit__images", children: [
      /* @__PURE__ */ jsxs("figure", { children: [
        /* @__PURE__ */ jsx(EditorialGallery, { images: [premiumImages[0]], title: garmentCopy.atelier[locale] }),
        /* @__PURE__ */ jsx("figcaption", { children: garmentCopy.atelier[locale] })
      ] }),
      /* @__PURE__ */ jsxs("figure", { children: [
        /* @__PURE__ */ jsx(EditorialGallery, { images: [premiumImages[1]], title: garmentCopy.courtyard[locale] }),
        /* @__PURE__ */ jsx("figcaption", { children: garmentCopy.courtyard[locale] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "garment-edit__note", children: garmentCopy.premiumNote[locale] })
  ] });
}
function CollectionsPage() {
  const { locale } = useLocale();
  const copy2 = seoCopy[locale];
  const editorial = editorialCopy[locale];
  const itemListSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema([{ name: copy2.breadcrumbHome, path: "/" }, { name: "DROP 001: SIGNAL", path: "/collections/" }]),
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl("/collections/")}#collection`,
        name: "VHOX DROP 001: SIGNAL",
        description: "From a distance, black. Up close, VHOX. Preview DROP 001: SIGNAL before product details, price and availability are confirmed.",
        url: canonicalUrl("/collections/"),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: canonicalUrl(`/collections/${product.slug}/`)
          }))
        }
      }
    ]
  }), [copy2]);
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    trackEntityView("collections:drop-001-signal", "view_item_list", {
      item_list_id: "vhox-drop-001-signal",
      item_list_name: "VHOX Drop 001: Signal",
      items: products.map((product) => ({ item_id: product.id, item_name: product.name, item_category: product.category }))
    });
  }, []);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(StructuredData, { id: "vhox-collections-schema", data: itemListSchema }),
    /* @__PURE__ */ jsx(StructuredData, { id: "vhox-collection-faq", data: faqSchema(copy2.faq) }),
    /* @__PURE__ */ jsxs("article", { className: "seo-page seo-page--collections", children: [
      /* @__PURE__ */ jsxs("header", { className: "seo-page__hero", children: [
        /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ label: copy2.breadcrumbHome, href: "/" }, { label: garmentCopy.collection[locale] }] }),
        /* @__PURE__ */ jsx("h1", { children: "SIGNAL" }),
        /* @__PURE__ */ jsxs("div", { className: "seo-page__intro", children: [
          /* @__PURE__ */ jsx("p", { children: "From a distance, black. Up close, VHOX." }),
          /* @__PURE__ */ jsx("p", { children: editorial.preview }),
          /* @__PURE__ */ jsxs("a", { className: "text-link seo-inline-cta", href: "/#inner-circle", children: [
            copy2.collectionCta,
            " ",
            /* @__PURE__ */ jsx(ArrowIcon, {})
          ] }),
          /* @__PURE__ */ jsx(ShareButton, { path: "/collections/", title: "VHOX DROP 001: SIGNAL", description: "From a distance, black. Up close, VHOX." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "garment-jump-links", "aria-label": garmentCopy.collection[locale], children: [
        /* @__PURE__ */ jsx("a", { href: "#collection-studies-title", children: "SIGNAL" }),
        /* @__PURE__ */ jsx("a", { href: "#garments", children: garmentCopy.collection[locale] }),
        /* @__PURE__ */ jsx("a", { href: "#premium", children: "VHOX Premium" })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "seo-collection", "aria-labelledby": "collection-studies-title", children: [
        /* @__PURE__ */ jsx("h2", { id: "collection-studies-title", className: "sr-only", children: editorial.selection }),
        /* @__PURE__ */ jsx("div", { className: "collection__grid", children: products.map((product, index) => /* @__PURE__ */ jsx(ProductCard, { product, index, compact: true }, product.id)) })
      ] }),
      /* @__PURE__ */ jsx(GarmentEditorials, {}),
      /* @__PURE__ */ jsx(PremiumEditorial, {}),
      /* @__PURE__ */ jsxs("section", { className: "seo-status", "aria-labelledby": "collection-status-title", children: [
        /* @__PURE__ */ jsx("header", { className: "seo-section-heading", children: /* @__PURE__ */ jsx("h2", { id: "collection-status-title", children: copy2.collectionStatus }) }),
        /* @__PURE__ */ jsx("div", { className: "responsive-table", role: "region", "aria-label": copy2.collectionStatus, tabIndex: 0, children: /* @__PURE__ */ jsxs("table", { children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { scope: "col", children: copy2.concept }),
            /* @__PURE__ */ jsx("th", { scope: "col", children: copy2.status })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: products.map((product) => /* @__PURE__ */ jsxs("tr", { children: [
            /* @__PURE__ */ jsx("th", { scope: "row", children: product.name }),
            /* @__PURE__ */ jsx("td", { children: copy2.pending })
          ] }, product.id)) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "seo-faq", "aria-labelledby": "collection-faq-title", children: [
        /* @__PURE__ */ jsx("h2", { id: "collection-faq-title", children: copy2.faqTitle }),
        copy2.faq.map(({ question, answer }) => /* @__PURE__ */ jsxs("details", { children: [
          /* @__PURE__ */ jsx("summary", { children: /* @__PURE__ */ jsx("b", { children: question }) }),
          /* @__PURE__ */ jsx("p", { children: answer })
        ] }, question))
      ] })
    ] }),
    /* @__PURE__ */ jsx(MobileStickyCta, { href: "/#inner-circle", label: copy2.collectionCta, meta: "SIGNAL" })
  ] });
}
const legacyChapters = [
  {
    id: "bat",
    index: "01",
    title: "BAT",
    edition: "VHX-D001-01",
    copyKey: "drop.batCopy",
    path: "/collections/bat/"
  },
  {
    id: "rose",
    index: "02",
    title: "ROSE",
    edition: "VHX-D001-02",
    copyKey: "drop.roseCopy",
    path: "/collections/rose/"
  },
  {
    id: "void",
    index: "03",
    title: "VOID",
    edition: "VHX-D001-03",
    copyKey: "drop.voidCopy",
    path: "/collections/void/"
  }
];
products.map((product, index) => ({
  id: product.id,
  index: String(index + 1).padStart(2, "0"),
  title: product.name,
  edition: "DROP 001 / SIGNAL",
  copyKey: legacyChapters[index].copyKey,
  path: `/collections/${product.slug}/`
}));
const journalEntries = [
  {
    id: "origin",
    index: "01",
    titleKey: "journal.origin",
    copyKey: "journal.originCopy",
    href: "#manifesto"
  },
  {
    id: "drop",
    index: "02",
    titleKey: "journal.drop",
    copyKey: "journal.dropCopy",
    href: "#drop-001"
  },
  {
    id: "world",
    index: "03",
    titleKey: "journal.world",
    copyKey: "journal.worldCopy",
    href: "#vhox-world"
  }
];
const paths = ["/manifesto/", "/collections/", "/#campaign"];
function JournalPage() {
  const { locale, t } = useLocale();
  const copy2 = seoCopy[locale];
  return /* @__PURE__ */ jsxs("article", { className: "seo-page seo-page--journal", children: [
    /* @__PURE__ */ jsx(StructuredData, { id: "vhox-journal-breadcrumb-schema", data: breadcrumbSchema([{ name: copy2.breadcrumbHome, path: "/" }, { name: "Journal", path: "/journal/" }]) }),
    /* @__PURE__ */ jsxs("header", { className: "seo-page__hero", children: [
      /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ label: copy2.breadcrumbHome, href: "/" }, { label: "Journal" }] }),
      /* @__PURE__ */ jsx("h1", { children: copy2.journal.h1 }),
      /* @__PURE__ */ jsxs("div", { className: "seo-page__intro", children: [
        /* @__PURE__ */ jsx("p", { children: copy2.journalIntro }),
        /* @__PURE__ */ jsxs("a", { className: "text-link seo-inline-cta", href: "/manifesto/", children: [
          copy2.journalCta,
          " ",
          /* @__PURE__ */ jsx(ArrowIcon, {})
        ] }),
        /* @__PURE__ */ jsx(ShareButton, { path: "/journal/", title: copy2.journal.title, description: copy2.journal.description })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "seo-journal-grid", "aria-labelledby": "published-notes-title", children: [
      /* @__PURE__ */ jsx("header", { className: "seo-section-heading", children: /* @__PURE__ */ jsx("h2", { id: "published-notes-title", children: "BEYOND THE SURFACE." }) }),
      /* @__PURE__ */ jsx("div", { className: "journal__grid", children: journalEntries.map((entry, index) => /* @__PURE__ */ jsx("article", { className: `journal-card journal-card--${entry.id}`, children: /* @__PURE__ */ jsxs("a", { href: paths[index], children: [
        /* @__PURE__ */ jsxs("div", { className: "journal-card__visual", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx("span", {}),
          entry.id === "origin" && /* @__PURE__ */ jsx("img", { src: "/chromatic-black/vhox-purple-detail.jpeg", alt: "", loading: "lazy", decoding: "async" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "journal-card__meta", children: [
          /* @__PURE__ */ jsx("h3", { children: t(entry.titleKey) }),
          /* @__PURE__ */ jsx("p", { children: t(entry.copyKey) }),
          /* @__PURE__ */ jsxs("b", { children: [
            t("journal.read"),
            " ",
            /* @__PURE__ */ jsx(ArrowIcon, {})
          ] })
        ] })
      ] }) }, entry.id)) })
    ] })
  ] });
}
function ManifestoPage() {
  const { locale, t } = useLocale();
  const copy2 = seoCopy[locale];
  const sections = [
    { id: "hidden-material", title: t("house.hiddenTitle"), body: t("house.hiddenCopy") },
    { id: "exact-form", title: t("house.exactTitle"), body: t("house.exactCopy") },
    { id: "private-discipline", title: t("house.privateTitle"), body: t("house.privateCopy") }
  ];
  const schemas = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema([{ name: copy2.breadcrumbHome, path: "/" }, { name: "Manifesto", path: "/manifesto/" }]),
      { "@type": "Article", "@id": `${canonicalUrl("/manifesto/")}#article`, headline: copy2.manifesto.h1, description: copy2.manifesto.description, url: canonicalUrl("/manifesto/"), author: { "@type": "Organization", name: "VHOX" }, publisher: { "@type": "Organization", name: "VHOX", logo: { "@type": "ImageObject", url: canonicalUrl("/brand/vhox-logo-source.png") } }, inLanguage: locale }
    ]
  };
  return /* @__PURE__ */ jsxs("article", { className: "seo-page seo-page--manifesto", children: [
    /* @__PURE__ */ jsx(StructuredData, { id: "vhox-manifesto-schema", data: schemas }),
    /* @__PURE__ */ jsxs("header", { className: "seo-page__hero", children: [
      /* @__PURE__ */ jsx(Breadcrumbs, { items: [{ label: copy2.breadcrumbHome, href: "/" }, { label: "Manifesto" }] }),
      /* @__PURE__ */ jsx("h1", { children: copy2.manifesto.h1 }),
      /* @__PURE__ */ jsxs("div", { className: "seo-page__intro", children: [
        /* @__PURE__ */ jsx("p", { children: copy2.manifestoIntro }),
        /* @__PURE__ */ jsxs("a", { className: "text-link seo-inline-cta", href: "/collections/", children: [
          copy2.manifestoCta,
          " ",
          /* @__PURE__ */ jsx(ArrowIcon, {})
        ] }),
        /* @__PURE__ */ jsx(ShareButton, { path: "/manifesto/", title: copy2.manifesto.title, description: copy2.manifesto.description })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "key-takeaways", "aria-labelledby": "takeaways-title", children: [
      /* @__PURE__ */ jsx("h2", { id: "takeaways-title", children: copy2.inBrief }),
      /* @__PURE__ */ jsx("ul", { children: sections.map((section) => /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("strong", { children: section.title }),
        /* @__PURE__ */ jsx("span", { children: section.body })
      ] }, section.id)) })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "article-toc", "aria-labelledby": "contents-title", children: [
      /* @__PURE__ */ jsx("h2", { id: "contents-title", children: copy2.contents }),
      /* @__PURE__ */ jsx("ol", { children: sections.map((section) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: `#${section.id}`, children: section.title }) }, section.id)) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "manifesto-article", children: sections.map((section) => /* @__PURE__ */ jsxs("section", { id: section.id, "aria-labelledby": `${section.id}-title`, children: [
      /* @__PURE__ */ jsx("h2", { id: `${section.id}-title`, children: section.title }),
      /* @__PURE__ */ jsx("p", { children: section.body })
    ] }, section.id)) })
  ] });
}
function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return { type: "home" };
  if (path === "/cart") return { type: "cart" };
  if (path === "/collections") return { type: "collections" };
  if (path === "/journal") return { type: "journal" };
  if (path === "/manifesto") return { type: "manifesto" };
  const match = path.match(/^\/(?:collections|product)\/([^/]+)$/);
  if (match) {
    try {
      return { type: "product", slug: decodeURIComponent(match[1]) };
    } catch {
      return { type: "not-found" };
    }
  }
  return { type: "not-found" };
}
function App() {
  const { t, locale } = useLocale();
  const route = getRoute();
  const isHome = route.type === "home";
  const routeSlug = route.type === "product" ? route.slug : "";
  const routedProduct = route.type === "product" ? getProductBySlug(route.slug) : void 0;
  const copy2 = seoCopy[locale];
  const analyticsPath = route.type === "home" ? "/" : route.type === "product" ? `/collections/${route.slug}/` : route.type === "not-found" ? window.location.pathname : `/${route.type}/`;
  const analyticsTitle = route.type === "home" ? copy2.home.title : route.type === "collections" ? copy2.collections.title : route.type === "journal" ? copy2.journal.title : route.type === "manifesto" ? copy2.manifesto.title : route.type === "cart" ? `${t("cart.title")} — VHOX` : routedProduct ? `${routedProduct.name} — VHOX` : "404 — VHOX";
  const productMetaTitle = routedProduct ? `${routedProduct.name} — VHOX / ${t("product.conceptStudy")}` : "";
  useAnalyticsPage(analyticsPath, analyticsTitle);
  useEffect(() => {
    if (route.type === "home") {
      applyPageMetadata({ ...copy2.home, path: "/", robots: "index, follow", locale });
      return;
    }
    if (route.type === "collections" || route.type === "journal" || route.type === "manifesto") {
      applyPageMetadata({ ...copy2[route.type], path: `/${route.type}/`, robots: "index, follow", locale, type: route.type === "manifesto" ? "article" : "website" });
      return;
    }
    if (route.type === "cart") {
      applyPageMetadata({ title: `${t("cart.title")} — VHOX`, description: t("meta.cartDescription"), path: "/cart/", robots: "noindex, follow", locale });
      return;
    }
    if (route.type === "product" && routedProduct) {
      applyPageMetadata({
        title: productMetaTitle,
        description: productDescription(routedProduct, locale),
        path: `/collections/${routedProduct.slug}/`,
        robots: "noindex, follow",
        locale
      });
      return;
    }
    applyPageMetadata({ title: "404 — VHOX", description: t("meta.notFoundDescription"), path: window.location.pathname, robots: "noindex, follow", locale });
  }, [copy2, locale, productMetaTitle, route.type, routeSlug, routedProduct, t]);
  return /* @__PURE__ */ jsxs("div", { className: `site-shell site-shell--${route.type}`, children: [
    /* @__PURE__ */ jsx(MaisonHeader, { overlay: isHome }),
    /* @__PURE__ */ jsxs("main", { id: "main-content", children: [
      route.type === "home" && /* @__PURE__ */ jsx(HomePage, {}),
      route.type === "cart" && /* @__PURE__ */ jsx(CartPage, {}),
      route.type === "collections" && /* @__PURE__ */ jsx(CollectionsPage, {}),
      route.type === "journal" && /* @__PURE__ */ jsx(JournalPage, {}),
      route.type === "manifesto" && /* @__PURE__ */ jsx(ManifestoPage, {}),
      route.type === "product" && (routedProduct ? /* @__PURE__ */ jsx(ProductPage, { product: routedProduct }) : /* @__PURE__ */ jsx(NotFoundPage, {})),
      route.type === "not-found" && /* @__PURE__ */ jsx(NotFoundPage, {})
    ] }),
    /* @__PURE__ */ jsx(MaisonFooter, {})
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxs("div", { className: "mx", children: [
    /* @__PURE__ */ jsx(MaisonHero, {}),
    /* @__PURE__ */ jsx(MaisonSectionTabs, {}),
    /* @__PURE__ */ jsx(MaisonFigures, {}),
    /* @__PURE__ */ jsx(MaisonPieces, {}),
    /* @__PURE__ */ jsx(MaisonChromatic, {}),
    /* @__PURE__ */ jsx(MaisonGarments, {}),
    /* @__PURE__ */ jsx(MaisonPremium, {}),
    /* @__PURE__ */ jsx(InnerCircle, {}),
    /* @__PURE__ */ jsx(MaisonNextSteps, {})
  ] });
}
const cartStorageKey = "vhox-cart-v1";
const maximumCartQuantity = 10;
function createCartLineKey(productId, size = "", color = "") {
  return [productId, size, color].join("::");
}
function clampCartQuantity(value) {
  return Math.max(1, Math.min(maximumCartQuantity, Math.round(value)));
}
function sanitizeStoredCart(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((line) => {
    if (!line || typeof line !== "object") return [];
    const candidate = line;
    if (typeof candidate.productId !== "string") return [];
    const product = getProductById(candidate.productId);
    if (!product || !isProductPurchasable(product)) return [];
    const size = typeof candidate.size === "string" && product.sizes.includes(candidate.size) ? candidate.size : "";
    const color = typeof candidate.color === "string" && product.colors.includes(candidate.color) ? candidate.color : "";
    if (!size || !color) return [];
    const quantity = typeof candidate.quantity === "number" ? clampCartQuantity(candidate.quantity) : 1;
    return [{
      key: createCartLineKey(product.id, size, color),
      productId: product.id,
      quantity,
      size,
      color
    }];
  });
}
function parseStoredCart(serialized) {
  try {
    return sanitizeStoredCart(JSON.parse(serialized ?? "[]"));
  } catch {
    return [];
  }
}
function readStoredCart() {
  try {
    return parseStoredCart(localStorage.getItem(cartStorageKey));
  } catch {
    return [];
  }
}
function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [pulseToken, setPulseToken] = useState(0);
  useEffect(() => {
    try {
      localStorage.setItem(cartStorageKey, JSON.stringify(items));
    } catch {
    }
  }, [items]);
  const value = useMemo(() => ({
    items,
    totalQuantity: items.reduce((total, item) => total + item.quantity, 0),
    pulseToken,
    addItem(product, options = {}) {
      if (!isProductPurchasable(product)) return;
      const size = options.size ?? "";
      const color = options.color ?? "";
      if (!product.sizes.includes(size) || !product.colors.includes(color)) return;
      const quantity = clampCartQuantity(options.quantity ?? 1);
      const key = createCartLineKey(product.id, size, color);
      setItems((current) => {
        const existing = current.find((item) => item.key === key);
        if (!existing) return [...current, { key, productId: product.id, quantity, size, color }];
        return current.map((item) => item.key === key ? { ...item, quantity: clampCartQuantity(item.quantity + quantity) } : item);
      });
      setPulseToken((current) => current + 1);
    },
    updateQuantity(key, quantity) {
      setItems((current) => current.map((item) => item.key === key ? { ...item, quantity: clampCartQuantity(quantity) } : item));
    },
    removeItem(key) {
      setItems((current) => current.filter((item) => item.key !== key));
    },
    clearCart() {
      setItems([]);
    }
  }), [items, pulseToken]);
  return /* @__PURE__ */ jsx(CartContext.Provider, { value, children });
}
const storageKey = "vhox-currency-v1";
function readInitialCurrency() {
  let timeZone = "";
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
  }
  try {
    return resolveInitialCurrency(localStorage.getItem(storageKey), navigator.languages, timeZone);
  } catch {
    return resolveInitialCurrency(null, navigator.languages, timeZone);
  }
}
function CurrencyProvider({ children }) {
  const { locale } = useLocale();
  const [currency, setCurrency] = useState(readInitialCurrency);
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, currency);
    } catch {
    }
  }, [currency]);
  const value = useMemo(() => ({
    currency,
    setCurrency,
    formatFromUsd: (amount) => formatCurrency(amount, currency, locale)
  }), [currency, locale]);
  return /* @__PURE__ */ jsx(CurrencyContext.Provider, { value, children });
}
function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(readInitialLocale);
  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(localeStorageKey, locale);
    } catch {
    }
  }, [locale]);
  const value = useMemo(() => ({
    locale,
    setLocale,
    t: (key, variables) => translate(locale, key, variables)
  }), [locale]);
  return /* @__PURE__ */ jsx(LocaleContext.Provider, { value, children });
}
function AppRoot() {
  return /* @__PURE__ */ jsx(StrictMode, { children: /* @__PURE__ */ jsx(LocaleProvider, { children: /* @__PURE__ */ jsx(CurrencyProvider, { children: /* @__PURE__ */ jsx(CartProvider, { children: /* @__PURE__ */ jsx(App, {}) }) }) }) });
}
function render() {
  return renderToString(/* @__PURE__ */ jsx(AppRoot, {}));
}
export {
  render
};
