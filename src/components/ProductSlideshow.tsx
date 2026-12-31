import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ProductGalleryImage } from '../types/store';
import { SafeImage } from './SafeImage';

interface ProductSlideshowProps {
  images: ProductGalleryImage[];
  productId: string;
  fallbackLabel: string;
  autoPlayIntervalMs?: number;
}

export function ProductSlideshow({
  images,
  productId,
  fallbackLabel,
  autoPlayIntervalMs = 4500,
}: ProductSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = images.length;

  useEffect(() => {
    setCurrentIndex(0);
  }, [productId]);

  const goTo = useCallback(
    (index: number) => {
      if (count <= 1) return;
      setCurrentIndex(((index % count) + count) % count);
    },
    [count],
  );

  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  useEffect(() => {
    if (!isPlaying || isHovered || count <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, count, autoPlayIntervalMs]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPlaying((prev) => !prev);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const activeSlide = images[currentIndex] ?? images[0];

  return (
    <div
      className="flex flex-col gap-gutter-md"
      aria-roledescription="carousel"
      aria-label={`${fallbackLabel} image slideshow`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Sliding Viewport */}
      <div
        className="relative aspect-square w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          aria-live="off"
        >
          {images.map((img, idx) => (
            <div
              key={`${productId}-slide-${idx}`}
              className="w-full h-full shrink-0"
              aria-hidden={idx !== currentIndex}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                fallbackLabel={fallbackLabel}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Previous / Next Controls */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change shadow-sm"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </>
        )}

        {/* Bottom Scrim Bar: Caption, Dots & Autoplay Control */}
        {count > 1 && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-primary/70 via-light-primary/35 to-transparent pt-8 pb-3 px-4 flex items-center justify-between gap-3">
            <span className="font-body text-body-md text-light-on-primary truncate">
              {activeSlide.alt}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5" role="group" aria-label="Choose slide">
                {images.map((_, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={`${productId}-dot-${idx}`}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Go to slide ${idx + 1} of ${count}`}
                      aria-current={active ? 'true' : undefined}
                      className={`h-1.5 rounded-full transition-all duration-state-change ${
                        active
                          ? 'w-6 bg-light-on-primary'
                          : 'w-1.5 bg-light-on-primary/50 hover:bg-light-on-primary/80'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="font-mono text-mono-md text-light-on-primary/90 tabular-nums ml-1">
                {currentIndex + 1}/{count}
              </span>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface/90 text-light-on-surface hover:bg-light-surface transition-colors duration-state-change"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-4 gap-gutter-md">
        {images.map((img, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={`${productId}-thumb-${idx}`}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`View slide ${idx + 1}: ${img.alt}`}
              aria-pressed={active}
              className={`relative aspect-square bg-light-surface-container-lowest border rounded-sm overflow-hidden transition-all duration-state-change ${
                active
                  ? 'border-light-primary ring-1 ring-light-primary opacity-100'
                  : 'border-light-outline-variant opacity-75 hover:opacity-100 hover:border-light-primary'
              }`}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                fallbackLabel={fallbackLabel}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
