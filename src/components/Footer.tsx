import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-gutter-xl">
        <div className="sm:col-span-2 md:col-span-5 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="text-left font-headline text-title-lg uppercase tracking-widest text-light-on-surface w-fit"
          >
            Essential Corner
          </button>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
            100% authentic K-Beauty, clinical skincare, body care, cosmetics, and eyewear in the heart of Lusaka.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-sm uppercase text-light-on-surface">Shop</h3>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'kbeauty' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            K-Beauty &amp; Serums
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'body' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            Body &amp; Oils
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'makeup' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            Makeup
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'eyewear' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            Eyewear
          </button>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-sm uppercase text-light-on-surface">Client Care</h3>
          <button
            type="button"
            onClick={() => navigate({ page: 'about' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            72-Hour Pickup Policy
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'about' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            Eyewear Final Sale
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'about' })}
            className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface transition-colors text-left"
          >
            Authenticity Guarantee
          </button>
        </div>

        <div className="sm:col-span-2 md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-sm uppercase text-light-on-surface">Visit Us</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            271 Northmead Shopping Center, Shop No. 15, Lusaka
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Mon–Sat: 08:00 – 18:00 · Sun: 08:00 – 15:00
          </p>
        </div>
      </div>
    </footer>
  );
}
