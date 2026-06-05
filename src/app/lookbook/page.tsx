import type { Metadata } from 'next'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'
import SafeImage from '@/components/ui/SafeImage'
import { LOOKBOOK_IMAGES } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Lookbook',
  description: 'Notre lookbook — mises en situation lifestyle, mannequins diversifiés, photos corps positif. Inspirez-vous, trouvez votre style.',
}

export default function LookbookPage() {
  return (
    <>
      {/* Header */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-anthracite via-anthracite/90 to-bordeaux overflow-hidden">
        <div className="container-max text-center relative z-10">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-4">
            Printemps 2026
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white font-light mb-6">
            Lookbook
          </h1>
          <p className="font-cormorant text-xl text-white/70 italic max-w-xl mx-auto leading-relaxed">
            Des femmes réelles, des corps diversifiés, une lingerie pour chacune.
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div className="sticky top-16 md:top-20 z-30 bg-white border-b border-gray-100 py-4">
        <div className="container-max flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {['Tout voir', 'Romantique', 'Quotidien', 'Soirée', 'Confort', 'Inclusivité', 'Éco-responsable'].map((filter) => (
            <button
              key={filter}
              className="whitespace-nowrap font-raleway text-xs uppercase tracking-widest text-anthracite/50 hover:text-bordeaux pb-2 border-b-2 border-transparent hover:border-bordeaux transition-all duration-200 first:text-bordeaux first:border-bordeaux"
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Grille lookbook */}
      <section className="container-max py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {LOOKBOOK_IMAGES.map((item, i) => {
            const isFirst = i === 0
            const isWide = item.wide
            return (
              <div
                key={i}
                className={`group relative overflow-hidden ${isFirst ? 'row-span-2' : ''} ${isWide ? 'col-span-2' : ''}`}
              >
                <div className={`relative overflow-hidden bg-rose-pale/20 ${
                  isFirst ? 'aspect-[2/3]' : isWide ? 'aspect-video' : 'aspect-square'
                }`}>
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    fallbackGradient="from-bordeaux/20 via-rose-pale to-beige-ivoire"
                  />
                </div>

                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />

                {/* Infos produit */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="inline-block mb-2 w-fit font-raleway text-[10px] uppercase tracking-widest text-white bg-bordeaux px-2 py-0.5">
                    {item.tag}
                  </span>
                  <div className="space-y-1">
                    {item.products.map((product) => (
                      <p key={product} className="font-lato text-xs text-white/90">{product}</p>
                    ))}
                  </div>
                  <button className="mt-3 w-fit font-raleway text-[10px] uppercase tracking-widest text-white border-b border-white/50 pb-0.5 hover:border-rose-poudre hover:text-rose-poudre transition-all duration-200">
                    Voir ce look →
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section corps positif */}
      <section className="section-padding bg-beige-ivoire/50">
        <div className="container-max">
          <SectionTitle
            preTitle="Corps positif"
            title="Telles qu&apos;elles sont"
            subtitle="Des vraies clientes, de vrais corps, une vraie beauté. Avec leur consentement et leur fierté."
            className="mb-10"
          />
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {Array.from({ length: 6 }, (_, i) => ({
              gradient: ['from-rose-pale to-beige-ivoire', 'from-beige-ivoire to-rose-pale', 'from-rose-poudre/20 to-beige-ivoire', 'from-or-doux/10 to-rose-pale', 'from-bordeaux/10 to-rose-pale', 'from-beige-ivoire to-rose-poudre/20'][i],
            })).map((item, i) => (
              <div key={i} className={`aspect-square bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <span className="font-cormorant text-white/20 text-4xl">♥</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-6">
            <Link
              href="/contact"
              className="font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-4"
            >
              Participez à notre lookbook inclusif →
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
