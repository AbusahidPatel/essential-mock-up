import { AnnouncementBar } from './components/AnnouncementBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopCatalogPage } from './pages/ShopCatalogPage';
import { ShoppingBagPage } from './pages/ShoppingBagPage';

function StoreShell() {
  const { route } = useStore();

  if (route.page === 'checkout') {
    return (
      <>
        <CheckoutPage />
        <Toast />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col">
      <AnnouncementBar />
      <Header />

      <div className="flex-1 flex flex-col">
        {route.page === 'home' && <HomePage />}
        {route.page === 'shop' && <ShopCatalogPage initialFilter={route.filter} />}
        {route.page === 'product' && <ProductDetailPage productId={route.productId} />}
        {route.page === 'bag' && <ShoppingBagPage />}
        {route.page === 'about' && <OurStoryPage />}
      </div>

      <Footer />
      <SearchOverlay />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
}
