import type { Metadata } from 'next'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'

export const metadata: Metadata = {
  title: 'Programme de fidélité',
  description: 'Programme de fidélité Élégance Lingerie — paliers Argent, Or et Platinum, avantages exclusifs et cadeaux d\'anniversaire.',
}

const PALIERS = [
  {
    nom: 'Argent',
    points: '50 points',
    seuil: 'dès votre inscription',
    color: 'from-gray-400 to-gray-300',
    textColor: 'text-gray-600',
    avantages: [
      'Accès aux promotions membres exclusives',
      'Cadeau d\'anniversaire (bon de 10€)',
      'Notifications de retour en stock en priorité',
      'Newsletter conseil morphologie personnalisée',
    ],
  },
  {
    nom: 'Or',
    points: '150 points',
    seuil: '150€ d\'achats cumulés',
    color: 'from-or-doux to-yellow-400',
    textColor: 'text-or-doux',
    avantages: [
      'Tout le palier Argent +',
      'Accès anticipé aux nouvelles collections (48h avant)',
      'Livraison offerte dès 40€ (au lieu de 60€)',
      'Cadeau d\'anniversaire majoré (bon de 20€)',
      'Échange de points contre des réductions (50 pts = 5€)',
    ],
  },
  {
    nom: 'Platinum',
    points: '300 points',
    seuil: '300€ d\'achats cumulés',
    color: 'from-bordeaux to-rose-poudre',
    textColor: 'text-bordeaux',
    highlight: true,
    avantages: [
      'Tout le palier Or +',
      'Livraison offerte sans minimum d\'achat',
      'Accès VIP : pré-commandes et éditions limitées',
      'Invitation aux événements boutique privés',
      'Cadeau d\'anniversaire premium (bon de 35€ + surprise)',
      'Conseillère dédiée pour vos questions et essayages',
      '1 retouche offerte par an (raccourcissement de bretelles)',
    ],
  },
]

export default function FidelitePage() {
  return (
    <>
      {/* Header */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-anthracite via-bordeaux-dark to-bordeaux overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-or-doux blur-3xl" />
        </div>
        <div className="container-max text-center relative z-10">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-or-doux mb-4">
            Récompenser votre fidélité
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white font-light mb-5">
            Programme Fidélité
          </h1>
          <p className="font-cormorant text-xl text-white/70 italic max-w-xl mx-auto">
            Parce que vos choix méritent d&apos;être récompensés — accès anticipé, cadeaux et avantages exclusifs.
          </p>
        </div>
      </div>

      {/* Comment ça marche */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            preTitle="Simple et transparent"
            title="Comment ça marche ?"
            subtitle="1€ dépensé = 1 point gagné. Les points s'accumulent et débloquent des paliers avec des avantages croissants."
            className="mb-14"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Créez votre compte', desc: 'Inscrivez-vous gratuitement et commencez à accumuler des points dès votre première commande.' },
              { step: '02', title: 'Accumulez des points', desc: '1€ = 1 point. Bonus points pour les avis clients (+10 pts), le parrainage (+50 pts), l\'anniversaire (+25 pts).' },
              { step: '03', title: 'Profitez de vos avantages', desc: 'Échangez vos points, accédez aux ventes privées et profitez des avantages exclusifs de votre palier.' },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-14 h-14 bg-bordeaux/10 flex items-center justify-center mx-auto mb-5">
                  <span className="font-playfair text-2xl text-bordeaux font-light">{step.step}</span>
                </div>
                <h3 className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-3">{step.title}</h3>
                <p className="font-lato text-sm text-anthracite/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paliers */}
      <section className="section-padding bg-beige-ivoire/40">
        <div className="container-max">
          <SectionTitle
            preTitle="3 paliers"
            title="Vos avantages par palier"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PALIERS.map((palier) => (
              <div
                key={palier.nom}
                className={`bg-white border ${palier.highlight ? 'border-bordeaux shadow-lg' : 'border-gray-100'} p-8 relative`}
              >
                {palier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-bordeaux text-white font-raleway text-[10px] uppercase tracking-widest px-4 py-1">
                    Populaire
                  </div>
                )}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${palier.color} mb-5`}>
                  <span className="font-playfair text-xl text-white font-light">{palier.nom.charAt(0)}</span>
                </div>
                <h3 className={`font-playfair text-2xl ${palier.textColor} mb-1`}>{palier.nom}</h3>
                <p className="font-raleway text-xs uppercase tracking-widest text-anthracite/40 mb-1">{palier.points}</p>
                <p className="font-lato text-xs text-anthracite/40 mb-6">{palier.seuil}</p>
                <ul className="space-y-2.5">
                  {palier.avantages.map((avantage, i) => (
                    <li key={i} className="flex items-start gap-2.5 font-lato text-sm text-anthracite/70">
                      <span className={`mt-1.5 shrink-0 ${palier.textColor}`}>✓</span>
                      {avantage}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-anthracite text-center">
        <div className="container-max">
          <h2 className="font-playfair text-3xl text-white mb-4">Rejoignez le programme dès aujourd&apos;hui</h2>
          <p className="font-lato text-sm text-white/60 mb-8 max-w-lg mx-auto">
            L&apos;inscription est gratuite, sans engagement, et vous accumulerez des points dès votre première visite.
          </p>
          <p className="font-raleway text-xs uppercase tracking-widest text-or-doux mb-6">
            Programme en cours de lancement — rejoignez la liste d&apos;attente
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-4 border border-white text-white hover:bg-white hover:text-anthracite font-raleway text-sm font-semibold uppercase tracking-widest transition-all duration-300"
          >
            M&apos;inscrire sur la liste d&apos;attente
          </Link>
        </div>
      </section>
    </>
  )
}
