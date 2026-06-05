'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FaqItem {
  question: string
  answer: string
}

interface FaqAccordionProps {
  items: FaqItem[]
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="border border-gray-100 hover:border-bordeaux/30 transition-colors">
          <button
            className="w-full flex items-center justify-between gap-4 p-5 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-raleway text-sm font-semibold text-anthracite leading-snug">
              {item.question}
            </span>
            <ChevronDown
              size={16}
              strokeWidth={1.5}
              className={cn(
                'text-bordeaux shrink-0 transition-transform duration-200',
                open === i && 'rotate-180'
              )}
            />
          </button>
          {open === i && (
            <div className="px-5 pb-5">
              <p className="font-lato text-sm text-anthracite/70 leading-relaxed">{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
