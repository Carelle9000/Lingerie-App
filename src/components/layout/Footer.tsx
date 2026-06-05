import Link from 'next/link'
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react'
import NewsletterForm from './NewsletterForm'

export default function Footer() {
  return (
    <footer className="bg-anthracite-dark text-white">
      {/* Newsletter band */}
      <div className="bg-bordeaux py-12">
        <div className="container-max text-center">
          <p className="font-raleway text-xs font-semibold uppercase tracking-[0.3em] text-rose-poudre mb-3">
            Newsletter exclusive
          </p>
          <h3 className="font-playfair text-2xl md:text-3xl text-white mb-4">
            Recevez nos nouveautés en avant-première
          </h3>
          <p className="font-lato text-sm text-white/70 mb-6 max-w-lg mx-auto">
            Tendances, conseils morphologie, promotions discrètes. Désabonnement en 1 clic. Aucun partage de données.
          </p>
          <NewsletterForm />
          <p className="font-lato text-[11px] text-white/40 mt-4">
            Consentement séparé des CGV · Conforme RGPD · Voir notre politique de confidentialité
          </p>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Col 1 — Brand */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="font-cormorant text-2xl font-light tracking-[0.15em] text-white">ÉLÉGANCE</span>
              <span className="block font-raleway text-[9px] font-medium uppercase tracking-[0.4em] text-rose-poudre -mt-1">
                Lingerie & Mode Intime
              </span>
            </Link>
            <p className="font-lato text-sm text-white/60 leading-relaxed mb-6">
              Lingerie premium, inclusive et discrète. Du XS au 5XL+, du bonnet A au H. Qualité et bienveillance pour toutes.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white/50 hover:text-rose-poudre transition-colors"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-white/50 hover:text-rose-poudre transition-colors"
              >
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a
                href="mailto:contact@elegance-lingerie.fr"
                aria-label="Email"
                className="text-white/50 hover:text-rose-poudre transition-colors"
              >
                <Mail size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Col 2 — Collections */}
          <div>
            <h4 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Soutiens-gorge', href: '/collections/soutiens-gorge' },
                { label: 'Culottes & Strings', href: '/collections/culottes' },
                { label: 'Ensembles & Sets', href: '/collections/ensembles' },
                { label: 'Nuisettes & Déshabillés', href: '/collections/nuisettes' },
                { label: 'Grandes Tailles', href: '/collections/grandes-tailles' },
                { label: 'Collections Éco', href: '/collections/eco' },
                { label: 'Nouveautés', href: '/collections?filter=new' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-lato text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Service client */}
          <div>
            <h4 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-6">
              Aide & Conseils
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Guide des tailles', href: '/guide-des-tailles' },
                { label: 'Quiz morphologie', href: '/quiz-morphologie' },
                { label: 'Politique de discrétion', href: '/discretion' },
                { label: 'Livraison & retours', href: '/livraison' },
                { label: 'Programme fidélité', href: '/fidelite' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Blog & conseils', href: '/blog' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-lato text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-6">
              La Boutique
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} strokeWidth={1.5} className="text-rose-poudre mt-0.5 shrink-0" />
                <address className="font-lato text-sm text-white/60 not-italic leading-relaxed">
                  12 Rue de l&apos;Élégance<br />
                  75008 Paris<br />
                  France
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} strokeWidth={1.5} className="text-rose-poudre shrink-0" />
                <a href="tel:+33123456789" className="font-lato text-sm text-white/60 hover:text-white transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} strokeWidth={1.5} className="text-rose-poudre shrink-0" />
                <a href="mailto:contact@elegance-lingerie.fr" className="font-lato text-sm text-white/60 hover:text-white transition-colors">
                  contact@elegance-lingerie.fr
                </a>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white/5 border border-white/10">
              <p className="font-raleway text-xs uppercase tracking-widest text-rose-poudre mb-2">Horaires</p>
              <p className="font-lato text-sm text-white/60">Lun–Sam : 10h–19h30</p>
              <p className="font-lato text-sm text-white/60">Dimanche : 11h–17h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-max py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-lato text-xs text-white/30">
            © 2025 Élégance Lingerie. Tous droits réservés.
          </p>
          <div className="flex items-center flex-wrap justify-center gap-6">
            {[
              { label: 'Mentions légales', href: '/mentions-legales' },
              { label: 'CGV', href: '/cgv' },
              { label: 'Confidentialité', href: '/confidentialite' },
              { label: 'Cookies', href: '/cookies' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-lato text-xs text-white/30 hover:text-white/70 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-lato text-xs text-white/30">Paiement sécurisé</span>
            <span className="text-xs text-white/20">🔒 SSL</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
