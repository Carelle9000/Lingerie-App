'use client'

import { useState } from 'react'
import { Star, CheckCircle, Filter } from 'lucide-react'
import { REVIEWS } from '@/lib/mock-data'
import SectionTitle from '@/components/ui/SectionTitle'
import Link from 'next/link'

const avgRating = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1)
const ratingCounts = [5, 4, 3, 2, 1].map((n) => ({
  note: n,
  count: REVIEWS.filter((r) => r.rating === n).length,
}))

function StarDisplay({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          className={i < rating ? 'fill-or-doux text-or-doux' : 'text-gray-200'}
        />
      ))}
    </div>
  )
}

export default function AvisPage() {
  const [filterNote, setFilterNote] = useState<number | null>(null)

  const filtered = filterNote ? REVIEWS.filter((r) => r.rating === filterNote) : REVIEWS

  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Ce qu'elles disent"
            title="Avis de nos clientes"
            subtitle="Des vraies clientes, des avis vérifiés. Authentiques, non filtrés."
          />
        </div>
      </div>

      <div className="container-max py-16">
        {/* Résumé note globale */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 pb-14 border-b border-gray-100">
          {/* Note globale */}
          <div className="text-center">
            <p className="font-playfair text-7xl text-bordeaux font-light mb-2">{avgRating}</p>
            <StarDisplay rating={Math.round(parseFloat(avgRating))} size={20} />
            <p className="font-lato text-sm text-anthracite/50 mt-2">
              {REVIEWS.length} avis vérifiés
            </p>
          </div>

          {/* Distribution des notes */}
          <div className="md:col-span-2 space-y-2">
            {ratingCounts.map(({ note, count }) => {
              const pct = REVIEWS.length ? Math.round((count / REVIEWS.length) * 100) : 0
              return (
                <button
                  key={note}
                  onClick={() => setFilterNote(filterNote === note ? null : note)}
                  className={`w-full flex items-center gap-3 group transition-opacity ${filterNote && filterNote !== note ? 'opacity-40' : ''}`}
                >
                  <span className="font-raleway text-xs font-semibold w-3 text-anthracite">{note}</span>
                  <Star size={12} className="text-or-doux fill-or-doux shrink-0" />
                  <div className="flex-1 h-2 bg-gray-100">
                    <div
                      className="h-full bg-or-doux transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="font-lato text-xs text-anthracite/40 w-8 text-right">{pct}%</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Filtres */}
        <div className="flex items-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-anthracite/40">
            <Filter size={14} />
            <span className="font-raleway text-xs uppercase tracking-widest">Filtrer</span>
          </div>
          {[null, 5, 4, 3].map((n) => (
            <button
              key={n ?? 'all'}
              onClick={() => setFilterNote(n)}
              className={`flex items-center gap-1.5 px-4 py-2 font-raleway text-xs uppercase tracking-widest border transition-all duration-200 ${
                filterNote === n
                  ? 'border-bordeaux bg-bordeaux text-white'
                  : 'border-gray-200 text-anthracite hover:border-bordeaux hover:text-bordeaux'
              }`}
            >
              {n === null ? 'Tous les avis' : (
                <>
                  <StarDisplay rating={n} size={10} />
                  <span>{n} étoiles</span>
                </>
              )}
            </button>
          ))}
          {filterNote !== null && (
            <p className="font-lato text-xs text-anthracite/40 ml-2">
              {filtered.length} avis correspondant
            </p>
          )}
        </div>

        {/* Grille d'avis */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((review) => (
            <article key={review.id} className="bg-white border border-gray-100 p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <StarDisplay rating={review.rating} />
                {review.verified && (
                  <span className="flex items-center gap-1 font-raleway text-[10px] uppercase tracking-widest text-green-700">
                    <CheckCircle size={12} />
                    Vérifié
                  </span>
                )}
              </div>
              <p className="font-cormorant text-base italic text-anthracite/80 leading-relaxed flex-1 mb-4">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className="w-8 h-8 bg-bordeaux/10 flex items-center justify-center shrink-0">
                  <span className="font-raleway text-xs font-semibold text-bordeaux">
                    {review.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite">
                    {review.author}
                  </p>
                  {review.size && (
                    <p className="font-lato text-xs text-anthracite/40">Taille : {review.size}</p>
                  )}
                </div>
                {review.helpfulCount !== undefined && review.helpfulCount > 10 && (
                  <span className="ml-auto font-lato text-xs text-anthracite/30">
                    {review.helpfulCount} personnes ont trouvé cet avis utile
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* CTA laisser un avis */}
        <div className="mt-14 text-center bg-beige-ivoire/40 border border-gray-100 py-10 px-6">
          <h3 className="font-playfair text-2xl text-anthracite mb-3">Vous êtes cliente ?</h3>
          <p className="font-lato text-sm text-anthracite/60 mb-5 max-w-md mx-auto">
            Partagez votre expérience. Vos avis aident les autres clientes à faire leur choix en toute confiance.
          </p>
          <Link
            href="/contact?sujet=avis"
            className="inline-flex items-center justify-center px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors"
          >
            Laisser un avis
          </Link>
        </div>
      </div>
    </>
  )
}
