import { Clock, Glasses, MapPin } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { STORE_IMAGES } from '../data/products';

export function OurStoryPage() {
  return (
    <main className="flex-1">
      {/* Boutique Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col items-start gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-accent">
            Northmead, Lusaka · Shop No. 15
          </span>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
            Your Trusted Beauty Destination
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Founded to bring 100% authentic global skincare, K-Beauty, and designer eyewear to Lusaka without guesswork. Every bottle on our shelves is verified, stored with care, and backed by personalized advice.
          </p>
        </div>

        <div className="lg:col-span-7 overflow-hidden border border-light-outline-variant rounded-sm bg-light-surface-container">
          <SafeImage
            src={STORE_IMAGES.boutiqueNorthmead}
            alt="Essential Corner boutique interior at Northmead Shopping Center"
            fallbackLabel="Essential Corner Boutique — Northmead"
            loading="eager"
            className="w-full aspect-video object-cover"
          />
        </div>
      </section>

      {/* Store Info & Policies */}
      <section className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin py-12 lg:py-section grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-sm">
            <MapPin className="w-6 h-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Visit Shop No. 15
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              271 Northmead Shopping Center, Shop No. 15, Lusaka, Zambia.
            </p>
            <p className="font-mono text-mono-md text-light-on-surface pt-gutter-xs leading-relaxed">
              Mon–Sat: 08:00 – 18:00
              <br />
              Sun: 08:00 – 15:00
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-sm">
            <Clock className="w-6 h-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              72-Hour Pickup Hold
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Orders placed for in-store collection are held for 72 hours from notification. Uncollected parcels after 72 hours are returned to our shelves.
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-sm">
            <Glasses className="w-6 h-6 text-accent" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Eyewear Policy
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              For hygiene and fit reasons, sunglasses are final sale and cannot be exchanged. Visit us in-store to try frames on before purchasing.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
