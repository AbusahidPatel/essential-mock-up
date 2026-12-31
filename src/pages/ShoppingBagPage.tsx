import { useState, type FormEvent } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import {
  BAG_UPSELL_IDS,
  FREE_DELIVERY_THRESHOLD,
  formatKwacha,
  getProductById,
  getProductSize,
} from '../data/products';

export function ShoppingBagPage() {
  const {
    bagItems,
    bagCount,
    subtotal,
    discount,
    promoCode,
    promoError,
    applyPromo,
    removePromo,
    getDeliveryFee,
    updateQuantity,
    removeFromBag,
    addToBag,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [addedUpsellId, setAddedUpsellId] = useState<string | null>(null);

  const courierFee = getDeliveryFee('delivery');
  const estimatedTotal = Math.max(0, subtotal - discount + courierFee);
  const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const upsellProducts = BAG_UPSELL_IDS.map((id) => getProductById(id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (applyPromo(promoInput)) {
      setPromoInput('');
    }
  };

  const handleUpsellAdd = (productId: string) => {
    addToBag(productId);
    setAddedUpsellId(productId);
    window.setTimeout(() => setAddedUpsellId((cur) => (cur === productId ? null : cur)), 1200);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-section">
      <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface mb-gutter-xl">
        Shopping Bag
      </h1>

      {bagItems.length === 0 ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-10 sm:p-16 text-center flex flex-col items-center gap-gutter-md">
          <ShoppingBag className="w-10 h-10 text-light-outline" strokeWidth={1.3} aria-hidden="true" />
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Your bag is currently empty
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Explore our verified K-Beauty, clinical skincare, body care, and designer eyewear ready for Northmead pickup or Lusaka delivery.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', filter: 'all' })}
            className="mt-2 px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm hover:bg-light-primary-container transition-colors uppercase font-label text-label-lg"
          >
            Shop the Collection
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Bag Items */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            {bagItems.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const size = getProductSize(product, item.sizeId);
              const lineTotal = size.price * item.quantity;

              return (
                <article
                  key={`${item.productId}-${item.sizeId}`}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md sm:p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg"
                >
                  <div className="flex items-center gap-gutter-md sm:gap-gutter-lg">
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', productId: product.id })}
                      className="shrink-0"
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackLabel={product.shortName}
                        className="w-20 h-20 object-cover border border-light-outline-variant rounded-sm"
                      />
                    </button>
                    <div className="flex flex-col gap-gutter-xs">
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'product', productId: product.id })}
                        className="font-title text-title-md text-light-on-surface hover:text-accent text-left transition-colors"
                      >
                        {product.name}
                      </button>
                      <span className="font-body text-body-md text-success">
                        In Stock · {size.label}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Same-day Northmead pickup eligible
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-gutter-xl self-end sm:self-center shrink-0">
                    <div className="inline-flex items-center border border-light-outline-variant rounded-sm">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.sizeId, -1)}
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 disabled:cursor-not-allowed"
                        aria-label={`Decrease quantity of ${product.shortName}`}
                      >
                        −
                      </button>
                      <span className="font-mono text-mono-md px-gutter-md tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.sizeId, 1)}
                        className="w-9 h-9 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container"
                        aria-label={`Increase quantity of ${product.shortName}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="flex flex-col items-end gap-gutter-xs min-w-[68px]">
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {formatKwacha(lineTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromBag(item.productId, item.sizeId)}
                        className="font-body text-body-md text-light-on-surface-variant hover:text-light-error transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Order Summary Card */}
          <aside className="lg:col-span-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-lg lg:sticky lg:top-28">
            <header className="pb-gutter-sm border-b border-light-outline-variant">
              <h2 className="font-label text-label-lg uppercase text-light-on-surface">
                Order Summary
              </h2>
            </header>

            <form onSubmit={handlePromoSubmit} className="flex flex-col gap-2">
              <div className="flex items-center gap-gutter-sm">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (e.g. ESSENTIAL10)"
                  aria-label="Promo code"
                  className="flex-1 min-w-0 px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm bg-light-surface-container-high border border-light-outline-variant rounded-sm text-light-on-surface hover:border-light-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && (
                <p className="font-body text-body-md text-light-error">{promoError}</p>
              )}
              {promoCode && (
                <div className="flex items-center justify-between px-3 py-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm">
                  <span className="font-mono text-mono-md text-success">
                    {promoCode} applied
                  </span>
                  <button
                    type="button"
                    onClick={removePromo}
                    aria-label={`Remove promo code ${promoCode}`}
                    className="text-light-on-surface-variant hover:text-light-error p-0.5"
                  >
                    <X className="w-4 h-4" strokeWidth={1.7} />
                  </button>
                </div>
              )}
            </form>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  Items ({bagCount})
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {formatKwacha(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between">
                  <span className="font-body text-body-md text-success">
                    Discount ({promoCode})
                  </span>
                  <span className="font-mono text-mono-md text-success tabular-nums">
                    −{formatKwacha(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Lusaka Courier
                </span>
                <span
                  className={`font-mono text-mono-md tabular-nums ${
                    courierFee === 0 ? 'text-success' : 'text-light-on-surface'
                  }`}
                >
                  {courierFee === 0 ? 'Free' : formatKwacha(courierFee)}
                </span>
              </div>
              <div className="flex justify-between pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface">
                  Estimated Total
                </span>
                <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                  {formatKwacha(estimatedTotal)}
                </span>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {courierFee === 0
                ? 'Your order qualifies for free Lusaka delivery or free Northmead Shop No. 15 pickup.'
                : `Add ${formatKwacha(amountForFreeDelivery)} more for free Lusaka delivery, or choose free Northmead Shop No. 15 pickup at checkout.`}
            </p>

            <footer>
              <button
                type="button"
                onClick={() => navigate({ page: 'checkout' })}
                className="w-full inline-flex items-center justify-center py-gutter-md px-gutter-lg bg-light-primary text-light-on-primary rounded-sm hover:bg-light-primary-container transition-colors duration-state-change uppercase font-label text-label-lg"
              >
                Proceed to Checkout
              </button>
            </footer>
          </aside>
        </div>
      )}

      {/* Upsell Row */}
      <section className="mt-section pt-section border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-lg">
          Pairs Well With Your Bag
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {upsellProducts.map((product) => {
            const added = addedUpsellId === product.id;
            return (
              <article
                key={product.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex items-center gap-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: 'product', productId: product.id })}
                  className="shrink-0"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={product.shortName}
                    className="w-20 h-20 object-cover bg-light-surface-container-low rounded-sm"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', productId: product.id })}
                    className="font-title text-title-md text-light-on-surface hover:text-accent text-left truncate transition-colors"
                  >
                    {product.shortName}
                  </button>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {formatKwacha(product.price)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleUpsellAdd(product.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    added
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'border-light-outline-variant hover:border-light-primary text-light-on-surface'
                  }`}
                >
                  {added ? 'Added' : 'Add'}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
