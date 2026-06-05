import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de cookies',
  description: 'Politique de gestion des cookies d\'Élégance Lingerie — types, finalités, durée et gestion du consentement.',
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-raleway text-sm font-semibold uppercase tracking-[0.2em] text-bordeaux mb-4 pb-2 border-b border-gray-100">
        {title}
      </h2>
      <div className="font-lato text-sm text-anthracite/70 leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  )
}

export default function CookiesPage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max max-w-4xl">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">Transparence & contrôle</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-anthracite">Politique de cookies</h1>
          <p className="font-lato text-sm text-anthracite/50 mt-3">Conforme CNIL — Dernière mise à jour : janvier 2025</p>
        </div>
      </div>

      <div className="container-max max-w-4xl py-16">
        <Section title="Qu'est-ce qu'un cookie ?">
          <p>Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, mobile, tablette) lors de votre visite sur notre site. Il permet de mémoriser des informations sur votre navigation et de vous reconnaître lors de vos prochaines visites.</p>
        </Section>

        <Section title="Catégories de cookies utilisés">
          <div className="space-y-4">
            {[
              {
                category: '1. Cookies strictement nécessaires',
                badge: 'Toujours actifs',
                badgeColor: 'bg-green-700',
                description: 'Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.',
                examples: ['Session de connexion (espace client)', 'Mémorisation du consentement cookies', 'Protection CSRF (sécurité)'],
                duration: 'Session ou 12 mois max',
              },
              {
                category: '2. Cookies de mesure d\'audience',
                badge: 'Consentement requis',
                badgeColor: 'bg-anthracite',
                description: 'Ces cookies permettent d\'analyser l\'utilisation du site de manière anonymisée pour améliorer nos services.',
                examples: ['Google Analytics 4 (données anonymisées)', 'Hotjar (cartes de chaleur anonymes)'],
                duration: '13 mois maximum (CNIL)',
              },
              {
                category: '3. Cookies de personnalisation',
                badge: 'Consentement requis',
                badgeColor: 'bg-anthracite',
                description: 'Permettent de mémoriser vos préférences (taille, langue, produits consultés) pour personnaliser votre expérience.',
                examples: ['Taille sauvegardée pour les recommandations', 'Produits récemment consultés'],
                duration: '6 mois',
              },
              {
                category: '4. Cookies marketing',
                badge: 'Non utilisés',
                badgeColor: 'bg-bordeaux',
                description: 'Nous n\'utilisons PAS de cookies publicitaires ciblés. Aucun cookie lingerie ne sera partagé avec des régies publicitaires sans votre consentement explicite.',
                examples: [],
                duration: '—',
              },
            ].map((c, i) => (
              <div key={i} className="border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-raleway text-sm font-semibold text-anthracite">{c.category}</h3>
                  <span className={`shrink-0 font-raleway text-[10px] uppercase tracking-widest text-white px-2 py-0.5 ${c.badgeColor}`}>
                    {c.badge}
                  </span>
                </div>
                <p className="text-xs text-anthracite/60 mb-3">{c.description}</p>
                {c.examples.length > 0 && (
                  <ul className="text-xs space-y-1">
                    {c.examples.map((ex, j) => (
                      <li key={j} className="flex items-start gap-2 text-anthracite/50">
                        <span className="text-bordeaux mt-0.5">·</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="text-xs text-anthracite/40 mt-3 font-medium">Durée de conservation : {c.duration}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Gérer vos préférences">
          <p>Vous pouvez à tout moment modifier vos préférences de cookies :</p>
          <ul className="space-y-2 mt-3">
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Via notre bandeau de consentement (accessible depuis le lien en bas de page)</span></li>
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Via les paramètres de votre navigateur (instructions sur le site de la CNIL)</span></li>
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Via votre espace client si vous êtes connectée</span></li>
          </ul>
          <p className="mt-3">Le refus des cookies non-essentiels n'affecte pas l'accès au site ni la qualité du service.</p>
        </Section>
      </div>
    </>
  )
}
