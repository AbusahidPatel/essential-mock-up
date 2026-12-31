import { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { RouteView } from '../types/store';

interface NavLinkItem {
  label: string;
  target: RouteView;
  isActive: (route: RouteView) => boolean;
}

const NAV_ITEMS: NavLinkItem[] = [
  {
    label: 'Shop All',
    target: { page: 'shop', filter: 'all' },
    isActive: (r) => r.page === 'shop' && r.filter === 'all',
  },
  {
    label: 'Skincare',
    target: { page: 'shop', filter: 'skincare' },
    isActive: (r) =>
      (r.page === 'shop' && (r.filter === 'skincare' || r.filter === 'kbeauty')) ||
      r.page === 'product',
  },
  {
    label: 'Makeup',
    target: { page: 'shop', filter: 'makeup' },
    isActive: (r) => r.page === 'shop' && r.filter === 'makeup',
  },
  {
    label: 'Eyewear',
    target: { page: 'shop', filter: 'eyewear' },
    isActive: (r) => r.page === 'shop' && r.filter === 'eyewear',
  },
  {
    label: 'Our Story',
    target: { page: 'about' },
    isActive: (r) => r.page === 'about',
  },
];

export function Header() {
  const { route, navigate, bagCount, setSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (target: RouteView) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-gutter-lg">
        {/* Left: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
          </button>

          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="flex flex-col items-start text-left whitespace-nowrap shrink-0"
          >
            <span className="font-headline text-title-lg tracking-widest uppercase text-light-on-surface leading-tight">
              Essential Corner
            </span>
            <span className="font-label text-[10px] sm:text-label-sm uppercase text-light-on-surface-variant tracking-widest leading-tight">
              Cosmetics
            </span>
          </button>
        </div>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const active = item.isActive(route);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target)}
                aria-current={active ? 'page' : undefined}
                className={`font-label text-label-lg uppercase whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors duration-state-change ${
                  active
                    ? 'text-light-on-surface border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'about' })}
            aria-label="Store location and details"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface transition-colors duration-state-change ${
              route.page === 'about'
                ? 'bg-light-surface-container'
                : 'hover:bg-light-surface-container'
            }`}
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'bag' })}
            aria-label={`Shopping bag with ${bagCount} items`}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface transition-colors duration-state-change ${
              route.page === 'bag'
                ? 'bg-light-surface-container'
                : 'hover:bg-light-surface-container'
            }`}
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {bagCount > 0 && (
              <span className="font-label text-[11px] leading-none absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.isActive(route);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target)}
                className={`text-left px-3 py-2.5 rounded-sm font-label text-label-lg uppercase transition-colors ${
                  active
                    ? 'bg-light-surface-container text-light-on-surface'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
