import HeroSection from '@/components/home/HeroSection'
import ReassuranceBar from '@/components/home/ReassuranceBar'
import CategoryGrid from '@/components/home/CategoryGrid'
import NewArrivals from '@/components/home/NewArrivals'
import SectionTitle from '@/components/ui/SectionTitle'
import { REVIEWS } from '@/lib/mock-data'
import { Star } from 'lucide-react'

function InstagramSection() {
  const placeholderPosts = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    gradient: [
      'from-bordeaux/30 via-rose-pale to-beige-ivoire',
      'from-rose-poudre/40 via-beige-ivoire to-rose-pale',
      'from-anthracite/50 via-anthracite/20 to-beige-ivoire',
      'from-beige-ivoire via-rose-pale to-rose-poudre/30',
      'from-bordeaux/20 via-rose-poudre/20 to-beige-ivoire',
      'from-or-doux/20 via-beige-ivoire to-rose-pale',
    ][i],
  }))

  return (
    <section className="section-padding bg-white border-t border-gray-100">
      <div className="container-max">
        <SectionTitle
          preTitle="@elegance.lingerie"
          title="Notre univers Instagram"
          subtitle="Suivez-nous pour des inspirations quotidiennes, des nouveautés en avant-première et des conseils mode intime."
          className="mb-10"
        />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {placeholderPosts.map((post) => (
            <a
              key={post.id}
              href="#"
              className="group aspect-square overflow-hidden block relative"
              aria-label="Voir sur Instagram"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient}`} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-bordeaux/60 transition-opacity duration-300">
                <span className="text-white font-raleway text-xs uppercase tracking-widest">Voir</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReviewsSection() {
  const featured = REVIEWS.slice(0, 3)
  return (
    <section className="section-padding bg-beige-ivoire/50">
      <div className="container-max">
        <SectionTitle
          preTitle="Elles témoignent"
          title="Ce que disent nos clientes"
          subtitle="Des vraies femmes, des vraies histoires. Authentiques, vérifiées."
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((review) => (
            <article key={review.id} className="bg-white p-6 border border-gray-100">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < review.rating ? 'fill-or-doux text-or-doux' : 'text-gray-200'}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p className="font-cormorant text-lg italic text-anthracite/80 leading-relaxed mb-5">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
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
                    <p className="font-lato text-xs text-anthracite/40">Taille portée : {review.size}</p>
                  )}
                </div>
                {review.verified && (
                  <span className="ml-auto font-raleway text-[10px] uppercase tracking-widest text-green-700 bg-green-50 px-2 py-0.5">
                    Vérifié
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="text-center mt-8">
          <a
            href="/avis"
            className="font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-4"
          >
            Voir tous les avis →
          </a>
        </p>
      </div>
    </section>
  )
}

function DiscretionBanner() {
  return (
    <section className="bg-anthracite py-16">
      <div className="container-max text-center">
        <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-4">
          Notre engagement
        </p>
        <h2 className="font-playfair text-3xl md:text-4xl text-white mb-6">
          La discrétion, une promesse absolue
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto mt-8">
          {[
            { title: 'Colis neutre', desc: 'Aucune mention "lingerie" sur l\'emballage extérieur' },
            { title: 'Facture discrète', desc: 'Libellé neutre — aucun détail produit si option activée' },
            { title: 'Données protégées', desc: 'RGPD conforme — aucune revente ni partage publicitaire' },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <p className="font-raleway text-sm font-semibold uppercase tracking-widest text-or-doux mb-2">
                {item.title}
              </p>
              <p className="font-lato text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <a
          href="/discretion"
          className="inline-block mt-8 font-raleway text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors underline underline-offset-4"
        >
          En savoir plus sur notre politique de discrétion →
        </a>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ReassuranceBar />
      <CategoryGrid />
      <NewArrivals />
      <ReviewsSection />
      <DiscretionBanner />
      <InstagramSection />
    </>
  )
}
