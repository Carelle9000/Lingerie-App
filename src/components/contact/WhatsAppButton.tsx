'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

const WHATSAPP_NUMBER = '33123456789'
const WHATSAPP_MESSAGE = encodeURIComponent('Bonjour, j\'aimerais un conseil pour choisir ma lingerie')

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(true)

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {tooltip && (
        <div className="bg-white shadow-lg border border-gray-100 rounded-sm px-4 py-3 max-w-[200px] relative animate-fade-in">
          <button
            onClick={() => setTooltip(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            aria-label="Fermer"
          >
            <X size={12} />
          </button>
          <p className="font-raleway text-xs font-semibold text-anthracite mb-1">Conseil discret</p>
          <p className="font-lato text-xs text-anthracite/60 leading-relaxed">
            Besoin d&apos;aide pour choisir votre taille ? Chattez avec nous.
          </p>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
        className="w-14 h-14 bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
        onClick={() => setTooltip(false)}
      >
        <MessageCircle size={24} className="text-white fill-white" strokeWidth={1.5} />
      </a>
    </div>
  )
}
