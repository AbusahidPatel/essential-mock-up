import { ArrowRight, BadgeCheck, Glasses, Leaf, Store } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, STORE_IMAGES } from '../data/products';

const TRUST_PILLARS = [
  {
    icon: BadgeCheck,
    title: '100% Authentic',
    description: 'Verified original formulas from Korea, France, and the US.',
  },
  {
    icon: Leaf,
    title: 'K-Beauty & Derm',
    description: 'COSRX, Anua, La Roche-Posay, CeraVe, and The Ordinary.',
  },
  {
    icon: Store,
    title: 'Northmead Pickup',
    description: 'Collect within 72 hours at Shop No. 15, Mon–Sun.',
  },
  {
    icon: Glasses,
    title: 'Eyewear Studio',
    description: 'Try on curated sunglasses in-store for your exact fit.',
  },
];

export function HomePage() {
  const { navigate } = useStore();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full border-b border-light-outline-variant bg-light-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[480px] lg:min-h-[540px]">
          <div className="lg:col-span-5 px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section flex flex-col items-start justify-center gap-gutter-lg z-10">
            <span className="font-label text-label-sm uppercase text-accent tracking-widest">
              Curated Skincare · Northmead, Lusaka
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
              Authentic Beauty, <em className="italic font-normal">Curated</em> for You
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Discover verified K-Beauty, clinical dermatology staples, body oils, and designer eyewear—sourced directly and ready for same-day pickup or Lusaka delivery.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', filter: 'all' })}
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change uppercase tracking-wider font-label text-label-lg whitespace-nowrap"
              >
                Shop the Collection
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'about' })}
                className="inline-flex items-center gap-gutter-xs px-gutter-md sm:px-gutter-lg py-gutter-md text-light-on-surface hover:text-accent transition-colors duration-state-change font-label text-label-lg uppercase whitespace-nowrap"
              >
                <span>Visit Shop No. 15</span>
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] bg-light-surface-container">
            <SafeImage
              src={STORE_IMAGES.heroSkincare}
              alt="Minimalist skincare bottles and amber serum dropper on warm travertine stone"
              fallbackLabel="Essential Corner Skincare"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-Pillar Trust Bar */}
      <section className="border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {TRUST_PILLARS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center text-center gap-gutter-xs px-gutter-md">
              <Icon className="w-6 h-6 text-accent mb-1" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-label text-label-lg uppercase text-light-on-surface">{title}</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section">
        <div className="flex items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-accent">Best Sellers</span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
              Essentials for Radiant Skin
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'all' })}
            className="inline-flex items-center gap-gutter-xs text-light-on-surface hover:text-accent transition-colors duration-state-change font-label text-label-lg uppercase whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} variant="compact" />
          ))}
        </div>
      </section>

      {/* Editorial Split: Eyewear & Northmead Studio */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 overflow-hidden border border-light-outline-variant rounded-sm bg-light-surface-container">
            <SafeImage
              src={STORE_IMAGES.eyewear}
              alt="Essential Corner curated designer sunglasses on travertine stone"
              fallbackLabel="Essential Corner Eyewear"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md lg:pl-gutter-xl">
            <span className="font-label text-label-sm uppercase text-accent">
              Essential Corner Eyewear
            </span>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              Frames Crafted to Suit Your Face
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Explore our curated eyewear collection online, or visit 271 Northmead Shopping Center (Shop No. 15) to try on frames in person—since all sunglasses purchases are final.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', filter: 'eyewear' })}
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm hover:bg-light-primary-container transition-colors duration-state-change uppercase font-label text-label-lg whitespace-nowrap"
              >
                Explore Eyewear
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'about' })}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-light-primary text-light-on-surface rounded-sm hover:bg-light-surface-container transition-colors duration-state-change uppercase font-label text-label-lg whitespace-nowrap"
              >
                Store Hours &amp; Map
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
