import type { Metadata } from 'next'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'
import { Lock, ShieldCheck, EyeOff, Package } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Notre Engagement Discrétion',
  description: 'Élégance Lingerie s\'engage pour une discrétion absolue à chaque étape : colis neutre, paiement confidentiel, données protégées.',
}

export default function DiscretionPage() {
  return (
    <>
      {/* Header */}
      <div className="relative pt-32 pb-20 bg-gradient-to-br from-anthracite-dark via-anthracite to-bordeaux overflow-hidden">
        <div className="container-max text-center relative z-10">
          <Lock size={40} className="text-rose-poudre mx-auto mb-5" strokeWidth={1} />
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-4">
            Notre promesse absolue
          </p>
          <h1 className="font-playfair text-5xl md:text-6xl text-white font-light mb-5">
            Notre Engagement Discrétion
          </h1>
          <p className="font-cormorant text-xl text-white/70 italic max-w-xl mx-auto leading-relaxed">
            La lingerie est intime. Ce que vous achetez, comment vous le portez, vos préférences — tout cela vous appartient. Votre vie privée est notre priorité absolue.
          </p>
        </div>
      </div>

      {/* 4 piliers */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Package,
                titre: 'Colis neutre et discret',
                details: [
                  'Emballage externe : boîte ou enveloppe kraft sans logo ni mention lingerie',
                  'Expéditeur indiqué sous un nom neutre et discret',
                  'Aucune description du contenu sur l\'emballage',
                  'Intérieur : papier de soie, ruban, présentation soignée — sans excès de branding visible',
                ],
              },
              {
                icon: Lock,
                titre: 'Paiement confidentiel',
                details: [
                  'Libellé bancaire neutre sur votre relevé de compte — sans mention de la boutique ni du type de produit',
                  'Paiement 3D Secure pour votre sécurité',
                  'Aucune publicité ciblée lingerie sur vos réseaux sociaux suite à un achat',
                  'Option facture sans détail produit activable depuis votre espace client',
                ],
              },
              {
                icon: EyeOff,
                titre: 'Communications discrètes',
                details: [
                  'Emails de confirmation et de suivi avec objet neutre ("Votre commande" sans détail)',
                  'SMS de livraison sans mention du contenu',
                  'Newsletter séparée du suivi de commandes — désabonnement indépendant',
                  'Aucune publicité reciblée sans votre consentement explicite',
                ],
              },
              {
                icon: ShieldCheck,
                titre: 'Données personnelles protégées',
                details: [
                  'Données de navigation et d\'achat chiffrées (AES-256)',
                  'Aucune revente ni partage de vos données avec des tiers publicitaires',
                  'Historique d\'achats non visible dans les emails ou SMS par défaut',
                  'Suppression de compte et de toutes les données sur simple demande (30 jours)',
                  'Conformité RGPD vérifiée annuellement par un DPO externe',
                ],
              },
            ].map((pilier) => {
              const Icon = pilier.icon
              return (
                <div key={pilier.titre} className="border border-gray-100 p-8">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 bg-bordeaux/10 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-bordeaux" strokeWidth={1.5} />
                    </div>
                    <h2 className="font-playfair text-xl text-anthracite">{pilier.titre}</h2>
                  </div>
                  <ul className="space-y-3">
                    {pilier.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 font-lato text-sm text-anthracite/70">
                        <span className="text-bordeaux mt-1 shrink-0">·</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ discrétion */}
      <section className="section-padding bg-beige-ivoire/40">
        <div className="container-max max-w-3xl">
          <SectionTitle
            preTitle="Questions fréquentes"
            title="Discrétion en pratique"
            className="mb-10"
          />
          <div className="space-y-5 font-lato text-sm leading-relaxed">
            {[
              { q: 'Ma famille peut-elle voir ce que j\'ai commandé ?', r: 'Non. Le colis est indifférenciable de tout autre colis standard. Si vous optez pour la livraison en point relais, le destinataire voit uniquement votre nom et la référence de commande, sans contenu.' },
              { q: 'Mon partenaire verra-t-il l\'achat sur notre relevé bancaire commun ?', r: 'Le libellé sur le relevé bancaire est neutre, sans mention de lingerie ni du nom de la boutique. Il affiche un nom commercial discret que nous communiquons sur demande.' },
              { q: 'Vais-je recevoir des publicités lingerie sur Instagram ou Google ?', r: 'Non, sauf si vous avez explicitement accepté le partage de données marketing dans vos préférences. Par défaut, aucune donnée relative à votre visite ou achat n\'est transmise aux régies publicitaires.' },
              { q: 'Comment supprimer entièrement mon compte et mes données ?', r: 'Envoyez un email à dpo@elegance-lingerie.fr avec "Suppression de compte" en objet. Nous supprimons l\'intégralité de vos données dans les 30 jours et vous confirmons par email.' },
            ].map((item, i) => (
              <div key={i} className="border-b border-gray-100 pb-5">
                <p className="font-raleway text-sm font-semibold text-anthracite mb-2">{item.q}</p>
                <p className="text-anthracite/60">{item.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-bordeaux py-12 text-center">
        <div className="container-max">
          <p className="font-raleway text-xs uppercase tracking-widest text-rose-poudre mb-3">Questions ? Doutes ?</p>
          <h2 className="font-playfair text-2xl text-white mb-4">Notre équipe est là pour vous rassurer</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <Link href="/contact" className="px-8 py-3 border border-white text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-white hover:text-bordeaux transition-all duration-300">
              Nous contacter
            </Link>
            <Link href="/confidentialite" className="font-raleway text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors underline underline-offset-4">
              Politique de confidentialité complète
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
