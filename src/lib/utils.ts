import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price)
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(dateString))
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '…'
}

export function calculateBraSize(bust: number, underbust: number): string {
  const bandSize = underbust <= 63 ? 75 : underbust <= 68 ? 80 : underbust <= 73 ? 85 : underbust <= 78 ? 90 : underbust <= 83 ? 95 : 100
  const cupDiff = bust - underbust
  const cup = cupDiff <= 12 ? 'AA' : cupDiff <= 14 ? 'A' : cupDiff <= 16 ? 'B' : cupDiff <= 18 ? 'C' : cupDiff <= 20 ? 'D' : cupDiff <= 22 ? 'E' : cupDiff <= 24 ? 'F' : cupDiff <= 26 ? 'G' : 'H'
  return `${bandSize}${cup}`
}

export function getDiscountPercent(price: number, originalPrice: number): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}
