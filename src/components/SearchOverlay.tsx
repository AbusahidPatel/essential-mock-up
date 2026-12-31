import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatKwacha } from '../data/products';
import { SafeImage } from './SafeImage';

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.keyActives.toLowerCase().includes(q),
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-primary/40 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Essential Corner products"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-light-surface border border-light-outline-variant rounded-sm overflow-hidden shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-lowest">
          <Search className="w-5 h-5 text-light-on-surface-variant shrink-0" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search K-Beauty, serums, SPF, eyewear..."
            aria-label="Search products"
            className="flex-1 bg-transparent font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container text-light-on-surface"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label text-label-sm uppercase text-accent">
              {query.trim() ? `${matches.length} Matching Result${matches.length === 1 ? '' : 's'}` : 'Popular Searches'}
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                navigate({ page: 'shop', filter: 'all' });
              }}
              className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface"
            >
              View All
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          </div>

          {matches.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-2">
              <p className="font-headline text-headline-md text-light-on-surface">
                No products matched “{query}”
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try searching for COSRX, Anua, Glycolic, Sunscreen, Lip Mask, or Eyewear.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant/60">
              {matches.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      navigate({ page: 'product', productId: product.id });
                    }}
                    className="w-full py-3 flex items-center gap-4 text-left hover:bg-light-surface-container-low px-2 -mx-2 rounded-sm transition-colors"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackLabel={product.shortName}
                      className="w-14 h-14 object-cover bg-light-surface-container-low border border-light-outline-variant rounded-sm shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        {product.name}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      {formatKwacha(product.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
