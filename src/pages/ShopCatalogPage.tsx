import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import type { CatalogFilter, SortOption } from '../types/store';

const FILTER_CHIPS: Array<{ id: CatalogFilter; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'kbeauty', label: 'K-Beauty' },
  { id: 'skincare', label: 'Clinical Skincare' },
  { id: 'body', label: 'Body & Bath' },
  { id: 'makeup', label: 'Makeup & Lip' },
  { id: 'eyewear', label: 'Eyewear' },
];

export function ShopCatalogPage({ initialFilter }: { initialFilter: CatalogFilter }) {
  const { navigate } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('best-sellers');

  const activeFilter = initialFilter;

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((product) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'makeup') return Boolean(product.isMakeup);
      return product.category === activeFilter;
    });

    const sorted = [...base];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => a.arrivalRank - b.arrivalRank);
        break;
      case 'best-sellers':
      default:
        sorted.sort((a, b) => a.popularityRank - b.popularityRank);
        break;
    }
    return sorted;
  }, [activeFilter, sortBy]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-section">
      {/* Catalog Header & Filter Bar */}
      <div className="flex flex-col gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant mb-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-accent">Curated Catalog</span>
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
              All Authentic Essentials
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} shown
            </span>
            <div className="relative">
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none pl-gutter-md pr-9 py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="best-sellers">Sort: Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-light-on-surface-variant pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter by category">
          {FILTER_CHIPS.map((chip) => {
            const isSelected = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => navigate({ page: 'shop', filter: chip.id })}
                className={`inline-flex items-center px-gutter-lg py-gutter-sm rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Studio Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center gap-4 border border-light-outline-variant rounded-sm bg-light-surface-container-lowest">
          <p className="font-headline text-headline-md text-light-on-surface">
            No items found in this category yet.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'all' })}
            className="px-gutter-lg py-gutter-sm rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg uppercase"
          >
            View All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-gutter-xl items-stretch">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="catalog" />
          ))}
        </div>
      )}
    </main>
  );
}
