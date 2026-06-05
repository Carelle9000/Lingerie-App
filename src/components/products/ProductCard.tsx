'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { cn, formatPrice, getDiscountPercent } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  className?: string
  priority?: boolean
}

export default function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  const hasPromo = !!product.originalPrice
  const discountPercent = hasPromo ? getDiscountPercent(product.price, product.originalPrice!) : 0
  const mainImg = product.images[0]
  const hoverImg = product.images[1]

  return (
    <article className={cn('group relative', className)}>
      <Link href={`/produits/${product.slug}`} className="block">
        {/* Zone image */}
        <div
          className="relative overflow-hidden aspect-[3/4] bg-gradient-to-br from-rose-pale via-beige-ivoire to-rose-poudre/20"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Image principale */}
          {!imgError ? (
            <Image
              src={mainImg.src}
              alt={mainImg.alt}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                'object-cover transition-all duration-700',
                hovered && hoverImg ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
              )}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-cormorant text-white/20 text-6xl">✦</span>
            </div>
          )}

          {/* Image au survol */}
          {hoverImg && !imgError && (
            <Image
              src={hoverImg.src}
              alt={hoverImg.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                'object-cover transition-all duration-700',
                hovered ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              )}
              onError={() => {/* silently ignore hover image errors */}}
            />
          )}

          {/* Overlay "Voir le produit" au survol */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-anthracite/90 py-3 z-10">
            <p className="text-center font-raleway text-xs text-white uppercase tracking-widest">
              Voir le produit
            </p>
          </div>

          {/* Badges */}
          {product.badges.length > 0 && (
            <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
              {product.badges.slice(0, 2).map((badge) => (
                <Badge key={badge} type={badge} />
              ))}
            </div>
          )}

          {/* Badge promo */}
          {hasPromo && (
            <div className="absolute top-3 right-10 bg-or-doux text-white font-raleway text-[10px] font-semibold px-2 py-0.5 z-10">
              -{discountPercent}%
            </div>
          )}
        </div>

        {/* Infos produit */}
        <div className="pt-4 space-y-1">
          <h3 className="font-raleway text-sm font-medium text-anthracite group-hover:text-bordeaux transition-colors duration-200 leading-snug">
            {product.name}
          </h3>
          <p className="font-lato text-xs text-anthracite/50 line-clamp-1">{product.shortDescription}</p>
          <div className="flex items-center gap-2 pt-1">
            <span className="font-raleway text-sm font-semibold text-bordeaux">
              {formatPrice(product.price)}
            </span>
            {hasPromo && (
              <span className="font-lato text-xs text-anthracite/40 line-through">
                {formatPrice(product.originalPrice!)}
              </span>
            )}
          </div>

          {/* Swatches couleurs */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 pt-1">
              {product.colors.map((color) => (
                <div
                  key={color.name}
                  className="w-3 h-3 rounded-full border border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          )}
        </div>
      </Link>

      {/* Bouton wishlist */}
      <button
        onClick={() => setWishlisted((v) => !v)}
        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
        aria-label={wishlisted ? 'Retirer de la wishlist' : 'Ajouter à la wishlist'}
      >
        <Heart
          size={16}
          strokeWidth={1.5}
          className={cn(
            'transition-colors duration-200',
            wishlisted ? 'fill-bordeaux text-bordeaux' : 'text-anthracite'
          )}
        />
      </button>
    </article>
  )
}
