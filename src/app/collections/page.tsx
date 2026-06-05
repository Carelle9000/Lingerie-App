import type { Metadata } from 'next'
import { PRODUCTS } from '@/lib/mock-data'
import ProductGrid from '@/components/products/ProductGrid'
import ProductFilters from '@/components/products/ProductFilters'
import SectionTitle from '@/components/ui/SectionTitle'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Explorez notre catalogue complet de lingerie premium — soutiens-gorge, culottes, ensembles, nuisettes. Tailles XS au 5XL+, bonnets A à H.',
}

export default function CollectionsPage() {
  return (
    <>
      {/* Page header */}
      <div className="pt-32 pb-12 bg-beige-ivoire/60 border-b border-gray-100">
        <div className="container-max">
          <SectionTitle
            preTitle="Notre catalogue"
            title="Toutes nos Collections"
            subtitle="Lingerie premium pour toutes les morphologies, toutes les occasions."
          />
        </div>
      </div>

      <div className="container-max py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar filters */}
          <aside className="lg:w-56 xl:w-64 shrink-0">
            <ProductFilters productCount={PRODUCTS.length} />
          </aside>

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {/* Desktop count */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="font-lato text-sm text-anthracite/50">
                <span className="font-semibold text-anthracite">{PRODUCTS.length}</span> produits
              </p>
            </div>

            <ProductGrid products={PRODUCTS} columns={3} />

            {/* Load more */}
            <div className="text-center mt-12">
              <button className="px-10 py-3 border border-bordeaux text-bordeaux font-raleway text-sm font-semibold uppercase tracking-widest hover:bg-bordeaux hover:text-white transition-all duration-300">
                Charger plus de produits
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
