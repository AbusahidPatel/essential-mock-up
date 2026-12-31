import { useEffect, useState } from 'react';
import { ArrowRight, BadgeCheck, ChevronDown, Star } from 'lucide-react';
import { ProductSlideshow } from '../components/ProductSlideshow';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatKwacha, getProductById } from '../data/products';

export function ProductDetailPage({ productId }: { productId: string }) {
  const { navigate, addToBag } = useStore();
  const product = getProductById(productId) ?? PRODUCTS[0];
  const pairProduct = getProductById(product.routinePairId) ?? PRODUCTS[1];

  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes[0].id);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSizeId(product.sizes[0].id);
    setAddedFeedback(false);
  }, [product.id, product.sizes]);

  const activeSize =
    product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0];

  const handleAddToBag = () => {
    addToBag(product.id, activeSize.id, 1);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-page-margin py-8 lg:py-gutter-xl mb-section">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl font-body text-body-md">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', filter: 'all' })}
          className="text-light-on-surface-variant hover:text-light-on-surface transition-colors"
        >
          Shop
        </button>
        <span className="text-light-on-surface-variant" aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', filter: product.category })}
          className="text-light-on-surface-variant hover:text-light-on-surface transition-colors"
        >
          {product.categoryLabel}
        </button>
        <span className="text-light-on-surface-variant" aria-hidden="true">/</span>
        <span className="text-light-on-surface">{product.shortName}</span>
      </nav>

      {/* 2-Column Typology-inspired Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
        {/* Left: Studio Image Slideshow */}
        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <ProductSlideshow
            images={product.gallery}
            productId={product.id}
            fallbackLabel={product.name}
          />
        </div>

        {/* Right: Product Details & Actions */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-2">
            {product.badge ? (
              <span className="font-label text-label-sm uppercase px-gutter-sm py-gutter-xs border border-light-outline-variant text-accent rounded-sm">
                {product.badge}
              </span>
            ) : (
              <span className="font-label text-label-sm uppercase text-accent">
                {product.categoryLabel}
              </span>
            )}
            <span className="font-mono text-mono-md text-light-on-surface-variant">
              SKU: {product.sku}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              {product.name}
            </h1>
            <div className="flex items-center gap-gutter-sm">
              <div className="flex items-center text-accent" aria-label={`${product.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                {product.rating.toFixed(1)} ({product.reviewCount} Lusaka reviews)
              </span>
            </div>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
            <span className="font-label text-label-sm uppercase text-light-on-surface">
              {product.category === 'eyewear' ? 'Select Frame Finish' : 'Select Size'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {product.sizes.map((size) => {
                const selected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`py-gutter-sm px-gutter-md border rounded-sm flex items-center justify-between gap-2 transition-colors duration-state-change ${
                      selected
                        ? 'border-light-primary bg-light-surface-container-low text-light-on-surface'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary'
                    }`}
                  >
                    <span className="font-label text-label-lg whitespace-nowrap">{size.shortLabel}</span>
                    <span className="font-mono text-mono-md tabular-nums shrink-0">
                      {formatKwacha(size.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={handleAddToBag}
              className="w-full inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change uppercase tracking-wider font-label text-label-lg tabular-nums"
            >
              {addedFeedback
                ? `Added to Bag — ${formatKwacha(activeSize.price)}`
                : `Add to Bag — ${formatKwacha(activeSize.price)}`}
            </button>
            <div className="flex items-center justify-center gap-gutter-xs text-light-on-surface-variant text-center">
              <BadgeCheck className="w-4 h-4 text-success shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span className="font-body text-body-md">
                100% Authentic · Same-day pickup at Northmead Shop No. 15
              </span>
            </div>
            {product.policyNote && (
              <p className="font-body text-body-md text-warning bg-light-surface-container-low border border-light-outline-variant rounded-sm px-3 py-2 text-pretty">
                {product.policyNote}
              </p>
            )}
          </div>

          {/* Progressive Disclosure Accordion */}
          <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <details className="group" open>
              <summary className="flex items-center justify-between cursor-pointer py-gutter-xs list-none [&::-webkit-details-marker]:hidden">
                <span className="font-title text-title-md text-light-on-surface">
                  How to Use &amp; Key Ingredients
                </span>
                <ChevronDown
                  className="w-5 h-5 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-180"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-xs text-pretty">
                {product.howToUse}{' '}
                <strong className="font-medium text-light-on-surface">Key actives:</strong>{' '}
                {product.keyActives}
              </p>
            </details>
          </div>

          {/* Complete Your Routine Upsell */}
          <div className="border-t border-light-outline-variant pt-gutter-md">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant block mb-gutter-sm">
              Complete Your Routine
            </span>
            <button
              type="button"
              onClick={() => navigate({ page: 'product', productId: pairProduct.id })}
              className="w-full flex items-center gap-gutter-md p-gutter-sm bg-light-surface-container-low border border-light-outline-variant rounded-sm hover:border-light-primary transition-colors duration-state-change text-left"
            >
              <SafeImage
                src={pairProduct.image}
                alt={pairProduct.imageAlt}
                fallbackLabel={pairProduct.shortName}
                className="w-16 h-16 object-cover rounded-sm shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  {pairProduct.shortName}
                </h3>
                <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {formatKwacha(pairProduct.price)} · {pairProduct.sizes[0].shortLabel}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-light-on-surface shrink-0" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
