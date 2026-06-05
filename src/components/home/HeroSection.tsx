'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import SafeImage from '@/components/ui/SafeImage'
import { HERO_IMAGE } from '@/lib/images'

export default function HeroSection() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Photo de fond */}
      <SafeImage
        src={HERO_IMAGE.src}
        alt={HERO_IMAGE.alt}
        fill
        priority
        className="object-cover object-center"
        fallbackGradient="from-bordeaux-dark via-bordeaux to-anthracite"
        sizes="100vw"
      />

      {/* Superpositions */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      <div className="absolute inset-0 bg-bordeaux/20" />

      {/* Décoratifs */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-rose-poudre blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-or-doux blur-3xl" />
      </div>

      {/* Contenu */}
      <div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(24px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}
      >
        <p
          className="font-raleway text-xs font-semibold uppercase tracking-[0.35em] text-rose-poudre mb-6"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.2s ease 0.2s' }}
        >
          Nouvelle Collection Printemps 2026
        </p>

        <h1
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-light text-white leading-tight mb-6"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.2s ease 0.4s' }}
        >
          L&apos;art de
          <br />
          <em className="italic text-rose-poudre">se sentir belle</em>
        </h1>

        <p
          className="font-cormorant text-xl md:text-2xl text-white/80 italic font-light mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.2s ease 0.6s' }}
        >
          Lingerie premium, inclusive et discrète — du XS au 5XL+, pour toutes les femmes, toutes les beautés.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 1.2s ease 0.8s' }}
        >
          <Link
            href="/collections"
            className="inline-flex items-center justify-center px-10 py-4 border border-white text-white hover:bg-white hover:text-bordeaux font-raleway text-sm font-semibold uppercase tracking-widest transition-all duration-300"
          >
            Découvrir la Collection
          </Link>
          <Link
            href="/quiz-morphologie"
            className="inline-flex items-center justify-center px-6 py-2 font-raleway text-sm font-medium text-white hover:text-rose-poudre transition-colors duration-200"
          >
            → Quiz morphologie
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-raleway text-[10px] uppercase tracking-[0.3em] text-white">Découvrir</span>
        <div className="w-px h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  )
}
