import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_BAG_ITEMS,
  FREE_DELIVERY_THRESHOLD,
  PROMO_CODES,
  STANDARD_DELIVERY_FEE,
  getProductById,
  getProductSize,
} from '../data/products';
import type {
  BagItem,
  CatalogFilter,
  FulfillmentMethod,
  OrderConfirmation,
  RouteView,
} from '../types/store';

const BAG_STORAGE_KEY = 'essential_corner_bag_v1';
const PROMO_STORAGE_KEY = 'essential_corner_promo_v1';

interface StoreContextValue {
  route: RouteView;
  navigate: (next: RouteView) => void;
  bagItems: BagItem[];
  bagCount: number;
  subtotal: number;
  discount: number;
  promoCode: string | null;
  promoError: string | null;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  getDeliveryFee: (method: FulfillmentMethod) => number;
  addToBag: (productId: string, sizeId?: string, quantity?: number) => void;
  updateQuantity: (productId: string, sizeId: string, delta: number) => void;
  removeFromBag: (productId: string, sizeId: string) => void;
  clearBag: () => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
  lastOrder: OrderConfirmation | null;
  setLastOrder: (order: OrderConfirmation | null) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseHashToRoute(hash: string): RouteView {
  const cleaned = hash.replace(/^#/, '') || '/';
  if (cleaned === '/' || cleaned === '') return { page: 'home' };
  if (cleaned === '/about') return { page: 'about' };
  if (cleaned === '/bag') return { page: 'bag' };
  if (cleaned === '/checkout') return { page: 'checkout' };
  if (cleaned.startsWith('/shop')) {
    const [, query] = cleaned.split('?');
    const params = new URLSearchParams(query || '');
    const rawFilter = params.get('filter') as CatalogFilter | null;
    const validFilters: CatalogFilter[] = ['all', 'kbeauty', 'skincare', 'body', 'makeup', 'eyewear'];
    const filter = rawFilter && validFilters.includes(rawFilter) ? rawFilter : 'all';
    return { page: 'shop', filter };
  }
  if (cleaned.startsWith('/product/')) {
    const productId = decodeURIComponent(cleaned.slice('/product/'.length));
    if (getProductById(productId)) {
      return { page: 'product', productId };
    }
    return { page: 'product', productId: 'cosrx-snail-92-cream' };
  }
  return { page: 'home' };
}

function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'shop':
      return route.filter === 'all' ? '#/shop' : `#/shop?filter=${encodeURIComponent(route.filter)}`;
    case 'product':
      return `#/product/${encodeURIComponent(route.productId)}`;
    case 'bag':
      return '#/bag';
    case 'checkout':
      return '#/checkout';
    case 'about':
      return '#/about';
  }
}

function loadInitialBag(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return DEFAULT_BAG_ITEMS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_BAG_ITEMS;
    return parsed.filter(
      (item): item is BagItem =>
        Boolean(item) &&
        typeof item.productId === 'string' &&
        typeof item.sizeId === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        Boolean(getProductById(item.productId)),
    );
  } catch {
    return DEFAULT_BAG_ITEMS;
  }
}

function loadInitialPromo(): string | null {
  try {
    const code = window.localStorage.getItem(PROMO_STORAGE_KEY);
    if (code && PROMO_CODES[code]) return code;
    return null;
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute(window.location.hash));
  const [bagItems, setBagItems] = useState<BagItem[]>(loadInitialBag);
  const [promoCode, setPromoCode] = useState<string | null>(loadInitialPromo);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      if (promoCode) {
        window.localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        window.localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [promoCode]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const navigate = useCallback((next: RouteView) => {
    setSearchOpen(false);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const addToBag = useCallback(
    (productId: string, sizeId?: string, quantity = 1) => {
      const product = getProductById(productId);
      if (!product) return;
      const chosenSize = sizeId ? getProductSize(product, sizeId) : product.sizes[0];
      setBagItems((prev) => {
        const idx = prev.findIndex((i) => i.productId === productId && i.sizeId === chosenSize.id);
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...prev, { productId, sizeId: chosenSize.id, quantity }];
      });
      showToast(`Added ${product.shortName} (${chosenSize.shortLabel}) to bag`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, sizeId: string, delta: number) => {
    setBagItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId || item.sizeId !== sizeId) return item;
        const nextQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: nextQty };
      }),
    );
  }, []);

  const removeFromBag = useCallback((productId: string, sizeId: string) => {
    setBagItems((prev) => prev.filter((item) => !(item.productId === productId && item.sizeId === sizeId)));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
    setPromoCode(null);
    setPromoError(null);
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  );

  const subtotal = useMemo(() => {
    return bagItems.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      const size = getProductSize(product, item.sizeId);
      return sum + size.price * item.quantity;
    }, 0);
  }, [bagItems]);

  const discount = useMemo(() => {
    if (!promoCode || !PROMO_CODES[promoCode]) return 0;
    return Math.round(subtotal * PROMO_CODES[promoCode].discountRate);
  }, [promoCode, subtotal]);

  const getDeliveryFee = useCallback(
    (method: FulfillmentMethod) => {
      if (method === 'pickup') return 0;
      if (subtotal === 0) return 0;
      if (promoCode && PROMO_CODES[promoCode]?.freeDelivery) return 0;
      return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    },
    [promoCode, subtotal],
  );

  const applyPromo = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) {
        setPromoError('Enter a promo code to apply.');
        return false;
      }
      const match = PROMO_CODES[normalized];
      if (!match) {
        setPromoError('Code not recognized. Try ESSENTIAL10 or LUSAKA.');
        return false;
      }
      setPromoCode(normalized);
      setPromoError(null);
      showToast(`Promo ${normalized} applied — ${match.label}`);
      return true;
    },
    [showToast],
  );

  const removePromo = useCallback(() => {
    setPromoCode(null);
    setPromoError(null);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      bagItems,
      bagCount,
      subtotal,
      discount,
      promoCode,
      promoError,
      applyPromo,
      removePromo,
      getDeliveryFee,
      addToBag,
      updateQuantity,
      removeFromBag,
      clearBag,
      isSearchOpen,
      setSearchOpen,
      toastMessage,
      showToast,
      dismissToast,
      lastOrder,
      setLastOrder,
    }),
    [
      route,
      navigate,
      bagItems,
      bagCount,
      subtotal,
      discount,
      promoCode,
      promoError,
      applyPromo,
      removePromo,
      getDeliveryFee,
      addToBag,
      updateQuantity,
      removeFromBag,
      clearBag,
      isSearchOpen,
      toastMessage,
      showToast,
      dismissToast,
      lastOrder,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
