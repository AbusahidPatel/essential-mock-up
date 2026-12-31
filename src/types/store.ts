export type ProductCategory = 'kbeauty' | 'skincare' | 'body' | 'eyewear';

export type CatalogFilter = 'all' | 'kbeauty' | 'skincare' | 'body' | 'makeup' | 'eyewear';

export type SortOption = 'best-sellers' | 'price-asc' | 'price-desc' | 'newest';

export interface ProductSize {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  subtitle: string;
  shortSubtitle: string;
  badge?: string;
  isBestSeller?: boolean;
  isMakeup?: boolean;
  popularityRank: number;
  arrivalRank: number;
  price: number;
  sizes: ProductSize[];
  rating: number;
  reviewCount: number;
  description: string;
  howToUse: string;
  keyActives: string;
  policyNote?: string;
  image: string;
  imageAlt: string;
  gallery: ProductGalleryImage[];
  routinePairId: string;
}

export interface BagItem {
  productId: string;
  sizeId: string;
  quantity: number;
}

export type FulfillmentMethod = 'delivery' | 'pickup';

export type PaymentMethod = 'momo' | 'card';

export type RouteView =
  | { page: 'home' }
  | { page: 'shop'; filter: CatalogFilter }
  | { page: 'product'; productId: string }
  | { page: 'bag' }
  | { page: 'checkout' }
  | { page: 'about' };

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  fulfillment: FulfillmentMethod;
  payment: PaymentMethod;
  customerName: string;
  phone: string;
  address: string;
  subtotal: number;
  discount: number;
  fulfillmentFee: number;
  total: number;
  promoCode: string | null;
  items: Array<{
    name: string;
    sizeLabel: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
}
