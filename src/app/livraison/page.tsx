import type { Metadata } from 'next'
import Link from 'next/link'
import SectionTitle from '@/components/ui/SectionTitle'
import { Package, RotateCcw, Lock, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Livraison & Retours',
  description: 'Livraison discrète garantie, délais, frais et politique de retour sous 30 jours — Élégance Lingerie.',
}

export default function LivraisonPage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Expédition & Retours"
            title="Livraison & Retours"
            subtitle="Discrétion absolue à chaque étape, du colis au libellé bancaire."
          />
        </div>
      </div>

      <div className="container-max py-16 space-y-16 max-w-4xl">
        {/* Points forts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: Lock, title: 'Colis neutre', desc: 'Aucune mention lingerie sur l\'emballage' },
            { icon: Clock, title: '2-4 jours', desc: 'Livraison en France métropolitaine' },
            { icon: RotateCcw, title: '30 jours', desc: 'Délai de retour étendu' },
            { icon: Package, title: 'Retour gratuit', desc: 'Étiquette prépayée fournie' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="text-center p-5 bg-rose-pale/20 border border-rose-poudre/10">
                <Icon size={24} className="text-bordeaux mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-1">{item.title}</p>
                <p className="font-lato text-xs text-anthracite/50 leading-tight">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Livraison */}
        <section>
          <h2 className="font-playfair text-2xl text-anthracite mb-6">Modes de livraison</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-lato text-sm">
              <thead>
                <tr className="bg-anthracite text-white">
                  {['Mode', 'Délai', 'Frais', 'Suivi'].map((h) => (
                    <th key={h} className="font-raleway text-xs uppercase tracking-widest px-5 py-3 text-left">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Colissimo domicile', '2-4 jours ouvrés', 'Offert dès 60€, sinon 4,90€', 'Oui'],
                  ['Colissimo point relais', '2-4 jours ouvrés', 'Offert dès 40€, sinon 3,50€', 'Oui'],
                  ['Chronopost express', '24h (hors weekend)', '9,90€', 'Oui, temps réel'],
                  ['Belgique / Luxembourg', '3-5 jours ouvrés', '6,90€', 'Oui'],
                  ['Europe (autres pays)', '5-8 jours ouvrés', 'À partir de 8,90€', 'Oui'],
                ].map(([mode, delai, frais, suivi], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-rose-pale/10'}>
                    <td className="px-5 py-3 font-medium text-anthracite">{mode}</td>
                    <td className="px-5 py-3 text-anthracite/70">{delai}</td>
                    <td className="px-5 py-3 text-anthracite/70">{frais}</td>
                    <td className="px-5 py-3 text-anthracite/70">{suivi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Discrétion */}
        <section className="bg-anthracite p-8">
          <h2 className="font-playfair text-2xl text-white mb-6">Notre engagement discrétion</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { titre: 'Emballage externe', desc: 'Boîte ou enveloppe neutre sans logo ni mention lingerie. L\'expéditeur est indiqué sous un nom discret.' },
              { titre: 'Libellé bancaire', desc: 'Le débit sur votre relevé de compte apparaît sous un libellé neutre, sans mention de la boutique ni du type de produit.' },
              { titre: 'Facture optionnelle', desc: 'Sur demande, la facture peut être envoyée sans détail des produits achetés. Activez l\'option dans votre espace client.' },
            ].map((item) => (
              <div key={item.titre}>
                <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-rose-poudre mb-2">{item.titre}</p>
                <p className="font-lato text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Retours */}
        <section>
          <h2 className="font-playfair text-2xl text-anthracite mb-6">Politique de retours</h2>
          <div className="space-y-5 font-lato text-sm text-anthracite/70 leading-relaxed">
            <div className="flex items-start gap-3">
              <span className="text-bordeaux font-semibold mt-0.5 shrink-0">①</span>
              <div>
                <p className="font-semibold text-anthracite mb-1">Délai de 30 jours</p>
                <p>Vous disposez de 30 jours à compter de la réception pour retourner un article. Au-delà du délai légal de 14 jours, nous accordons ce délai étendu pour vous laisser le temps de vous décider sereinement.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-bordeaux font-semibold mt-0.5 shrink-0">②</span>
              <div>
                <p className="font-semibold text-anthracite mb-1">Conditions de retour</p>
                <p>Les articles doivent être en parfait état : non portés, non lavés, avec leurs étiquettes d'origine. Culottes, strings et shorties ne peuvent être retournés s'ils ont été déballés (sauf défaut).</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-bordeaux font-semibold mt-0.5 shrink-0">③</span>
              <div>
                <p className="font-semibold text-anthracite mb-1">Procédure de retour</p>
                <p>Contactez-nous par email ou WhatsApp pour obtenir votre étiquette de retour prépayée. Emballez l'article discrètement et déposez-le en point relais ou à domicile.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-bordeaux font-semibold mt-0.5 shrink-0">④</span>
              <div>
                <p className="font-semibold text-anthracite mb-1">Remboursement sous 14 jours</p>
                <p>Dès réception et vérification du retour, vous êtes remboursée sur votre moyen de paiement original. Un email de confirmation vous est envoyé à chaque étape.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <div className="bg-rose-pale/30 border border-rose-poudre/20 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-1">Une question sur votre livraison ?</p>
            <p className="font-lato text-sm text-anthracite/60">Notre équipe répond sous 24h ou immédiatement sur WhatsApp.</p>
          </div>
          <Link href="/contact" className="shrink-0 px-6 py-3 bg-bordeaux text-white font-raleway text-xs uppercase tracking-widest hover:bg-bordeaux-dark transition-colors">
            Nous contacter
          </Link>
        </div>
      </div>
    </>
  )
}
