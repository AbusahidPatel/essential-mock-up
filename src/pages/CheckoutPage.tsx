import { useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { formatKwacha, getProductById, getProductSize } from '../data/products';
import type { FulfillmentMethod, OrderConfirmation, PaymentMethod } from '../types/store';

export function CheckoutPage() {
  const {
    bagItems,
    bagCount,
    subtotal,
    discount,
    promoCode,
    getDeliveryFee,
    clearBag,
    navigate,
    lastOrder,
    setLastOrder,
  } = useStore();

  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('delivery');
  const [payment, setPayment] = useState<PaymentMethod>('momo');
  const [momoNetwork, setMomoNetwork] = useState<'MTN MoMo' | 'Airtel Money'>('MTN MoMo');
  const [customerName, setCustomerName] = useState('Chanda Mwamba');
  const [phone, setPhone] = useState('+260 97 412 8890');
  const [address, setAddress] = useState('Plot 42, Kabulonga Road, Lusaka');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderCompleted, setOrderCompleted] = useState<OrderConfirmation | null>(null);

  const courierFee = getDeliveryFee('delivery');
  const fulfillmentFee = getDeliveryFee(fulfillment);
  const totalDue = Math.max(0, subtotal - discount + fulfillmentFee);

  const handleCompleteOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setFormError('Please enter a valid WhatsApp phone number.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setFormError('Please enter your Lusaka delivery area and street address.');
      return;
    }
    if (payment === 'card' && (cardNumber.replace(/\s/g, '').length < 12 || !cardExpiry.trim() || cardCvc.trim().length < 3)) {
      setFormError('Please enter valid card details or choose Mobile Money.');
      return;
    }

    setFormError(null);
    const items = bagItems
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const size = getProductSize(product, item.sizeId);
        return {
          name: product.shortName,
          sizeLabel: size.shortLabel,
          quantity: item.quantity,
          unitPrice: size.price,
          image: product.image,
        };
      })
      .filter((i): i is NonNullable<typeof i> => Boolean(i));

    const confirmation: OrderConfirmation = {
      orderNumber: `EC-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-ZM', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      fulfillment,
      payment,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: fulfillment === 'pickup' ? '271 Northmead Shopping Center, Shop No. 15, Lusaka' : address.trim(),
      subtotal,
      discount,
      fulfillmentFee,
      total: totalDue,
      promoCode,
      items,
    };

    setOrderCompleted(confirmation);
    setLastOrder(confirmation);
    clearBag();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeReceipt = orderCompleted ?? (bagItems.length === 0 ? lastOrder : null);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Focused Task-Flow Checkout Header */}
      <header className="w-full bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-page-margin h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() =>
              navigate(activeReceipt ? { page: 'shop', filter: 'all' } : { page: 'bag' })
            }
            className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change font-label text-label-lg uppercase whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline">{activeReceipt ? 'Back to Shop' : 'Return to Bag'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex flex-col items-center whitespace-nowrap shrink-0"
          >
            <span className="font-headline text-title-lg tracking-widest uppercase text-light-on-surface leading-tight">
              Essential Corner
            </span>
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-light-on-surface-variant tracking-widest leading-tight">
              Secure Checkout
            </span>
          </button>

          <div className="flex items-center gap-gutter-xs text-light-on-surface-variant shrink-0">
            <Lock className="w-4 h-4 text-success" strokeWidth={1.7} aria-hidden="true" />
            <span className="hidden sm:inline font-label text-label-sm uppercase">
              100% Authentic
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-page-margin py-10 lg:py-section">
        {activeReceipt ? (
          <section className="max-w-2xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 sm:p-10 flex flex-col gap-gutter-lg">
            <div className="flex items-start gap-3 pb-gutter-md border-b border-light-outline-variant">
              <CheckCircle2 className="w-7 h-7 text-success shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-success">
                  Order Confirmed · {activeReceipt.createdAt}
                </span>
                <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface">
                  Thank you, {activeReceipt.customerName.split(' ')[0]}
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Order <span className="font-mono text-light-on-surface">{activeReceipt.orderNumber}</span> has been recorded.{' '}
                  {activeReceipt.fulfillment === 'pickup'
                    ? 'Your parcel will be held for 72 hours at Shop No. 15, Northmead Shopping Center.'
                    : `We will send a WhatsApp dispatch update to ${activeReceipt.phone} before delivery.`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md font-body text-body-md">
              <div>
                <h2 className="font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                  {activeReceipt.fulfillment === 'pickup' ? 'Pickup Location' : 'Delivery Address'}
                </h2>
                <p className="text-light-on-surface">{activeReceipt.address}</p>
              </div>
              <div>
                <h2 className="font-label text-label-sm uppercase text-light-on-surface-variant mb-1">
                  Payment Method
                </h2>
                <p className="text-light-on-surface">
                  {activeReceipt.payment === 'momo' ? 'Mobile Money (MTN MoMo / Airtel Money)' : 'Visa / Mastercard'}
                </p>
              </div>
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
              {activeReceipt.items.map((item, idx) => (
                <div key={`${item.name}-${idx}`} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-12 h-12 object-cover border border-light-outline-variant rounded-sm"
                    />
                    <div>
                      <p className="font-body text-body-md text-light-on-surface">{item.name}</p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.sizeLabel} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md tabular-nums">
                    {formatKwacha(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-2">
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatKwacha(activeReceipt.subtotal)}</span>
              </div>
              {activeReceipt.discount > 0 && (
                <div className="flex justify-between font-body text-body-md text-success">
                  <span>Discount ({activeReceipt.promoCode})</span>
                  <span className="font-mono tabular-nums">−{formatKwacha(activeReceipt.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Fulfillment</span>
                <span className="font-mono tabular-nums">
                  {activeReceipt.fulfillmentFee === 0 ? 'Free' : formatKwacha(activeReceipt.fulfillmentFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-light-outline-variant font-title text-title-md text-light-on-surface">
                <span>Total</span>
                <span className="font-mono text-title-lg tabular-nums">{formatKwacha(activeReceipt.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', filter: 'all' })}
                className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm hover:bg-light-primary-container uppercase font-label text-label-lg"
              >
                Continue Shopping
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'about' })}
                className="px-gutter-lg py-gutter-md border border-light-primary text-light-on-surface rounded-sm hover:bg-light-surface-container uppercase font-label text-label-lg"
              >
                Store Hours &amp; Location
              </button>
            </div>
          </section>
        ) : bagItems.length === 0 ? (
          <div className="max-w-lg mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-10 text-center flex flex-col items-center gap-4">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Nothing in your bag yet
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Add your favorite skincare or eyewear items before checking out.
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', filter: 'all' })}
              className="px-gutter-xl py-gutter-md bg-light-primary text-light-on-primary rounded-sm font-label text-label-lg uppercase"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleCompleteOrder}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start"
          >
            {/* Left: Checkout Form */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
              {/* Delivery vs Pickup */}
              <section className="flex flex-col gap-gutter-md">
                <h1 className="font-headline text-headline-md text-light-on-surface">
                  1. Fulfillment Method
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <button
                    type="button"
                    aria-pressed={fulfillment === 'delivery'}
                    onClick={() => setFulfillment('delivery')}
                    className={`p-gutter-lg border rounded-sm text-left flex flex-col gap-gutter-xs transition-colors ${
                      fulfillment === 'delivery'
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      <span className="font-title text-title-md text-light-on-surface">
                        Lusaka Courier Delivery
                      </span>
                      <span
                        className={`font-mono text-mono-md tabular-nums ${
                          courierFee === 0 ? 'text-success' : 'text-light-on-surface'
                        }`}
                      >
                        {courierFee === 0 ? 'Free' : formatKwacha(courierFee)}
                      </span>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Same-day dispatch for orders before 14:00
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={fulfillment === 'pickup'}
                    onClick={() => setFulfillment('pickup')}
                    className={`p-gutter-lg border rounded-sm text-left flex flex-col gap-gutter-xs transition-colors ${
                      fulfillment === 'pickup'
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      <span className="font-title text-title-md text-light-on-surface">
                        Northmead Shop Pickup
                      </span>
                      <span className="font-mono text-mono-md text-success">Free</span>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Shop No. 15 · Held for 72 hours
                    </span>
                  </button>
                </div>
              </section>

              {/* Contact & Address */}
              <section className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  2. Contact &amp; {fulfillment === 'pickup' ? 'Pickup' : 'Delivery'} Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface">
                      Full Name
                    </span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface">
                      Phone (WhatsApp)
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </label>
                </div>

                {fulfillment === 'delivery' ? (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-light-on-surface">
                      Delivery Area &amp; Street Address
                    </span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="w-full px-gutter-md py-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </label>
                ) : (
                  <div className="p-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-sm">
                    <p className="font-body text-body-md text-light-on-surface">
                      Collect at <strong>271 Northmead Shopping Center, Shop No. 15, Lusaka</strong>.
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      Mon–Sat: 08:00 – 18:00 · Sun: 08:00 – 15:00. We’ll message you on WhatsApp when your bag is ready.
                    </p>
                  </div>
                )}
              </section>

              {/* Payment Method */}
              <section className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  3. Payment Method
                </h2>
                <div className="flex flex-col gap-gutter-sm">
                  <label
                    className={`flex flex-col gap-3 p-gutter-md border rounded-sm cursor-pointer transition-colors ${
                      payment === 'momo'
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-gutter-md">
                        <input
                          type="radio"
                          name="payment"
                          checked={payment === 'momo'}
                          onChange={() => setPayment('momo')}
                          className="accent-light-primary w-4 h-4"
                        />
                        <span className="font-title text-title-md text-light-on-surface">
                          Mobile Money (MTN MoMo / Airtel Money)
                        </span>
                      </div>
                      <span className="font-label text-label-sm uppercase text-accent shrink-0">
                        Instant
                      </span>
                    </div>

                    {payment === 'momo' && (
                      <div className="pl-8 flex flex-wrap gap-2">
                        {(['MTN MoMo', 'Airtel Money'] as const).map((network) => (
                          <button
                            key={network}
                            type="button"
                            onClick={() => setMomoNetwork(network)}
                            className={`px-3 py-1.5 rounded-sm border font-label text-label-sm uppercase transition-colors ${
                              momoNetwork === network
                                ? 'bg-light-primary text-light-on-primary border-light-primary'
                                : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                            }`}
                          >
                            {network}
                          </button>
                        ))}
                        <p className="w-full font-body text-body-md text-light-on-surface-variant mt-1">
                          An instant {momoNetwork} prompt will be sent to {phone || 'your phone'} to approve payment.
                        </p>
                      </div>
                    )}
                  </label>

                  <label
                    className={`flex flex-col gap-3 p-gutter-md border rounded-sm cursor-pointer transition-colors ${
                      payment === 'card'
                        ? 'bg-light-surface-container-low border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-gutter-md">
                        <input
                          type="radio"
                          name="payment"
                          checked={payment === 'card'}
                          onChange={() => setPayment('card')}
                          className="accent-light-primary w-4 h-4"
                        />
                        <span className="font-title text-title-md text-light-on-surface">
                          Visa / Mastercard
                        </span>
                      </div>
                      <CreditCard className="w-5 h-5 text-light-on-surface-variant shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </div>

                    {payment === 'card' && (
                      <div className="pl-8 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="Card number"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="sm:col-span-2 px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-mono text-mono-md focus:border-light-primary focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="MM / YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-mono text-mono-md focus:border-light-primary focus:outline-none"
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="CVC"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          className="px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-sm font-mono text-mono-md focus:border-light-primary focus:outline-none"
                        />
                      </div>
                    )}
                  </label>
                </div>
              </section>

              {formError && (
                <p
                  role="alert"
                  className="font-body text-body-md text-light-error bg-light-error-container/50 border border-light-error/30 rounded-sm px-4 py-3"
                >
                  {formError}
                </p>
              )}
            </div>

            {/* Right: Sticky Order Summary */}
            <aside className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-6 lg:p-gutter-xl flex flex-col gap-gutter-lg lg:sticky lg:top-8">
              <h2 className="font-label text-label-lg uppercase text-light-on-surface pb-gutter-sm border-b border-light-outline-variant tabular-nums">
                In Your Bag ({bagCount})
              </h2>

              <div className="flex flex-col gap-gutter-md">
                {bagItems.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const size = getProductSize(product, item.sizeId);
                  return (
                    <div
                      key={`${item.productId}-${item.sizeId}`}
                      className="flex items-center justify-between gap-gutter-md"
                    >
                      <div className="flex items-center gap-gutter-sm min-w-0">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackLabel={product.shortName}
                          className="w-12 h-12 object-cover border border-light-outline-variant rounded-sm shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-body text-body-md text-light-on-surface truncate">
                            {product.shortName}
                          </p>
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            Qty {item.quantity} · {size.shortLabel}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-mono-md tabular-nums shrink-0">
                        {formatKwacha(size.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                <div className="flex justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Subtotal
                  </span>
                  <span className="font-mono text-mono-md tabular-nums">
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
                    Fulfillment
                  </span>
                  <span
                    className={`font-mono text-mono-md tabular-nums ${
                      fulfillmentFee === 0 ? 'text-success' : 'text-light-on-surface'
                    }`}
                  >
                    {fulfillmentFee === 0 ? 'Free' : formatKwacha(fulfillmentFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-gutter-sm border-t border-light-outline-variant">
                  <span className="font-title text-title-md text-light-on-surface">
                    Total Due
                  </span>
                  <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                    {formatKwacha(totalDue)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-gutter-md px-gutter-lg bg-light-primary text-light-on-primary rounded-sm hover:bg-light-primary-container transition-colors duration-state-change uppercase font-label text-label-lg tabular-nums"
              >
                Complete Order — {formatKwacha(totalDue)}
              </button>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Pickup orders are held for 72 hours at 271 Northmead Shopping Center, Shop No. 15.
              </p>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}
