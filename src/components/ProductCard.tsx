import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatKwacha } from '../data/products';
import type { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  variant?: 'compact' | 'catalog';
}

export function ProductCard({ product, variant = 'catalog' }: ProductCardProps) {
  const { navigate, addToBag } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToBag(product.id, product.sizes[0].id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const displayTitle = variant === 'compact' ? product.shortName : product.name;
  const displaySubtitle = variant === 'compact' ? product.shortSubtitle : product.subtitle;
  const paddingClass = variant === 'compact' ? 'p-gutter-md' : 'p-gutter-lg';

  return (
    <article
      className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-sm ${paddingClass} flex flex-col justify-between gap-gutter-md h-full transition-colors duration-state-change hover:border-light-outline`}
    >
      <button
        type="button"
        onClick={() => navigate({ page: 'product', productId: product.id })}
        className="block aspect-square w-full bg-light-surface-container-low overflow-hidden text-left group"
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fallbackLabel={displayTitle}
          className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
        />
      </button>

      <div className="flex flex-col gap-gutter-xs flex-1">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate({ page: 'product', productId: product.id })}
            className="font-title text-title-md text-light-on-surface hover:text-accent text-left transition-colors duration-state-change"
          >
            {displayTitle}
          </button>
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
            {formatKwacha(product.price)}
          </span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">{displaySubtitle}</p>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className={`w-full py-gutter-sm px-gutter-md rounded-full border font-label text-label-lg transition-colors duration-state-change text-center whitespace-nowrap ${
          justAdded
            ? 'bg-light-primary text-light-on-primary border-light-primary'
            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
        }`}
      >
        {justAdded ? 'Added to Bag' : 'Add to Bag'}
      </button>
    </article>
  );
}
