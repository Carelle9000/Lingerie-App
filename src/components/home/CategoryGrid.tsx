import Link from 'next/link'
import { CATEGORIES } from '@/lib/mock-data'
import { CATEGORY_IMAGES } from '@/lib/images'
import SectionTitle from '@/components/ui/SectionTitle'
import SafeImage from '@/components/ui/SafeImage'

export default function CategoryGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <SectionTitle
          preTitle="Nos collections"
          title="Explorez notre univers"
          subtitle="De la dentelle délicate au coton bio, chaque pièce est choisie avec soin pour sublimer toutes les morphologies."
          className="mb-12"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {CATEGORIES.map((category, i) => {
            const img = CATEGORY_IMAGES[category.slug]
            return (
              <Link
                key={category.id}
                href={`/collections/${category.slug}`}
                className={`group relative overflow-hidden ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <div
                  className={`relative overflow-hidden ${
                    i === 0
                      ? 'aspect-square md:aspect-auto md:h-full min-h-[280px] md:min-h-[400px]'
                      : 'aspect-square'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={i === 0 ? '(max-width: 768px) 50vw, 66vw' : '(max-width: 768px) 50vw, 33vw'}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    fallbackGradient={`from-bordeaux/30 to-rose-poudre/20`}
                  />
                  {/* Overlay fixe pour lisibilité du texte */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                </div>

                {/* Texte */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 z-20">
                  <p className="font-raleway text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 mb-1">
                    {category.productCount} pièces
                  </p>
                  <h3 className="font-playfair text-xl md:text-2xl text-white font-light leading-tight mb-2">
                    {category.name}
                  </h3>
                  <p className="font-lato text-xs text-white/70 leading-relaxed hidden md:block max-w-xs">
                    {category.description}
                  </p>
                  <span className="inline-block mt-3 font-raleway text-[10px] font-semibold uppercase tracking-widest text-white border-b border-white/40 pb-0.5 w-fit transition-all duration-300 group-hover:border-rose-poudre group-hover:text-rose-poudre">
                    Découvrir →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
