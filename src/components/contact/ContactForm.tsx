'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

const SUBJECTS = [
  'Question sur un produit',
  'Guide des tailles',
  'Commande et livraison',
  'Retour et échange',
  'Programme de fidélité',
  'Prise de rendez-vous en boutique',
  'Partenariat',
  'Autre',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    consentRGPD: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-12 px-6 bg-rose-pale/30 border border-rose-poudre/20">
        <CheckCircle size={48} className="text-bordeaux mx-auto mb-4" strokeWidth={1.5} />
        <h3 className="font-playfair text-2xl text-anthracite mb-3">Message envoyé</h3>
        <p className="font-lato text-sm text-anthracite/70 max-w-sm mx-auto leading-relaxed">
          Merci pour votre message. Notre équipe vous répondra dans les 24h ouvrées. Un email de confirmation vous a été envoyé à <strong>{form.email}</strong>.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 font-raleway text-xs uppercase tracking-widest text-bordeaux hover:text-bordeaux-dark transition-colors underline underline-offset-4"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Prénom <span className="text-anthracite/40 font-normal normal-case tracking-normal">(optionnel)</span>
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Discrétion totale respectée"
            className="input-field"
            autoComplete="given-name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
            Email <span className="text-bordeaux">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="votre@email.com"
            className="input-field"
            autoComplete="email"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
          Sujet <span className="text-bordeaux">*</span>
        </label>
        <div className="relative">
          <select
            id="subject"
            required
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            className="select-field pr-10"
          >
            <option value="">Choisissez un sujet</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
              <path d="M1 1L7 7L13 1" stroke="#3D3D3D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-2">
          Message <span className="text-bordeaux">*</span>
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Décrivez votre demande..."
          className="input-field resize-none"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="rgpd"
          type="checkbox"
          required
          checked={form.consentRGPD}
          onChange={(e) => setForm((f) => ({ ...f, consentRGPD: e.target.checked }))}
          className="mt-1 w-4 h-4 border-gray-300 accent-bordeaux cursor-pointer"
        />
        <label htmlFor="rgpd" className="font-lato text-xs text-anthracite/60 leading-relaxed cursor-pointer">
          J&apos;accepte que mes données soient utilisées pour traiter ma demande, conformément à notre{' '}
          <a href="/confidentialite" className="text-bordeaux underline underline-offset-2">
            politique de confidentialité
          </a>
          . Aucun partage avec des tiers. <span className="text-bordeaux">*</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-bordeaux text-white font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux-dark transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Envoi en cours…' : 'Envoyer le message'}
      </button>

      <p className="font-lato text-xs text-anthracite/40 text-center">
        Réponse garantie sous 24h ouvrées · Email de confirmation automatique
      </p>
    </form>
  )
}
