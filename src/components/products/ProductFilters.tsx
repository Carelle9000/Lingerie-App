'use client'

import { useState, type ReactNode } from 'react'
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterState {
  sizes: string[]
  colors: string[]
  categories: string[]
  priceRange: [number, number]
  badges: string[]
}

interface ProductFiltersProps {
  onFiltersChange?: (filters: FilterState) => void
  productCount: number
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '80B', '85B', '85C', '85D', '90B', '90C', '90D', '95C', '95D', '100D']
const COLORS = ['Bordeaux', 'Noir', 'Blanc', 'Rose Poudré', 'Nude', 'Beige', 'Naturel', 'Sauge']
const BADGES = [
  { value: 'new', label: 'Nouveautés' },
  { value: 'bestseller', label: 'Best-sellers' },
  { value: 'eco', label: 'Éco-responsable' },
  { value: 'sale', label: 'Promotions' },
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Recommandé' },
  { value: 'new', label: 'Nouveautés' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Meilleures notes' },
]

function FilterSection({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-gray-100 pb-5 mb-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full mb-4"
      >
        <span className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite">
          {title}
        </span>
        <ChevronDown
          size={14}
          className={cn('text-anthracite/50 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      {open && children}
    </div>
  )
}

export default function ProductFilters({ productCount }: ProductFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    sizes: [],
    colors: [],
    categories: [],
    priceRange: [0, 200],
    badges: [],
  })
  const [sortBy, setSortBy] = useState('default')
  const [mobileOpen, setMobileOpen] = useState(false)

  const activeFilterCount = filters.sizes.length + filters.colors.length + filters.badges.length

  const toggleValue = (key: keyof Pick<FilterState, 'sizes' | 'colors' | 'categories' | 'badges'>, value: string) => {
    setFilters((prev) => {
      const arr = prev[key] as string[]
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      }
    })
  }

  const clearAll = () => {
    setFilters({ sizes: [], colors: [], categories: [], priceRange: [0, 200], badges: [] })
  }

  const filterContent = (
    <div>
      <FilterSection title="Style">
        <div className="flex flex-wrap gap-2">
          {BADGES.map((b) => (
            <button
              key={b.value}
              onClick={() => toggleValue('badges', b.value)}
              className={cn(
                'px-3 py-1.5 font-raleway text-[11px] font-medium uppercase tracking-widest border transition-all duration-200',
                filters.badges.includes(b.value)
                  ? 'border-bordeaux bg-bordeaux text-white'
                  : 'border-gray-200 text-anthracite hover:border-bordeaux hover:text-bordeaux'
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Taille">
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleValue('sizes', size)}
              className={cn(
                'w-10 h-8 font-raleway text-[11px] font-medium border transition-all duration-200',
                filters.sizes.includes(size)
                  ? 'border-bordeaux bg-bordeaux text-white'
                  : 'border-gray-200 text-anthracite hover:border-bordeaux hover:text-bordeaux'
              )}
            >
              {size}
            </button>
          ))}
        </div>
        <p className="font-lato text-xs text-anthracite/50 mt-3">
          <a href="/guide-des-tailles" className="text-bordeaux underline underline-offset-2">
            Aide pour trouver ma taille →
          </a>
        </p>
      </FilterSection>

      <FilterSection title="Couleur">
        <div className="flex flex-wrap gap-2">
          {COLORS.map((color) => (
            <button
              key={color}
              onClick={() => toggleValue('colors', color)}
              className={cn(
                'px-3 py-1 font-lato text-xs border transition-all duration-200',
                filters.colors.includes(color)
                  ? 'border-bordeaux bg-bordeaux/10 text-bordeaux'
                  : 'border-gray-200 text-anthracite hover:border-bordeaux'
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Prix" defaultOpen={false}>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <label className="font-lato text-xs text-anthracite/60 mb-1 block">Min</label>
            <input
              type="number"
              min={0}
              max={200}
              value={filters.priceRange[0]}
              onChange={(e) => setFilters((f) => ({ ...f, priceRange: [+e.target.value, f.priceRange[1]] }))}
              className="input-field text-center"
              placeholder="0"
            />
          </div>
          <span className="text-anthracite/40 pt-5">—</span>
          <div className="flex-1">
            <label className="font-lato text-xs text-anthracite/60 mb-1 block">Max</label>
            <input
              type="number"
              min={0}
              max={500}
              value={filters.priceRange[1]}
              onChange={(e) => setFilters((f) => ({ ...f, priceRange: [f.priceRange[0], +e.target.value] }))}
              className="input-field text-center"
              placeholder="200"
            />
          </div>
        </div>
      </FilterSection>
    </div>
  )

  return (
    <>
      {/* Mobile filter button */}
      <div className="lg:hidden flex items-center justify-between mb-6">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 border border-gray-200 px-4 py-2 font-raleway text-xs uppercase tracking-widest text-anthracite hover:border-bordeaux hover:text-bordeaux transition-all duration-200"
        >
          <SlidersHorizontal size={14} />
          Filtres{activeFilterCount > 0 && ` (${activeFilterCount})`}
        </button>

        <div className="flex items-center gap-3">
          <span className="font-lato text-xs text-anthracite/50">{productCount} produits</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="select-field py-2 text-xs pr-8"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <div className="flex items-center justify-between mb-6">
          <span className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite">
            Filtres
          </span>
          {activeFilterCount > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 font-lato text-xs text-bordeaux hover:text-bordeaux-dark transition-colors"
            >
              <X size={12} />
              Tout effacer
            </button>
          )}
        </div>

        <div className="mb-6">
          <label className="font-raleway text-xs font-semibold uppercase tracking-widest text-anthracite mb-3 block">
            Trier par
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="select-field"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {filterContent}
      </div>

      {/* Mobile filter drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="w-full max-w-xs bg-white h-full flex flex-col animate-slide-in-right overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
              <span className="font-raleway text-sm font-semibold uppercase tracking-widest">Filtres</span>
              <button onClick={() => setMobileOpen(false)}>
                <X size={20} className="text-anthracite" />
              </button>
            </div>
            <div className="flex-1 p-5 overflow-y-auto">{filterContent}</div>
            <div className="p-5 border-t border-gray-100 sticky bottom-0 bg-white flex gap-3">
              <button onClick={clearAll} className="flex-1 py-3 border border-gray-200 font-raleway text-xs uppercase tracking-widest text-anthracite">
                Effacer
              </button>
              <button onClick={() => setMobileOpen(false)} className="flex-1 py-3 bg-bordeaux text-white font-raleway text-xs uppercase tracking-widest">
                Voir {productCount} produits
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
