'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Heart, X, Bell } from 'lucide-react'
import { FEATURED_PRODUCTS } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import SafeImage from '@/components/ui/SafeImage'
import Badge from '@/components/ui/Badge'
import SectionTitle from '@/components/ui/SectionTitle'

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(FEATURED_PRODUCTS.slice(0, 3))
  const [notified, setNotified] = useState<string[]>([])

  const remove = (id: string) => setWishlist((prev) => prev.filter((p) => p.id !== id))
  const toggleNotify = (id: string) => {
    setNotified((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  return (
    <div className="pt-32 pb-20">
      <div className="container-max">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-2">Espace client</p>
            <h1 className="font-playfair text-4xl text-anthracite flex items-center gap-3">
              <Heart size={28} className="text-bordeaux" strokeWidth={1.5} />
              Ma Wishlist
            </h1>
            <p className="font-lato text-sm text-anthracite/50 mt-2">
              {wishlist.length} article{wishlist.length > 1 ? 's' : ''} sauvegardé{wishlist.length > 1 ? 's' : ''}
            </p>
          </div>
          <Link
            href="/mon-compte"
            className="font-raleway text-xs uppercase tracking-widest text-anthracite/40 hover:text-bordeaux transition-colors"
          >
            ← Mon compte
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={48} className="text-gray-200 mx-auto mb-5" strokeWidth={1} />
            <h2 className="font-playfair text-2xl text-anthracite/40 italic mb-4">Votre wishlist est vide</h2>
            <p className="font-lato text-sm text-anthracite/40 mb-6">
              Ajoutez des pièces à votre liste pour les retrouver facilement.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center justify-center px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors"
            >
              Découvrir nos collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((product) => (
              <div key={product.id} className="group relative border border-gray-100 p-4">
                {/* Bouton retirer */}
                <button
                  onClick={() => remove(product.id)}
                  className="absolute top-3 right-3 z-10 w-7 h-7 bg-white border border-gray-100 flex items-center justify-center text-anthracite/40 hover:text-bordeaux hover:border-bordeaux transition-all"
                  aria-label="Retirer de la wishlist"
                >
                  <X size={12} />
                </button>

                <Link href={`/produits/${product.slug}`}>
                  <div className="relative aspect-[3/4] bg-rose-pale/20 mb-4 overflow-hidden">
                    <SafeImage
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackGradient="from-rose-pale to-beige-ivoire"
                    />
                    {product.badges.length > 0 && (
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {product.badges.slice(0, 1).map((b) => <Badge key={b} type={b} />)}
                      </div>
                    )}
                  </div>
                  <h3 className="font-raleway text-sm font-semibold text-anthracite mb-1">{product.name}</h3>
                  <p className="font-raleway text-sm text-bordeaux">{formatPrice(product.price)}</p>
                </Link>

                {/* Actions */}
                <div className="mt-4 space-y-2">
                  <Link
                    href={`/produits/${product.slug}`}
                    className="block w-full py-2.5 bg-bordeaux text-white font-raleway text-xs font-semibold uppercase tracking-widest text-center hover:bg-bordeaux-dark transition-colors"
                  >
                    Voir le produit
                  </Link>
                  <button
                    onClick={() => toggleNotify(product.id)}
                    className={`flex items-center justify-center gap-2 w-full py-2 border font-raleway text-xs uppercase tracking-widest transition-all ${
                      notified.includes(product.id)
                        ? 'border-green-300 text-green-700 bg-green-50'
                        : 'border-gray-200 text-anthracite/50 hover:border-bordeaux hover:text-bordeaux'
                    }`}
                  >
                    <Bell size={12} />
                    {notified.includes(product.id) ? 'Alerte activée' : 'Alerte retour en stock'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recommandations */}
        {wishlist.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-100">
            <SectionTitle
              preTitle="Vous aimerez aussi"
              title="Dans le même univers"
              align="left"
              className="mb-8"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {FEATURED_PRODUCTS.filter((p) => !wishlist.find((w) => w.id === p.id)).slice(0, 4).map((product) => (
                <Link key={product.id} href={`/produits/${product.slug}`} className="group">
                  <div className="relative aspect-[3/4] bg-rose-pale/20 overflow-hidden mb-2">
                    <SafeImage
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      fill
                      sizes="25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackGradient="from-rose-pale to-beige-ivoire"
                    />
                  </div>
                  <p className="font-raleway text-xs font-medium text-anthracite group-hover:text-bordeaux transition-colors">
                    {product.name}
                  </p>
                  <p className="font-raleway text-xs text-bordeaux">{formatPrice(product.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
