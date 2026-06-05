import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité RGPD d\'Élégance Lingerie — données collectées, finalités, droits des utilisatrices.',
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

export default function ConfidentialitePage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max max-w-4xl">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">RGPD & Vie privée</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-anthracite">Politique de confidentialité</h1>
          <p className="font-lato text-sm text-anthracite/50 mt-3">Conforme au Règlement (UE) 2016/679 (RGPD) — Dernière mise à jour : janvier 2025</p>
        </div>
      </div>

      <div className="container-max max-w-4xl py-16">
        <div className="bg-bordeaux/5 border border-bordeaux/20 p-5 mb-10">
          <p className="font-raleway text-xs font-semibold uppercase tracking-widest text-bordeaux mb-2">Notre engagement</p>
          <p className="font-lato text-sm text-anthracite/70 leading-relaxed">
            La discrétion est une valeur cardinale de notre boutique. Nous collectons uniquement les données strictement nécessaires, ne les revendons jamais à des tiers publicitaires, et vous garantissons un contrôle total sur vos informations personnelles.
          </p>
        </div>

        <Section title="1. Responsable du traitement">
          <p><span className="font-medium text-anthracite">[NOM DE LA BOUTIQUE]</span>, dont le siège est situé <span className="font-medium">[ADRESSE]</span>, est responsable du traitement de vos données personnelles.</p>
          <p>Contact DPO (Délégué à la Protection des Données) : <a href="mailto:dpo@elegance-lingerie.fr" className="text-bordeaux">dpo@elegance-lingerie.fr</a></p>
        </Section>

        <Section title="2. Données collectées et finalités">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="bg-beige-ivoire">
                  <th className="text-left p-3 font-raleway uppercase tracking-widest text-anthracite border border-gray-100">Catégorie de données</th>
                  <th className="text-left p-3 font-raleway uppercase tracking-widest text-anthracite border border-gray-100">Finalité</th>
                  <th className="text-left p-3 font-raleway uppercase tracking-widest text-anthracite border border-gray-100">Base légale</th>
                  <th className="text-left p-3 font-raleway uppercase tracking-widest text-anthracite border border-gray-100">Durée</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Coordonnées (nom, email)', 'Traitement des demandes de contact', 'Intérêt légitime', '3 ans'],
                  ['Email newsletter', 'Envoi de communications commerciales', 'Consentement', 'Jusqu\'au désabonnement'],
                  ['Données de connexion (IP, logs)', 'Sécurité du site, lutte contre la fraude', 'Intérêt légitime', '12 mois'],
                  ['Cookies analytiques', 'Mesure d\'audience anonymisée', 'Consentement', '13 mois max'],
                  ['Données tailles enregistrées', 'Personnalisation des recommandations', 'Consentement', 'Durée du compte'],
                ].map(([cat, fin, base, duree], i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-rose-pale/10'}>
                    <td className="p-3 border border-gray-100">{cat}</td>
                    <td className="p-3 border border-gray-100">{fin}</td>
                    <td className="p-3 border border-gray-100">{base}</td>
                    <td className="p-3 border border-gray-100">{duree}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="3. Partage des données">
          <p>Nous ne vendons jamais vos données à des tiers. Les données peuvent être partagées uniquement avec :</p>
          <ul className="space-y-2 mt-3">
            {[
              'Nos prestataires techniques (hébergeur, service email) dans le cadre strict de leurs missions',
              'Les autorités judiciaires ou administratives sur demande légalement fondée',
              'Aucune donnée relative à vos achats de lingerie ne sera jamais partagée à des fins publicitaires sans votre consentement explicite',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-bordeaux mt-1">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="4. Vos droits (RGPD)">
          <p>Conformément au RGPD, vous disposez des droits suivants :</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {[
              { droit: 'Droit d\'accès', desc: 'Obtenir une copie de vos données personnelles' },
              { droit: 'Droit de rectification', desc: 'Corriger des données inexactes ou incomplètes' },
              { droit: 'Droit à l\'effacement', desc: 'Demander la suppression de vos données (sous conditions)' },
              { droit: 'Droit à la portabilité', desc: 'Recevoir vos données dans un format structuré' },
              { droit: 'Droit d\'opposition', desc: 'Vous opposer au traitement basé sur l\'intérêt légitime' },
              { droit: 'Droit de limitation', desc: 'Suspendre le traitement dans certains cas' },
            ].map((r, i) => (
              <div key={i} className="bg-beige-ivoire/40 p-3 border border-gray-100">
                <p className="font-raleway text-xs font-semibold text-bordeaux mb-1">{r.droit}</p>
                <p className="text-xs text-anthracite/60">{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4">Pour exercer vos droits : <a href="mailto:dpo@elegance-lingerie.fr" className="text-bordeaux underline underline-offset-2">dpo@elegance-lingerie.fr</a>. Nous répondons sous 30 jours.</p>
          <p>Si vous estimez que vos droits n'ont pas été respectés, vous pouvez introduire une réclamation auprès de la <a href="https://www.cnil.fr" className="text-bordeaux underline underline-offset-2" target="_blank" rel="noopener noreferrer">CNIL</a>.</p>
        </Section>

        <Section title="5. Sécurité des données">
          <p>Nous mettons en œuvre des mesures techniques et organisationnelles appropriées : chiffrement SSL/TLS de toutes les communications, chiffrement AES-256 des données sensibles en base, accès restreint aux données par le personnel autorisé, sauvegardes automatiques quotidiennes, journaux d'accès anonymisés.</p>
        </Section>

        <Section title="6. Spécificités lingerie et discrétion">
          <p>Les données relatives à vos achats ou préférences de lingerie sont traitées avec une attention particulière à leur caractère sensible et intime :</p>
          <ul className="space-y-2 mt-2">
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Aucune publicité ciblée lingerie sur les réseaux sociaux sans consentement explicite et révocable</span></li>
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Emails de confirmation sans mention du type de produit si option activée</span></li>
            <li className="flex items-start gap-2"><span className="text-bordeaux mt-1">·</span><span>Historique d'achats non visible dans vos emails ou SMS sauf demande explicite</span></li>
          </ul>
        </Section>
      </div>
    </>
  )
}
