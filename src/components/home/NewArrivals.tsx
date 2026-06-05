import Link from 'next/link'
import { FEATURED_PRODUCTS } from '@/lib/mock-data'
import SectionTitle from '@/components/ui/SectionTitle'
import ProductCard from '@/components/products/ProductCard'


export default function NewArrivals() {
  return (
    <section className="section-padding bg-rose-pale/30">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionTitle
            preTitle="Coup de cœur de la saison"
            title="Nos Best-sellers"
            subtitle="Les pièces que nos clientes adorent, à jamais dans nos collections."
            align="left"
          />
          <Link
            href="/collections"
            className="shrink-0 self-start md:self-auto inline-flex items-center justify-center px-5 py-2 border border-bordeaux text-bordeaux font-raleway text-xs font-semibold uppercase tracking-widest hover:bg-bordeaux hover:text-white transition-all duration-300"
          >
            Voir tout
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {FEATURED_PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
