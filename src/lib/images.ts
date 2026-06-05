// ============================================================
//  CONFIGURATION CENTRALE DES IMAGES — ÉLÉGANCE LINGERIE
// ============================================================
//
//  POUR REMPLACER LES PHOTOS PAR CELLES DE LA BOUTIQUE :
//
//  Option A — Photos locales (recommandé en production)
//    1. Uploadez vos photos dans /public/images/produits/
//    2. Remplacez le champ `src` par le chemin local :
//       src: '/images/produits/balconnet-bordeaux-face.jpg'
//
//  Option B — CDN externe (Sanity, Cloudinary, AWS S3…)
//    Remplacez simplement les URLs par vos URLs CDN.
//    next.config.mjs → ajoutez votre domaine CDN dans remotePatterns.
//
//  Les champs `alt` doivent être mis à jour avec les vrais
//  noms de produits pour le SEO et l'accessibilité.
//
//  Photos actuelles : Unsplash (licence libre, usage commercial ✓)
//  https://unsplash.com/license
// ============================================================

export interface SiteImage {
  src: string
  alt: string
  photographer?: string
}

// Helper interne — construit une URL Unsplash optimisée
const u = (cdnId: string, w = 800, h = 1066, q = 80): string =>
  `https://images.unsplash.com/photo-${cdnId}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`

// ──────────────────────────────────────────────────────────
//  HERO — Bannière principale de la page d'accueil
//  Remplacer par une photo HD de la boutique (1920×1080 min)
// ──────────────────────────────────────────────────────────
export const HERO_IMAGE: SiteImage = {
  src: u('1633445159013-2d94bcf2c4c7', 1920, 1080, 90),
  alt: 'Lingerie premium — ambiance boudoir élégante',
}

// ──────────────────────────────────────────────────────────
//  CATÉGORIES
//  Une image par catégorie, format carré ou portrait
// ──────────────────────────────────────────────────────────
export const CATEGORY_IMAGES: Record<string, SiteImage> = {
  'soutiens-gorge': {
    src: u('1706141542169-998c659fbb1f', 900, 900),
    alt: 'Collection soutiens-gorge — balconnet, push-up, brassière',
  },
  'culottes': {
    src: u('1568441556126-f36ae0900180', 900, 900),
    alt: 'Collection culottes et strings — coton, dentelle, microfibre',
  },
  'ensembles': {
    src: u('1633445159013-2d94bcf2c4c7', 900, 900),
    alt: 'Ensembles coordonnés — soutien-gorge et culotte assortis',
  },
  'nuisettes': {
    src: u('1642945680515-faada4c0ca7b', 900, 900),
    alt: 'Nuisettes et déshabillés — soie, satin, dentelle',
  },
  'grandes-tailles': {
    src: u('1633465865496-b08a3cb9d073', 900, 900),
    alt: 'Lingerie grandes tailles — du 44 au 56+',
  },
  'eco': {
    src: u('1526404746352-668ded9b50ab', 900, 900),
    alt: 'Collections éco-responsables — coton bio, bambou certifié',
  },
}

// ──────────────────────────────────────────────────────────
//  PRODUITS — Images par slug
//  [0] = photo principale  |  [1] = vue secondaire  |  [2] = détail/ambiance
//
//  Pour remplacer un produit spécifique :
//    PRODUCT_IMAGES['balconnet-dentelle-bordeaux'][0].src = '/images/produits/...'
// ──────────────────────────────────────────────────────────
export const PRODUCT_IMAGES: Record<string, SiteImage[]> = {
  'balconnet-dentelle-bordeaux': [
    { src: u('1706141542169-998c659fbb1f'), alt: 'Balconnet dentelle bordeaux — vue de face' },
    { src: u('1633787861828-4d7975d697cf'), alt: 'Balconnet dentelle bordeaux — portée', photographer: 'Houcine Ncib / Unsplash' },
    { src: u('1666633255752-49084413a526'), alt: 'Balconnet dentelle bordeaux — ambiance boudoir' },
  ],
  'push-up-microfibre-rose': [
    { src: u('1583900985737-6d0495555783'), alt: 'Push-up microfibre rose poudré — vue de face' },
    { src: u('1652715256284-6cba3e829a70'), alt: 'Push-up microfibre rose poudré — portée' },
  ],
  'culotte-shorty-coton-bio': [
    { src: u('1568441556126-f36ae0900180'), alt: 'Shorty coton bio — vue produit' },
    { src: u('1592323748522-ccaa39d6ed75'), alt: 'Shorty coton bio — portée, confort quotidien' },
  ],
  'tanga-dentelle-noire': [
    { src: u('1640433195067-0f50fc4ecb67'), alt: 'Tanga dentelle noire — ambiance', photographer: 'Unsplash' },
    { src: u('1651671685354-8ef9110ea28e'), alt: 'Tanga dentelle noire — portée' },
  ],
  'ensemble-satin-nude': [
    { src: u('1633445159013-2d94bcf2c4c7'), alt: 'Ensemble satin nude — vue complète' },
    { src: u('1651671685354-8ef9110ea28e'), alt: 'Ensemble satin nude — portée' },
    { src: u('1651671488026-7a14be2e03c2'), alt: 'Ensemble satin nude — ambiance miroir' },
  ],
  'nuisette-soie-bordeaux': [
    { src: u('1642945680515-faada4c0ca7b'), alt: 'Nuisette soie bordeaux — vue complète' },
    { src: u('1625023489823-c9c1e36d6f2b'), alt: 'Nuisette soie bordeaux — ambiance romantique' },
  ],
  'brassiere-confort-xl': [
    { src: u('1633465865496-b08a3cb9d073'), alt: 'Brassière confort grande taille — vue de face' },
    { src: u('1625856198153-4723522a1c9b'), alt: 'Brassière confort grande taille — portée' },
  ],
  'shorty-bambou-eco': [
    { src: u('1526404746352-668ded9b50ab'), alt: 'Shorty bambou éco-responsable — vue produit' },
    { src: u('1592323748522-ccaa39d6ed75'), alt: 'Shorty bambou éco-responsable — confort naturel' },
  ],
}

// ──────────────────────────────────────────────────────────
//  LOOKBOOK — Galerie éditoriale
// ──────────────────────────────────────────────────────────
export const LOOKBOOK_IMAGES: (SiteImage & { tag: string; products: string[]; wide?: boolean })[] = [
  {
    src: u('1633787861828-4d7975d697cf', 900, 1200),
    alt: 'Lookbook Élégance — collection romantique, ambiance boudoir',
    photographer: 'Houcine Ncib / Unsplash',
    tag: 'Romantique',
    products: ['Balconnet Dentelle Bordeaux', 'Tanga Dentelle Noire'],
  },
  {
    src: u('1633445159013-2d94bcf2c4c7', 900, 600),
    alt: 'Lookbook Élégance — ensemble lingerie, ambiance intime',
    tag: 'Quotidien',
    products: ['Ensemble Satin Nude'],
  },
  {
    src: u('1640433195067-0f50fc4ecb67', 900, 600),
    alt: 'Lookbook Élégance — collection dentelle noire',
    tag: 'Soirée',
    products: ['Tanga Dentelle Noire'],
  },
  {
    src: u('1640433198083-1c9933de3890', 900, 1200),
    alt: 'Lookbook Élégance — nuisette, ambiance nuit',
    tag: 'Élégance nocturne',
    products: ['Nuisette Soie Bordeaux'],
  },
  {
    src: u('1625023489823-c9c1e36d6f2b', 1200, 600),
    alt: 'Lookbook Élégance — ensemble rouge, soirée',
    tag: 'Passion',
    products: ['Nuisette Soie Bordeaux'],
    wide: true,
  },
  {
    src: u('1652715256284-6cba3e829a70', 900, 600),
    alt: 'Lookbook Élégance — lingerie naturelle',
    tag: 'Confort',
    products: ['Push-Up Microfibre Rose'],
  },
]

// ──────────────────────────────────────────────────────────
//  BLOG — Illustrations des articles
// ──────────────────────────────────────────────────────────
export const BLOG_IMAGES: Record<string, SiteImage> = {
  'choisir-soutien-gorge-morphologie': {
    src: `https://images.unsplash.com/photo-1706141542169-998c659fbb1f?auto=format&fit=crop&w=900&h=600&q=80`,
    alt: 'Choisir son soutien-gorge selon sa morphologie',
  },
  'guide-bonnets-a-h': {
    src: `https://images.unsplash.com/photo-1568441556126-f36ae0900180?auto=format&fit=crop&w=900&h=600&q=80`,
    alt: 'Guide des bonnets de A à H — comprendre les tailles lingerie',
  },
  'lingerie-eco-responsable': {
    src: `https://images.unsplash.com/photo-1526404746352-668ded9b50ab?auto=format&fit=crop&w=900&h=600&q=80`,
    alt: 'Lingerie éco-responsable — certifications GOTS, Oeko-Tex, FSC',
  },
  'lingerie-grandes-tailles': {
    src: `https://images.unsplash.com/photo-1633465865496-b08a3cb9d073?auto=format&fit=crop&w=900&h=600&q=80`,
    alt: 'Lingerie grandes tailles — guide inclusif du 44 au 56',
  },
}

// ──────────────────────────────────────────────────────────
//  ÉQUIPE — Page À propos
// ──────────────────────────────────────────────────────────
export const TEAM_IMAGES: SiteImage[] = [
  { src: u('1651671488026-7a14be2e03c2', 400, 400), alt: 'Sophie Mercier — fondatrice Élégance Lingerie' },
  { src: u('1666633255752-49084413a526', 400, 400), alt: 'Laure Dubois — experte conseil morphologie' },
  { src: u('1633787861828-4d7975d697cf', 400, 400), alt: 'Camille Martin — responsable collections éco' },
]
