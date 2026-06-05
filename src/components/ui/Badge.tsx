import { cn } from '@/lib/utils'
import type { ProductBadge } from '@/types'

interface BadgeProps {
  type: ProductBadge
  className?: string
}

const BADGE_CONFIG: Record<ProductBadge, { label: string; className: string }> = {
  new: { label: 'Nouveau', className: 'bg-bordeaux text-white' },
  bestseller: { label: 'Best-seller', className: 'bg-anthracite text-white' },
  eco: { label: 'Éco', className: 'bg-green-700 text-white' },
  sale: { label: 'Promo', className: 'bg-or-doux text-white' },
  exclusive: { label: 'Exclusif', className: 'bg-rose-poudre text-white' },
}

export default function Badge({ type, className }: BadgeProps) {
  const config = BADGE_CONFIG[type]
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 text-[10px] font-raleway font-semibold uppercase tracking-widest',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
