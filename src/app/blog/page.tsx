import type { Metadata } from 'next'
import Link from 'next/link'
import { BLOG_POSTS } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'
import SectionTitle from '@/components/ui/SectionTitle'
import SafeImage from '@/components/ui/SafeImage'
import { Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Blog & Conseils',
  description: 'Conseils lingerie, guides tailles, tendances, inclusivité et éco-responsabilité — le blog d\'Élégance Lingerie.',
}

const CATEGORY_LABELS: Record<string, string> = {
  conseils: 'Conseils',
  tendances: 'Tendances',
  inclusivite: 'Inclusivité',
  'eco-responsabilite': 'Éco-responsabilité',
  guide: 'Guides',
}

export default function BlogPage() {
  const featured = BLOG_POSTS[0]
  const rest = BLOG_POSTS.slice(1)

  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Le blog"
            title="Conseils & Inspirations"
            subtitle="Morphologie, tendances, éco-responsabilité, inclusivité — les ressources de votre lingerie de confiance."
          />
        </div>
      </div>

      <div className="bg-white border-b border-gray-100 py-4 sticky top-16 md:top-20 z-20">
        <div className="container-max flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {['Tous', ...Object.values(CATEGORY_LABELS)].map((label) => (
            <button
              key={label}
              className="whitespace-nowrap font-raleway text-xs uppercase tracking-widest text-anthracite/50 hover:text-bordeaux pb-2 border-b-2 border-transparent hover:border-bordeaux transition-all duration-200 first:text-bordeaux first:border-bordeaux"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="container-max py-16 space-y-16">
        {/* Article vedette */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden border border-gray-100 hover:border-bordeaux/30 transition-colors duration-300"
        >
          <div className="relative aspect-video md:aspect-auto min-h-[280px] overflow-hidden bg-rose-pale/30">
            <SafeImage
              src={featured.image}
              alt={featured.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              fallbackGradient="from-bordeaux/20 via-rose-pale to-beige-ivoire"
            />
          </div>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-raleway text-[10px] uppercase tracking-widest text-bordeaux bg-bordeaux/10 px-2 py-1">
                {CATEGORY_LABELS[featured.category]}
              </span>
              <span className="font-lato text-xs text-anthracite/40">{formatDate(featured.publishedAt)}</span>
            </div>
            <h2 className="font-playfair text-2xl md:text-3xl text-anthracite group-hover:text-bordeaux transition-colors duration-200 leading-snug mb-4">
              {featured.title}
            </h2>
            <p className="font-lato text-sm text-anthracite/60 leading-relaxed mb-6">{featured.excerpt}</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-lato text-xs text-anthracite/40">
                <Clock size={12} />
                {featured.readingTime} min de lecture
              </span>
              <span className="font-raleway text-xs uppercase tracking-widest text-bordeaux group-hover:underline underline-offset-4">
                Lire l&apos;article →
              </span>
            </div>
          </div>
        </Link>

        {/* Grille articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {rest.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group border border-gray-100 hover:border-bordeaux/30 transition-colors duration-300 overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-rose-pale/20">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackGradient="from-rose-poudre/20 via-rose-pale to-beige-ivoire"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-raleway text-[10px] uppercase tracking-widest text-bordeaux bg-bordeaux/10 px-2 py-0.5">
                    {CATEGORY_LABELS[post.category]}
                  </span>
                  <span className="flex items-center gap-1 font-lato text-xs text-anthracite/40">
                    <Clock size={10} />
                    {post.readingTime} min
                  </span>
                </div>
                <h3 className="font-playfair text-lg text-anthracite group-hover:text-bordeaux transition-colors duration-200 leading-snug mb-3">
                  {post.title}
                </h3>
                <p className="font-lato text-sm text-anthracite/60 leading-relaxed line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
