import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline-white'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-raleway font-semibold uppercase tracking-widest transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-bordeaux text-white hover:bg-bordeaux-dark focus:ring-bordeaux': variant === 'primary',
            'border border-bordeaux text-bordeaux hover:bg-bordeaux hover:text-white focus:ring-bordeaux': variant === 'secondary',
            'text-anthracite hover:text-bordeaux focus:ring-bordeaux': variant === 'ghost',
            'border border-white text-white hover:bg-white hover:text-bordeaux focus:ring-white': variant === 'outline-white',
          },
          {
            'text-xs px-5 py-2': size === 'sm',
            'text-sm px-8 py-3': size === 'md',
            'text-sm px-10 py-4': size === 'lg',
          },
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
