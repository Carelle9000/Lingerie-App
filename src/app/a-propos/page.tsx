import type { Metadata } from 'next'
import SectionTitle from '@/components/ui/SectionTitle'
import SafeImage from '@/components/ui/SafeImage'
import { TEAM_IMAGES } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Notre Histoire',
  description: 'Découvrez l\'histoire d\'Élégance Lingerie — une boutique née de la passion pour la beauté inclusive, la qualité et la discrétion.',
}

const VALUES = [
  { title: 'Inclusivité', desc: 'Toutes les morphologies, du XS au 5XL+, du bonnet A au H. Parce que chaque corps mérite de belles choses.' },
  { title: 'Qualité', desc: 'Chaque pièce est sélectionnée pour sa matière, sa coupe, sa durabilité. Nous préférons moins vendre mieux.' },
  { title: 'Discrétion', desc: 'Votre intimité est sacrée. Colis neutre, paiement discret, données protégées. Notre promesse absolue.' },
  { title: 'Éco-responsabilité', desc: 'Collections éco, emballages recyclés, partenaires locaux. Nous agissons concrètement, sans greenwashing.' },
]

const TEAM = [
  {
    name: 'Sophie Mercier',
    role: 'Fondatrice & Directrice Artistique',
    bio: 'Passionnée de mode intime depuis 15 ans, Sophie a créé Élégance pour combler un vide : une lingerie belle, inclusive et discrète, accessible à toutes les femmes.',
    gradient: 'from-bordeaux/20 via-rose-pale to-beige-ivoire',
  },
  {
    name: 'Laure Dubois',
    role: 'Experte Conseil & Guide Morphologie',
    bio: 'Lingère certifiée, Laure accompagne chaque cliente pour trouver la coupe parfaite. Sa philosophie : chaque corps a une solution, notre rôle est de la trouver.',
    gradient: 'from-rose-poudre/30 via-rose-pale to-beige-ivoire',
  },
  {
    name: 'Camille Martin',
    role: 'Responsable Collections Éco',
    bio: 'Militante textile durable, Camille sélectionne nos partenaires éco-responsables et veille à ce que nos engagements environnementaux soient réels et mesurables.',
    gradient: 'from-green-800/10 via-beige-ivoire to-rose-pale',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-bordeaux-dark via-bordeaux to-anthracite overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-rose-poudre blur-3xl" />
        </div>
        <div className="container-max text-center relative z-10">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-4">
            Notre histoire
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white font-light mb-6 leading-tight">
            Née d&apos;une passion,
            <br />
            <em className="italic text-rose-poudre">grandie avec vous</em>
          </h1>
          <p className="font-cormorant text-xl text-white/70 italic max-w-2xl mx-auto leading-relaxed">
            Élégance Lingerie est née en 2018 d&apos;une conviction simple : chaque femme mérite de se sentir belle, quelle que soit sa morphologie, sans compromis sur la qualité ni sur la discrétion.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mx-auto">
            <SectionTitle
              preTitle="Le point de départ"
              title="L&apos;histoire d&apos;Élégance"
              align="left"
              className="mb-10"
            />
            <div className="space-y-6 font-lato text-base text-anthracite/80 leading-relaxed">
              <p>
                En 2018, Sophie Mercier cherchait simplement un soutien-gorge beau et confortable en bonnet E. Après des dizaines de boutiques et d&apos;heures passées en ligne, la conclusion s&apos;est imposée : il n&apos;existait pas de lieu qui combine élégance visuelle, tailles réellement inclusives et discrétion totale.
              </p>
              <p>
                Élégance est née de cette frustration transformée en mission. Après deux ans de travail avec des lingères certifiées, des fournisseurs éthiques et des femmes de toutes morphologies, la boutique a ouvert ses portes — physiques et digitales.
              </p>
              <p>
                Aujourd&apos;hui, plus de 3 000 clientes font confiance à Élégance pour leurs achats les plus intimes. Notre NPS est à 87/100. Et notre engagement initial n&apos;a pas changé d&apos;un iota.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-beige-ivoire/50">
        <div className="container-max">
          <SectionTitle
            preTitle="Ce qui nous guide"
            title="Nos valeurs fondamentales"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <div key={value.title} className="bg-white p-8 border border-gray-100">
                <div className="w-10 h-0.5 bg-bordeaux mb-5" />
                <h3 className="font-raleway text-sm font-semibold uppercase tracking-widest text-bordeaux mb-3">
                  {value.title}
                </h3>
                <p className="font-lato text-sm text-anthracite/70 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            preTitle="L&apos;équipe"
            title="Des femmes passionnées"
            subtitle="Derrière chaque conseil, chaque sélection, il y a des personnes engagées."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <div key={member.name} className="text-center">
                <div className="w-32 h-32 rounded-full mx-auto mb-5 overflow-hidden relative bg-gradient-to-br from-rose-pale to-beige-ivoire">
                  {TEAM_IMAGES[i] ? (
                    <SafeImage
                      src={TEAM_IMAGES[i].src}
                      alt={TEAM_IMAGES[i].alt}
                      fill
                      sizes="128px"
                      className="object-cover"
                      fallbackGradient={member.gradient}
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center font-cormorant text-4xl text-white/30">
                      {member.name.charAt(0)}
                    </span>
                  )}
                </div>
                <h3 className="font-playfair text-xl text-anthracite mb-1">{member.name}</h3>
                <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-rose-poudre mb-4">
                  {member.role}
                </p>
                <p className="font-lato text-sm text-anthracite/60 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco engagement */}
      <section className="section-padding bg-anthracite">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center">
            <SectionTitle
              preTitle="Notre planète"
              title="Engagements éco-responsables"
              light
              className="mb-10"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              {[
                { label: 'Certifications matières', items: ['GOTS (coton bio)', 'Oeko-Tex Standard 100', 'FSC (bambou/viscose)'] },
                { label: 'Emballages', items: ['100% recyclé et recyclable', 'Encres végétales', 'Aucun plastique inutile'] },
                { label: 'Engagement social', items: ['Fabricants audités', 'Salaires équitables', 'Partenaires locaux France'] },
              ].map((col) => (
                <div key={col.label} className="bg-white/5 border border-white/10 p-6">
                  <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-rose-poudre mb-4">
                    {col.label}
                  </p>
                  <ul className="space-y-2">
                    {col.items.map((item) => (
                      <li key={item} className="font-lato text-sm text-white/60 flex items-start gap-2">
                        <span className="text-or-doux mt-1">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
