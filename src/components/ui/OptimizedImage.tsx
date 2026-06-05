'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface OptimizedImageProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  priority?: boolean
  sizes?: string
  objectFit?: 'cover' | 'contain'
}

export default function OptimizedImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className,
  priority = false,
  sizes,
  objectFit = 'cover',
}: OptimizedImageProps) {
  const [error, setError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (error) {
    return (
      <div
        className={cn(
          'bg-gradient-to-br from-rose-pale via-beige-ivoire to-rose-poudre/30 flex items-center justify-center',
          className
        )}
      >
        <span className="font-cormorant text-white/20 text-5xl select-none">✦</span>
      </div>
    )
  }

  return (
    <div className={cn('relative overflow-hidden', fill && 'absolute inset-0', className)}>
      {/* Shimmer pendant le chargement */}
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-rose-pale via-beige-ivoire to-rose-poudre/30 animate-pulse" />
      )}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={cn(
          objectFit === 'cover' ? 'object-cover' : 'object-contain',
          'transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        priority={priority}
        sizes={sizes ?? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
      />
    </div>
  )
}
