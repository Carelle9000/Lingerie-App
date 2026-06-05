import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { BLOG_POSTS } from '@/lib/mock-data'
import { ARTICLE_CONTENT } from '@/lib/blog-articles'
import { BLOG_IMAGES } from '@/lib/images'
import { formatDate } from '@/lib/utils'
import SafeImage from '@/components/ui/SafeImage'
import SectionTitle from '@/components/ui/SectionTitle'
import { Clock, Tag, ArrowLeft } from 'lucide-react'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

const CATEGORY_LABELS: Record<string, string> = {
  conseils: 'Conseils',
  tendances: 'Tendances',
  inclusivite: 'Inclusivité',
  'eco-responsabilite': 'Éco-responsabilité',
  guide: 'Guides',
}

export default function BlogArticlePage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const article = ARTICLE_CONTENT[params.slug]
  const img = BLOG_IMAGES[params.slug]
  const related = BLOG_POSTS.filter((p) => p.slug !== params.slug && p.category === post.category).slice(0, 2)

  return (
    <>
      {/* Hero article */}
      <div className="relative h-64 md:h-96 overflow-hidden mt-16 md:mt-20">
        <SafeImage
          src={img?.src ?? ''}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          fallbackGradient="from-bordeaux/20 via-rose-pale to-beige-ivoire"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
        <div className="absolute inset-0 flex flex-col justify-end container-max pb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-raleway text-[10px] uppercase tracking-widest text-white bg-bordeaux px-2 py-1">
              {CATEGORY_LABELS[post.category]}
            </span>
            <span className="flex items-center gap-1.5 font-lato text-xs text-white/70">
              <Clock size={12} />
              {post.readingTime} min de lecture
            </span>
            <span className="font-lato text-xs text-white/50">{formatDate(post.publishedAt)}</span>
          </div>
          <h1 className="font-playfair text-3xl md:text-5xl text-white font-light leading-tight max-w-3xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="container-max py-16">
        <div className="max-w-3xl mx-auto">
          {/* Retour */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-raleway text-xs uppercase tracking-widest text-anthracite/40 hover:text-bordeaux transition-colors mb-10"
          >
            <ArrowLeft size={14} />
            Retour au blog
          </Link>

          {/* Introduction */}
          {article && (
            <p className="font-cormorant text-xl italic text-anthracite/80 leading-relaxed border-l-2 border-bordeaux pl-6 mb-10">
              {article.intro}
            </p>
          )}

          {/* Corps de l'article */}
          {article ? (
            <div className="space-y-6 font-lato text-base text-anthracite/80 leading-relaxed">
              {article.sections.map((section, i) => {
                if (section.type === 'heading') {
                  return (
                    <h2 key={i} className="font-playfair text-2xl md:text-3xl text-anthracite mt-10 mb-4 first:mt-0">
                      {section.content}
                    </h2>
                  )
                }
                if (section.type === 'paragraph') {
                  return <p key={i}>{section.content}</p>
                }
                if (section.type === 'list') {
                  return (
                    <div key={i}>
                      {section.content && (
                        <p className="font-raleway text-sm font-semibold uppercase tracking-widest text-bordeaux mb-3">
                          {section.content}
                        </p>
                      )}
                      <ul className="space-y-2">
                        {section.items?.map((item, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <span className="text-bordeaux mt-1.5 shrink-0">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                }
                if (section.type === 'tip') {
                  return (
                    <div key={i} className="bg-rose-pale/40 border-l-4 border-rose-poudre p-5 rounded-r-sm">
                      <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-rose-poudre mb-2">
                        Le conseil d&apos;Élégance
                      </p>
                      <p className="font-lato text-sm text-anthracite/80 italic">{section.content}</p>
                    </div>
                  )
                }
                if (section.type === 'cta') {
                  return (
                    <div key={i} className="bg-beige-ivoire/60 border border-or-doux/30 p-6 text-center my-8">
                      <p className="font-cormorant text-lg italic text-anthracite/80 mb-4">{section.content}</p>
                      {section.href && (
                        <Link
                          href={section.href}
                          className="inline-flex items-center justify-center px-8 py-3 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors"
                        >
                          Découvrir →
                        </Link>
                      )}
                    </div>
                  )
                }
                return null
              })}
            </div>
          ) : (
            <div className="prose max-w-none">
              <p className="font-cormorant text-xl italic text-anthracite/80 mb-6">{post.excerpt}</p>
              <p className="font-lato text-base text-anthracite/60">
                L&apos;article complet sera disponible prochainement. En attendant, découvrez nos autres conseils.
              </p>
            </div>
          )}

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-100 flex items-center flex-wrap gap-3">
            <Tag size={14} className="text-anthracite/30" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="font-raleway text-[11px] uppercase tracking-widest text-anthracite/50 bg-gray-50 px-3 py-1 border border-gray-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Articles similaires */}
      {related.length > 0 && (
        <section className="bg-beige-ivoire/40 border-t border-gray-100 section-padding">
          <div className="container-max">
            <SectionTitle
              preTitle="Continuer à lire"
              title="Articles similaires"
              className="mb-10"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {related.map((article) => {
                const relImg = BLOG_IMAGES[article.slug]
                return (
                  <Link
                    key={article.id}
                    href={`/blog/${article.slug}`}
                    className="group border border-gray-100 hover:border-bordeaux/30 transition-colors overflow-hidden bg-white"
                  >
                    <div className="relative aspect-[16/9] bg-rose-pale/20 overflow-hidden">
                      <SafeImage
                        src={relImg?.src ?? ''}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        fallbackGradient="from-rose-poudre/20 via-rose-pale to-beige-ivoire"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-playfair text-lg text-anthracite group-hover:text-bordeaux transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="font-raleway text-xs uppercase tracking-widest text-bordeaux mt-2">
                        Lire →
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
