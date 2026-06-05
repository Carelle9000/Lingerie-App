import { cn } from '@/lib/utils'

interface SectionTitleProps {
  preTitle?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export default function SectionTitle({
  preTitle,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn('space-y-3', align === 'center' ? 'text-center' : 'text-left', className)}>
      {preTitle && (
        <p
          className={cn(
            'font-raleway text-xs font-semibold uppercase tracking-[0.2em]',
            light ? 'text-rose-poudre' : 'text-rose-poudre'
          )}
        >
          {preTitle}
        </p>
      )}
      <h2
        className={cn(
          'font-playfair text-3xl md:text-4xl lg:text-5xl leading-tight',
          light ? 'text-white' : 'text-anthracite'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'font-lato text-base md:text-lg leading-relaxed max-w-2xl',
            align === 'center' && 'mx-auto',
            light ? 'text-white/80' : 'text-anthracite/70'
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'w-12 h-0.5 bg-or-doux',
          align === 'center' ? 'mx-auto' : 'ml-0',
          'mt-4'
        )}
      />
    </div>
  )
}
