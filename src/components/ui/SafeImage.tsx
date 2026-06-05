'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type SafeImageProps = Omit<ImageProps, 'onError'> & {
  fallbackGradient?: string
  wrapperClassName?: string
}

/**
 * Wrapper autour de next/image avec fallback gracieux.
 * Si l'image ne charge pas, affiche un dégradé de marque.
 * À utiliser partout où une image distante pourrait être indisponible.
 */
export default function SafeImage({
  fallbackGradient = 'from-rose-pale via-beige-ivoire to-rose-poudre/20',
  wrapperClassName,
  className,
  fill,
  alt,
  ...props
}: SafeImageProps) {
  const [error, setError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (error) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-gradient-to-br',
          fallbackGradient,
          fill ? 'absolute inset-0' : '',
          wrapperClassName ?? className
        )}
      >
        <span className="font-cormorant text-white/20 text-5xl select-none">✦</span>
      </div>
    )
  }

  return (
    <>
      {/* Shimmer pendant le chargement */}
      {!loaded && (
        <div
          className={cn(
            'bg-gradient-to-br animate-pulse',
            fallbackGradient,
            fill ? 'absolute inset-0' : '',
            wrapperClassName
          )}
        />
      )}
      <Image
        {...props}
        alt={alt}
        fill={fill}
        className={cn(
          'transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </>
  )
}
