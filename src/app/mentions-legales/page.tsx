import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site Élégance Lingerie — éditeur, hébergement, propriété intellectuelle.',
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

function Field({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="font-medium text-anthracite">{label} : </span>
      {value}
    </p>
  )
}

export default function MentionsLegalesPage() {
  return (
    <>
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max max-w-4xl">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">Informations légales</p>
          <h1 className="font-playfair text-4xl md:text-5xl text-anthracite">Mentions légales</h1>
          <p className="font-lato text-sm text-anthracite/50 mt-3">Dernière mise à jour : janvier 2025</p>
        </div>
      </div>

      <div className="container-max max-w-4xl py-16">
        <div className="bg-or-doux/10 border border-or-doux/30 p-4 mb-10 font-lato text-sm text-anthracite/70">
          <strong className="text-anthracite">Note :</strong> Les champs marqués <span className="bg-yellow-100 px-1 font-mono text-xs">[À REMPLIR]</span> doivent être complétés avant la mise en ligne du site.
        </div>

        <Section title="1. Éditeur du site">
          <Field label="Raison sociale" value="[À REMPLIR : Nom de la société ou nom commercial de la boutique]" />
          <Field label="Forme juridique" value="[À REMPLIR : ex. SARL, SAS, EI, Auto-entrepreneur]" />
          <Field label="Capital social" value="[À REMPLIR si applicable : ex. 1 000 €]" />
          <Field label="Siège social" value="[À REMPLIR : Adresse complète]" />
          <Field label="SIRET" value="[À REMPLIR : 14 chiffres]" />
          <Field label="Numéro de TVA intracommunautaire" value="[À REMPLIR si applicable]" />
          <Field label="Numéro de téléphone" value="+33 1 23 45 67 89" />
          <Field label="Adresse email" value="contact@elegance-lingerie.fr" />
          <Field label="Directeur de la publication" value="[À REMPLIR : Prénom NOM, qualité]" />
        </Section>

        <Section title="2. Hébergement">
          <Field label="Hébergeur" value="Vercel Inc." />
          <Field label="Adresse" value="340 Pine Street, Suite 603, San Francisco, CA 94104, États-Unis" />
          <Field label="Site web" value="https://vercel.com" />
          <p className="text-anthracite/50 text-xs">Les données peuvent également transiter via Cloudflare CDN (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis).</p>
        </Section>

        <Section title="3. Propriété intellectuelle">
          <p>L'ensemble du contenu de ce site (textes, photographies, illustrations, logos, vidéos, éléments graphiques) est protégé par le droit d'auteur et appartient à <span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DE LA BOUTIQUE]</span> ou à ses partenaires et fournisseurs de contenu, sauf mention contraire explicite.</p>
          <p>Toute reproduction, représentation, modification, publication, transmission ou exploitation partielle ou totale du contenu du site est strictement interdite sans autorisation écrite préalable.</p>
          <p>Les photographies des produits libres de droits proviennent de la plateforme Unsplash (https://unsplash.com) et sont utilisées sous licence Unsplash.</p>
        </Section>

        <Section title="4. Liens hypertextes">
          <p>Le site peut contenir des liens vers d'autres sites internet. Ces liens sont fournis à titre informatif uniquement. <span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DE LA BOUTIQUE]</span> ne contrôle pas les contenus de ces sites et décline toute responsabilité concernant leur contenu, leur disponibilité ou leurs pratiques en matière de protection des données.</p>
        </Section>

        <Section title="5. Limitation de responsabilité">
          <p><span className="bg-yellow-100 px-1 font-mono text-xs">[NOM DE LA BOUTIQUE]</span> s'efforce de maintenir les informations du site à jour et exactes, mais ne garantit pas l'absence d'erreurs, d'omissions ou d'inexactitudes. Les informations disponibles sur le site sont fournies à titre purement informatif.</p>
        </Section>

        <Section title="6. Droit applicable">
          <p>Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront compétents.</p>
        </Section>
      </div>
    </>
  )
}
