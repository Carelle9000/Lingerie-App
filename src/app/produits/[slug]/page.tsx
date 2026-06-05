import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Star, ShieldCheck, RefreshCw, Truck, Heart } from 'lucide-react'
import SafeImage from '@/components/ui/SafeImage'
import { PRODUCTS } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import ProductGrid from '@/components/products/ProductGrid'
import SectionTitle from '@/components/ui/SectionTitle'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) return {}
  return {
    title: product.name,
    description: product.shortDescription,
  }
}

export default function ProductPage({ params }: Props) {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) notFound()

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)

  return (
    <>
      {/* Breadcrumb */}
      <nav className="pt-28 pb-4 container-max">
        <ol className="flex items-center gap-2 font-lato text-xs text-anthracite/40">
          <li><Link href="/" className="hover:text-bordeaux transition-colors">Accueil</Link></li>
          <li>/</li>
          <li><Link href="/collections" className="hover:text-bordeaux transition-colors">Collections</Link></li>
          <li>/</li>
          <li className="text-anthracite">{product.name}</li>
        </ol>
      </nav>

      {/* Product detail */}
      <section className="container-max pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Gallery */}
          <div className="space-y-3">
            {/* Image principale */}
            <div className="relative aspect-[3/4] overflow-hidden group bg-rose-pale/30">
              <SafeImage
                src={product.images[0].src}
                alt={product.images[0].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackGradient="from-rose-pale via-beige-ivoire to-rose-poudre/20"
              />
              <div className="absolute bottom-4 right-4 bg-white/80 px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                <span className="font-raleway text-[10px] uppercase tracking-widest text-anthracite">Zoom</span>
              </div>
            </div>

            {/* Miniatures */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, i) => (
                  <div key={i} className="aspect-square relative overflow-hidden cursor-pointer border-2 border-transparent hover:border-bordeaux transition-colors bg-rose-pale/20">
                    <SafeImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="25vw"
                      className="object-cover"
                      fallbackGradient="from-rose-pale to-beige-ivoire"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              {product.badges.map((badge) => (
                <Badge key={badge} type={badge} />
              ))}
            </div>

            <h1 className="font-playfair text-3xl md:text-4xl text-anthracite mb-2">
              {product.name}
            </h1>
            <p className="font-cormorant text-lg italic text-anthracite/60 mb-6">
              {product.shortDescription}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.round(product.rating) ? 'fill-or-doux text-or-doux' : 'text-gray-200'}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="font-lato text-sm text-anthracite/60">
                {product.rating} ({product.reviewCount} avis)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-raleway text-3xl font-semibold text-bordeaux">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-lato text-lg text-anthracite/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="font-lato text-xs text-anthracite/40">TTC</span>
            </div>

            {/* Color selector */}
            <div className="mb-6">
              <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-3">
                Coloris
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    title={color.name}
                    className="w-8 h-8 rounded-full border-2 border-transparent hover:border-anthracite transition-colors focus:outline-none focus:ring-2 focus:ring-bordeaux"
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Coloris ${color.name}`}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite">
                  Taille
                </p>
                <Link
                  href="/guide-des-tailles"
                  className="font-raleway text-xs text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-2"
                >
                  Guide des tailles →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const available = product.availableSizes.includes(size)
                  return (
                    <button
                      key={size}
                      disabled={!available}
                      className={`
                        min-w-[44px] h-10 px-3 font-raleway text-xs font-medium border transition-all duration-200
                        ${available
                          ? 'border-gray-200 text-anthracite hover:border-bordeaux hover:text-bordeaux cursor-pointer'
                          : 'border-gray-100 text-gray-300 cursor-not-allowed line-through'
                        }
                      `}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <button className="flex-1 py-4 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors duration-300">
                Contacter la boutique
              </button>
              <button
                className="w-14 h-14 border border-gray-200 flex items-center justify-center text-anthracite hover:border-bordeaux hover:text-bordeaux transition-colors duration-200"
                aria-label="Ajouter à ma wishlist"
              >
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Reassurance mini */}
            <div className="space-y-2.5 pt-6 border-t border-gray-100">
              {[
                { icon: ShieldCheck, text: 'Livraison discrète — colis neutre garanti' },
                { icon: RefreshCw, text: 'Retour gratuit sous 30 jours' },
                { icon: Truck, text: 'Livraison 2-4 jours ouvrés' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <Icon size={15} className="text-bordeaux shrink-0" strokeWidth={1.5} />
                    <span className="font-lato text-xs text-anthracite/60">{item.text}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 border-t border-gray-100">
          <div>
            <h2 className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-4">Description</h2>
            <p className="font-lato text-sm text-anthracite/70 leading-relaxed">{product.description}</p>
          </div>
          <div>
            <h2 className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-4">Composition</h2>
            <p className="font-lato text-sm text-anthracite/70 leading-relaxed">{product.materials}</p>
          </div>
          <div>
            <h2 className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-4">Entretien</h2>
            <ul className="space-y-2">
              {product.careInstructions.map((instruction) => (
                <li key={instruction} className="font-lato text-sm text-anthracite/70 flex items-start gap-2">
                  <span className="text-bordeaux mt-1">·</span>
                  {instruction}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="section-padding bg-rose-pale/20 border-t border-gray-100">
          <div className="container-max">
            <SectionTitle
              preTitle="Vous aimerez aussi"
              title="Dans la même collection"
              className="mb-10"
            />
            <ProductGrid products={related} columns={4} />
          </div>
        </section>
      )}
    </>
  )
}
