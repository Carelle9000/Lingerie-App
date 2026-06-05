import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CATEGORIES, PRODUCTS } from '@/lib/mock-data'
import { CATEGORY_IMAGES } from '@/lib/images'
import SafeImage from '@/components/ui/SafeImage'
import ProductGrid from '@/components/products/ProductGrid'
import ProductFilters from '@/components/products/ProductFilters'
import type { ProductCategory } from '@/types'

interface Props {
  params: { category: string }
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = CATEGORIES.find((c) => c.slug === params.category)
  if (!category) return {}
  return {
    title: category.name,
    description: `${category.description} — Lingerie premium, inclusive et discrète. Tailles XS au 5XL+.`,
  }
}

export default function CategoryPage({ params }: Props) {
  const category = CATEGORIES.find((c) => c.slug === params.category)
  if (!category) notFound()

  const products = PRODUCTS.filter((p) => p.category === (params.category as ProductCategory))
  const img = CATEGORY_IMAGES[params.category]

  return (
    <>
      {/* Hero catégorie */}
      <div className="relative h-64 md:h-96 overflow-hidden mt-16 md:mt-20">
        <SafeImage
          src={img?.src ?? ''}
          alt={img?.alt ?? category.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          fallbackGradient="from-bordeaux/40 via-rose-poudre/20 to-beige-ivoire"
        />
        {/* Overlay dégradé */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        {/* Breadcrumb */}
        <nav className="absolute top-6 left-0 right-0 container-max">
          <ol className="flex items-center gap-2 font-lato text-xs text-white/70">
            <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
            <li>/</li>
            <li><Link href="/collections" className="hover:text-white transition-colors">Collections</Link></li>
            <li>/</li>
            <li className="text-white">{category.name}</li>
          </ol>
        </nav>

        {/* Titre */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">
            {category.productCount} pièces
          </p>
          <h1 className="font-playfair text-4xl md:text-6xl text-white font-light mb-3">
            {category.name}
          </h1>
          <p className="font-cormorant text-lg text-white/80 italic max-w-xl">
            {category.description}
          </p>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="container-max py-12">
        {/* Lien retour + compteur */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/collections"
            className="font-raleway text-xs uppercase tracking-widest text-anthracite/50 hover:text-bordeaux transition-colors flex items-center gap-2"
          >
            ← Toutes les collections
          </Link>
          <p className="font-lato text-sm text-anthracite/50">
            <span className="font-semibold text-anthracite">{products.length}</span> produit{products.length > 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Filtres */}
          <aside className="lg:w-56 xl:w-64 shrink-0">
            <ProductFilters productCount={products.length} />
          </aside>

          {/* Grille produits */}
          <div className="flex-1 min-w-0">
            {products.length > 0 ? (
              <ProductGrid products={products} columns={3} />
            ) : (
              <div className="py-20 text-center">
                <p className="font-cormorant text-2xl text-anthracite/40 italic mb-4">
                  Aucun produit dans cette catégorie pour le moment
                </p>
                <Link href="/collections" className="btn-secondary text-sm px-6 py-2">
                  Voir toutes les collections
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sections catégories voisines */}
      <div className="bg-beige-ivoire/40 border-t border-gray-100 py-10">
        <div className="container-max">
          <p className="font-raleway text-xs uppercase tracking-widest text-anthracite/40 mb-5 text-center">
            Autres collections
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.filter((c) => c.slug !== params.category).map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="px-4 py-2 border border-gray-200 font-raleway text-xs uppercase tracking-widest text-anthracite hover:border-bordeaux hover:text-bordeaux transition-all duration-200"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
