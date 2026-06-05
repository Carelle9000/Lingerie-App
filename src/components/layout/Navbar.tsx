'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Heart, Search, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LEFT = [
  { label: 'Collections', href: '/collections' },
  { label: 'Grandes Tailles', href: '/collections/grandes-tailles' },
  { label: 'Lookbook', href: '/lookbook' },
]

const NAV_RIGHT = [
  { label: 'Blog', href: '/blog' },
  { label: 'Notre Histoire', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
            : 'bg-transparent'
        )}
      >
        {/* Top bar discreet */}
        <div className="hidden md:block bg-anthracite text-white text-[11px] font-raleway tracking-widest text-center py-1.5">
          Livraison discrète garantie • Colis neutre sans mention lingerie
        </div>

        <div className="container-max">
          <div className="relative flex items-center justify-between h-16 md:h-20">
            {/* Nav gauche — desktop */}
            <nav className="hidden md:flex items-center gap-8 flex-1">
              {NAV_LEFT.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'font-raleway text-xs font-medium uppercase tracking-widest transition-colors duration-200',
                    scrolled ? 'text-anthracite hover:text-bordeaux' : 'text-white hover:text-rose-poudre'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Logo centré */}
            <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:flex-1 md:flex md:justify-center">
              <Link href="/" className="flex flex-col items-center group">
                <span
                  className={cn(
                    'font-cormorant text-2xl md:text-3xl font-light tracking-[0.15em] transition-colors duration-200',
                    scrolled ? 'text-bordeaux' : 'text-white'
                  )}
                >
                  ÉLÉGANCE
                </span>
                <span
                  className={cn(
                    'font-raleway text-[9px] font-medium uppercase tracking-[0.4em] transition-colors duration-200 -mt-1',
                    scrolled ? 'text-or-doux' : 'text-rose-poudre'
                  )}
                >
                  Lingerie & Mode Intime
                </span>
              </Link>
            </div>

            {/* Nav droite — desktop */}
            <nav className="hidden md:flex items-center gap-8 flex-1 justify-end">
              {NAV_RIGHT.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'font-raleway text-xs font-medium uppercase tracking-widest transition-colors duration-200',
                    scrolled ? 'text-anthracite hover:text-bordeaux' : 'text-white hover:text-rose-poudre'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-current/20">
                <button
                  aria-label="Rechercher"
                  className={cn(
                    'transition-colors duration-200',
                    scrolled ? 'text-anthracite hover:text-bordeaux' : 'text-white hover:text-rose-poudre'
                  )}
                >
                  <Search size={18} strokeWidth={1.5} />
                </button>
                <Link
                  href="/mon-compte/wishlist"
                  aria-label="Ma liste de souhaits"
                  className={cn(
                    'transition-colors duration-200',
                    scrolled ? 'text-anthracite hover:text-bordeaux' : 'text-white hover:text-rose-poudre'
                  )}
                >
                  <Heart size={18} strokeWidth={1.5} />
                </Link>
                <Link
                  href="/mon-compte"
                  aria-label="Mon compte"
                  className={cn(
                    'transition-colors duration-200',
                    scrolled ? 'text-anthracite hover:text-bordeaux' : 'text-white hover:text-rose-poudre'
                  )}
                >
                  <User size={18} strokeWidth={1.5} />
                </Link>
              </div>
            </nav>

            {/* Mobile: hamburger */}
            <button
              className={cn(
                'md:hidden p-2 transition-colors duration-200',
                scrolled ? 'text-anthracite' : 'text-white'
              )}
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div
            className="flex-1 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="w-80 bg-white h-full flex flex-col animate-slide-in-right">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <span className="font-cormorant text-2xl font-light tracking-widest text-bordeaux">
                ÉLÉGANCE
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Fermer le menu"
                className="text-anthracite hover:text-bordeaux transition-colors"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-6 space-y-1">
              {[...NAV_LEFT, ...NAV_RIGHT].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-4 font-raleway text-sm font-medium uppercase tracking-widest text-anthracite hover:text-bordeaux hover:bg-rose-pale/30 transition-all duration-200"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-6 border-t border-gray-100 mt-6 space-y-2">
                <Link
                  href="/guide-des-tailles"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-4 font-raleway text-sm font-medium uppercase tracking-widest text-anthracite hover:text-bordeaux hover:bg-rose-pale/30 transition-all duration-200"
                >
                  Guide des tailles
                </Link>
                <Link
                  href="/quiz-morphologie"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-4 font-raleway text-sm font-medium uppercase tracking-widest text-anthracite hover:text-bordeaux hover:bg-rose-pale/30 transition-all duration-200"
                >
                  Quiz morphologie
                </Link>
              </div>
            </nav>
            <div className="p-6 border-t border-gray-100">
              <p className="text-xs font-raleway text-anthracite/50 text-center tracking-widest">
                Livraison discrète garantie
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
