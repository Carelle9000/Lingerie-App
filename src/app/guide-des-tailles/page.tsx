import type { Metadata } from 'next'
import BraCalculator from '@/components/products/BraCalculator'
import SectionTitle from '@/components/ui/SectionTitle'
import { SIZE_CHART, BRA_SIZE_CHART } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Guide des tailles',
  description: 'Guide complet des tailles lingerie — calculateur de taille soutien-gorge, tableau de correspondances internationales FR/UK/US/EU/IT, FAQ mensuration.',
}

export default function SizeGuidePage() {
  const sizes = Object.entries(SIZE_CHART)

  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Aide au choix"
            title="Guide des tailles"
            subtitle="Mesurez-vous, comparez, trouvez la taille parfaite. Notre équipe est disponible pour tout conseil complémentaire."
          />
        </div>
      </div>

      <div className="container-max py-16 space-y-16">
        {/* Bra calculator — client component */}
        <section>
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-8">
            Calculateur soutien-gorge
          </h2>
          <BraCalculator />
        </section>

        {/* Bra size table */}
        <section>
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-4">
            Tableau des bonnets
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-6">Correspondances tour de poitrine — sous-poitrine — bonnet</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-bordeaux text-white">
                  <th className="font-raleway text-xs uppercase tracking-widest px-4 py-3 text-left">Tour sous-poitrine</th>
                  {BRA_SIZE_CHART.cups.map((cup) => (
                    <th key={cup} className="font-raleway text-xs uppercase tracking-widest px-4 py-3 text-center">{cup}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BRA_SIZE_CHART.bands.map((band, i) => (
                  <tr key={band} className={i % 2 === 0 ? 'bg-white' : 'bg-rose-pale/20'}>
                    <td className="font-raleway text-xs font-semibold px-4 py-3 text-bordeaux border-r border-gray-100">
                      {band} cm
                    </td>
                    {BRA_SIZE_CHART.cups.map((cup) => (
                      <td key={cup} className="font-lato text-xs px-4 py-3 text-center text-anthracite/70">
                        {band}{cup}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Ready-to-wear size chart */}
        <section>
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-4">
            Correspondances — Prêt-à-porter
          </h2>
          <p className="font-lato text-sm text-anthracite/60 mb-6">Culottes, shorties, nuisettes, pyjamas</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-anthracite text-white">
                  {['FR', 'EU', 'UK', 'US', 'IT'].map((col) => (
                    <th key={col} className="font-raleway text-xs uppercase tracking-widest px-5 py-3 text-center">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map(([fr, rest], i) => (
                  <tr key={fr} className={i % 2 === 0 ? 'bg-white' : 'bg-rose-pale/20'}>
                    <td className="font-raleway text-xs font-semibold px-5 py-3 text-center text-bordeaux">{fr}</td>
                    <td className="font-lato text-xs px-5 py-3 text-center text-anthracite/70">{rest.eu}</td>
                    <td className="font-lato text-xs px-5 py-3 text-center text-anthracite/70">{rest.uk}</td>
                    <td className="font-lato text-xs px-5 py-3 text-center text-anthracite/70">{rest.us}</td>
                    <td className="font-lato text-xs px-5 py-3 text-center text-anthracite/70">{rest.it}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="font-playfair text-2xl md:text-3xl text-anthracite mb-8">Questions fréquentes</h2>
          <div className="space-y-5 max-w-2xl">
            {[
              {
                q: 'Que faire si je suis entre deux tailles ?',
                a: 'Prenez toujours la taille supérieure. Il est plus facile d\'ajuster avec les agrafes d\'un soutien-gorge ou le retour d\'une culotte taille haute que de porter quelque chose de trop serré.',
              },
              {
                q: 'Comment savoir si mon bonnet est bon ?',
                a: 'Le bonnet est bon si votre poitrine est entièrement maintenue sans déborder, sans espace vide. Les armatures doivent reposer à plat sur les côtes, pas sur la poitrine.',
              },
              {
                q: 'Mes tailles varient selon les marques. Pourquoi ?',
                a: 'Les grilles de tailles ne sont pas standardisées entre les marques. Notre guide est basé sur vos mensurations réelles, pas sur une taille étiquette. Mesurez-vous à chaque nouveau fournisseur.',
              },
              {
                q: 'Proposez-vous des conseils pour les tailles difficiles à trouver ?',
                a: 'Absolument. Notre équipe est formée pour conseiller les bonnets F, G, H et les grandes tailles. Contactez-nous par WhatsApp ou prenez rendez-vous pour un accompagnement complet.',
              },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 pb-5">
                <h3 className="font-raleway text-sm font-semibold text-anthracite mb-2">{faq.q}</h3>
                <p className="font-lato text-sm text-anthracite/60 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
