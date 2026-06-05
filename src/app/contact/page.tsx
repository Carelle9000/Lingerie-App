import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import ContactForm from '@/components/contact/ContactForm'
import SectionTitle from '@/components/ui/SectionTitle'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactez notre équipe — boutique physique à Paris, formulaire en ligne, WhatsApp conseil ou prise de rendez-vous pour un essayage privé.',
}

const HOURS = [
  { day: 'Lundi', hours: '10h – 19h30' },
  { day: 'Mardi', hours: '10h – 19h30' },
  { day: 'Mercredi', hours: '10h – 19h30' },
  { day: 'Jeudi', hours: '10h – 19h30' },
  { day: 'Vendredi', hours: '10h – 20h00' },
  { day: 'Samedi', hours: '10h – 20h00' },
  { day: 'Dimanche', hours: '11h – 17h00' },
]

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/33123456789?text=${encodeURIComponent('Bonjour, j\'aimerais prendre rendez-vous pour un essayage privé')}`

  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Nous contacter"
            title="Toujours à votre écoute"
            subtitle="Notre équipe répond sous 24h ouvrées. Pour un conseil immédiat, utilisez WhatsApp."
          />
        </div>
      </div>

      <section className="container-max py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Info */}
          <div className="space-y-10">
            {/* Address */}
            <div>
              <h2 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-5">
                La Boutique
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin size={18} className="text-bordeaux mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-lato text-sm text-anthracite font-medium mb-1">Adresse</p>
                    <address className="font-lato text-sm text-anthracite/60 not-italic leading-relaxed">
                      12 Rue de l&apos;Élégance<br />
                      75008 Paris
                    </address>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-bordeaux mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-lato text-sm text-anthracite font-medium mb-1">Téléphone</p>
                    <a href="tel:+33123456789" className="font-lato text-sm text-anthracite/60 hover:text-bordeaux transition-colors">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-bordeaux mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-lato text-sm text-anthracite font-medium mb-1">Email</p>
                    <a href="mailto:contact@elegance-lingerie.fr" className="font-lato text-sm text-anthracite/60 hover:text-bordeaux transition-colors">
                      contact@elegance-lingerie.fr
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h2 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-5">
                <Clock size={14} className="inline mr-2" strokeWidth={1.5} />
                Horaires d&apos;ouverture
              </h2>
              <div className="space-y-2">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="font-raleway text-xs font-medium text-anthracite">{h.day}</span>
                    <span className="font-lato text-xs text-anthracite/60">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-rose-pale/40 border border-rose-poudre/20 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#25D366]/10 flex items-center justify-center shrink-0">
                  <MessageCircle size={18} className="text-[#25D366]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-raleway text-sm font-semibold uppercase tracking-widest text-anthracite mb-2">
                    Conseil discret sur WhatsApp
                  </h3>
                  <p className="font-lato text-sm text-anthracite/60 mb-4 leading-relaxed">
                    Besoin d&apos;un conseil personnalisé ou d&apos;aide pour choisir votre taille ? Notre équipe est disponible sur WhatsApp du lundi au samedi, 10h-19h.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white font-raleway text-xs font-semibold uppercase tracking-widest hover:bg-[#20B859] transition-colors"
                  >
                    <MessageCircle size={14} />
                    Ouvrir WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div>
              <h2 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-4">
                Localisation
              </h2>
              <div className="aspect-video bg-gradient-to-br from-beige-ivoire via-rose-pale to-rose-poudre/20 flex items-center justify-center border border-gray-100">
                <div className="text-center">
                  <MapPin size={32} className="text-bordeaux/30 mx-auto mb-2" strokeWidth={1.5} />
                  <p className="font-lato text-sm text-anthracite/40">Google Maps s&apos;affichera ici</p>
                  <p className="font-lato text-xs text-anthracite/30 mt-1">12 Rue de l&apos;Élégance, Paris 8e</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Paris"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-2"
              >
                Ouvrir dans Google Maps →
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            <h2 className="font-raleway text-xs font-semibold uppercase tracking-[0.2em] text-rose-poudre mb-5">
              Envoyez-nous un message
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
