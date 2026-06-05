export type ProductBadge = 'new' | 'bestseller' | 'eco' | 'sale' | 'exclusive'

export type ProductCategory =
  | 'soutiens-gorge'
  | 'culottes'
  | 'ensembles'
  | 'nuisettes'
  | 'grandes-tailles'
  | 'eco'
  | 'pyjamas'
  | 'accessoires'

export interface Product {
  id: string
  slug: string
  name: string
  price: number
  originalPrice?: number
  category: ProductCategory
  subcategory?: string
  images: ProductImage[]
  colors: ProductColor[]
  sizes: string[]
  availableSizes: string[]
  badges: ProductBadge[]
  shortDescription: string
  description: string
  materials: string
  careInstructions: string[]
  rating: number
  reviewCount: number
  inStock: boolean
  isNew?: boolean
}

export interface ProductImage {
  src: string
  alt: string
}

export interface ProductColor {
  name: string
  hex: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  productCount: number
  gradient: string
  icon?: string
}

export interface Review {
  id: string
  productId?: string
  author: string
  rating: number
  content: string
  size?: string
  date: string
  verified: boolean
  helpfulCount?: number
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content?: string
  category: BlogCategory
  readingTime: number
  publishedAt: string
  image: string
  tags: string[]
}

export type BlogCategory = 'conseils' | 'tendances' | 'inclusivite' | 'eco-responsabilite' | 'guide'

export interface QuizAnswer {
  bustSize?: string
  underbustSize?: string
  cupSize?: string
  morphology?: string
  occasions?: string[]
  materials?: string[]
}

export interface QuizResult {
  recommendedProducts: Product[]
  explanation: string
  tip?: string
}

export interface SizeCorrespondence {
  fr: string
  eu: string
  uk: string
  us: string
  it: string
  bust?: string
  waist?: string
  hips?: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}
