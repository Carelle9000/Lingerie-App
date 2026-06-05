import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Conditions Générales de Vente',
  description: 'CGV d\'Élégance Lingerie — commandes, paiement, livraison, retours et remboursements.',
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

export default function CGVPage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max max-w-4xl">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">Vos droits</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-anthracite">Conditions Générales de Vente</h1>
          <p className="font-lato text-sm text-anthracite/50 mt-3">Version en vigueur depuis janvier 2025 — <span className="bg-yellow-100 px-1 font-mono text-xs">[À mettre à jour à chaque modification]</span></p>
        </div>
      </div>

      <div className="container-max max-w-4xl py-16">
        <div className="bg-or-doux/10 border border-or-doux/30 p-4 mb-10 font-lato text-sm text-anthracite/70">
          <strong className="text-anthracite">Note :</strong> Ces CGV sont un modèle à compléter. Les champs <span className="bg-yellow-100 px-1 font-mono text-xs">[À REMPLIR]</span> doivent être adaptés à votre situation réelle avant publication.
        </div>

        <Section title="Article 1 — Objet et champ d'application">
          <p>Les présentes Conditions Générales de Vente (CGV) régissent les relations contractuelles entre <span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DE LA BOUTIQUE]</span> (ci-après « le Vendeur ») et tout client effectuant un achat via le site www.<span className="bg-yellow-100 px-1 font-mono text-xs">[DOMAINE]</span>.fr (ci-après « le Site »).</p>
          <p>Le client reconnaît avoir pris connaissance des présentes CGV avant de valider sa commande. La validation de la commande vaut acceptation des CGV.</p>
        </Section>

        <Section title="Article 2 — Produits et disponibilité">
          <p>Les produits présentés sur le Site sont des articles de lingerie et mode intime. Les photos sont les plus fidèles possibles, mais des variations légères de couleur peuvent exister selon les écrans.</p>
          <p>Les produits sont proposés dans la limite des stocks disponibles. En cas d'indisponibilité après validation de commande, le client sera informé dans les 24h ouvrées et pourra choisir entre un échange, un avoir ou un remboursement complet.</p>
        </Section>

        <Section title="Article 3 — Prix">
          <p>Les prix sont indiqués en euros TTC (Toutes Taxes Comprises). <span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DE LA BOUTIQUE]</span> se réserve le droit de modifier ses prix à tout moment, mais les produits sont facturés sur la base des tarifs en vigueur au moment de la validation de la commande.</p>
          <p><strong className="text-anthracite">Prix identiques quelle que soit la taille</strong> : aucun supplément pour les grandes tailles (44 à 56+).</p>
        </Section>

        <Section title="Article 4 — Commande">
          <p>La commande est définitivement validée lors du paiement complet. Un email de confirmation est envoyé dans les 30 minutes suivant la validation, sans mention du type de produit si l'option discrétion est activée.</p>
          <p>Le Vendeur se réserve le droit d'annuler toute commande suspecte ou frauduleuse, avec remboursement intégral.</p>
        </Section>

        <Section title="Article 5 — Paiement">
          <p>Les moyens de paiement acceptés : carte bancaire (Visa, Mastercard), PayPal, Apple Pay, Google Pay. Paiement en <span className="bg-yellow-100 px-1 font-mono text-xs">[2x / 3x]</span> sans frais disponible via <span className="bg-yellow-100 px-1 font-mono text-xs">[Alma / Klarna]</span> à partir de <span className="bg-yellow-100 px-1 font-mono text-xs">[MONTANT MINIMUM]</span>.</p>
          <p>Toutes les transactions sont sécurisées (SSL/TLS, 3D Secure). Le libellé bancaire est <span className="bg-yellow-100 px-1 font-mono text-xs">[LIBELLÉ DISCRET]</span> — sans mention explicite de lingerie.</p>
        </Section>

        <Section title="Article 6 — Livraison et discrétion">
          <p><strong className="text-anthracite">Délais de livraison</strong> : <span className="bg-yellow-100 px-1 font-mono text-xs">[2 à 4 jours ouvrés]</span> en France métropolitaine. <span className="bg-yellow-100 px-1 font-mono text-xs">[Préciser délais autres zones]</span>.</p>
          <p><strong className="text-anthracite">Emballage discret garanti</strong> : tous les colis sont expédiés dans un emballage neutre ne mentionnant pas « lingerie » ni le nom de la boutique en clair. L'expéditeur est <span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DISCRET DE L'EXPÉDITEUR]</span>.</p>
          <p>Les frais de livraison sont calculés à la commande. <span className="bg-yellow-100 px-1 font-mono text-xs">[Livraison offerte à partir de X €]</span>.</p>
        </Section>

        <Section title="Article 7 — Droit de rétractation et retours">
          <p>Conformément aux articles L.221-18 et suivants du Code de la consommation, vous disposez d'un délai de <strong className="text-anthracite">30 jours</strong> à compter de la réception pour exercer votre droit de rétractation, sans avoir à justifier votre décision.</p>
          <p>Les articles doivent être retournés dans leur état d'origine, non portés, non lavés, avec leurs étiquettes. <strong className="text-anthracite">Les retours sont gratuits</strong> (étiquette prépayée fournie).</p>
          <p>Le remboursement est effectué dans les 14 jours suivant la réception du retour, sur le moyen de paiement initial.</p>
          <p><strong className="text-anthracite">Exception</strong> : les articles d'hygiène intime (culottes, strings, shorties) ne peuvent être retournés s'ils ont été déballés, sauf défaut de fabrication — conformément à l'article L.221-28 du Code de la consommation.</p>
        </Section>

        <Section title="Article 8 — Garanties légales">
          <p>Tous nos produits bénéficient de la garantie légale de conformité (2 ans) et de la garantie contre les vices cachés. En cas de défaut constaté, contactez-nous par email avec photos du défaut sous 48h.</p>
        </Section>

        <Section title="Article 9 — Litiges">
          <p>En cas de litige, une solution amiable sera recherchée en priorité. À défaut, le client peut recourir à un médiateur de la consommation. <span className="bg-yellow-100 px-1 font-mono text-xs">[Préciser le médiateur désigné]</span>. La loi française est applicable.</p>
        </Section>
      </div>
    </>
  )
}
