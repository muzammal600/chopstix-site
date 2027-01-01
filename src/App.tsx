import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CUSTOMER_REVIEWS, SIGNATURE_DISHES } from './data/menu';
import { CartItem, Dish, DishCategory } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { SearchModal } from './components/SearchModal';
import { VideoModal } from './components/VideoModal';
import { QuickCheckoutPanel } from './components/QuickCheckoutPanel';

const CART_STORAGE_KEY = 'chopstix_cart_v1';

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<DishCategory | 'All'>('All');
  const [activeSection, setActiveSection] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [inspectedDish, setInspectedDish] = useState<Dish | null>(null);
  const [quickCheckoutDish, setQuickCheckoutDish] = useState<Dish | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Array<{ dishId: string; quantity: number }>;
      return parsed
        .map((entry) => {
          const dish = SIGNATURE_DISHES.find((d) => d.id === entry.dishId);
          return dish && entry.quantity > 0
            ? { dish, quantity: entry.quantity }
            : null;
        })
        .filter((x): x is CartItem => x !== null);
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage
  useEffect(() => {
    try {
      const compact = cartItems.map((i) => ({
        dishId: i.dish.id,
        quantity: i.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [cartItems]);

  // Active nav link scroll-spy
  useEffect(() => {
    const sectionIds = ['home', 'menu', 'about', 'gallery', 'reviews', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      setActiveSection('home');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const handleAddToCart = (dish: Dish, qtyToAdd = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        );
      }
      return [...prev, { dish, quantity: qtyToAdd }];
    });
    showToast(`Added ${qtyToAdd > 1 ? `${qtyToAdd}× ` : ''}${dish.name} to cart`);
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (dishId: string) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleClearCart = () => setCartItems([]);

  const handleOrderNow = () => {
    if (cartItems.length > 0) {
      setCartOpen(true);
      return;
    }
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Navbar
        cartCount={cartCount}
        activeSection={activeSection}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectCategory={setSelectedCategory}
        onOrderNow={handleOrderNow}
      />

      <main>
        <HeroSection
          dishes={SIGNATURE_DISHES}
          activeIndex={heroIndex}
          isCheckoutOpen={quickCheckoutDish !== null}
          onChangeIndex={setHeroIndex}
          onSelectDishForCheckout={(dish, idx) => {
            setHeroIndex(idx);
            setQuickCheckoutDish(dish);
          }}
          onOrderNow={handleOrderNow}
          onWatchVideo={() => setVideoOpen(true)}
          onInspectDish={setInspectedDish}
        />

        <MenuSection
          dishes={SIGNATURE_DISHES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          cartItems={cartItems}
          onAddToCart={(dish) => handleAddToCart(dish, 1)}
          onUpdateQty={handleUpdateQty}
          onInspectDish={setInspectedDish}
        />

        <AboutSection onWatchVideo={() => setVideoOpen(true)} />

        <GallerySection
          dishes={SIGNATURE_DISHES}
          onInspectDish={setInspectedDish}
        />

        <ReviewsSection reviews={CUSTOMER_REVIEWS} />

        <ContactFooter onOrderNow={handleOrderNow} />
      </main>

      {/* Slide-Over Cart & Checkout */}
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={() => {
          const el = document.getElementById('menu');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Dish Quick View Modal */}
      <DishDetailModal
        dish={inspectedDish}
        onClose={() => setInspectedDish(null)}
        onAddMultiple={handleAddToCart}
      />

      {/* Live Menu Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        dishes={SIGNATURE_DISHES}
        onClose={() => setSearchOpen(false)}
        onAddToCart={(dish) => handleAddToCart(dish, 1)}
        onSelectDish={(dish) => {
          const idx = SIGNATURE_DISHES.findIndex((d) => d.id === dish.id);
          if (idx >= 0) setHeroIndex(idx);
          setInspectedDish(dish);
        }}
      />

      {/* Kitchen Story Video Reel */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        onOrderNow={handleOrderNow}
      />

      {/* Hero Item Quick Checkout Panel (slides right on desktop, bottom sheet on mobile) */}
      <QuickCheckoutPanel
        dish={quickCheckoutDish}
        onClose={() => setQuickCheckoutDish(null)}
      />

      {/* Subtle Add-to-Cart Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 bg-[#111111] text-white text-[13.5px] font-medium px-5 py-3 rounded-full shadow-[0_14px_36px_rgba(0,0,0,0.22)] whitespace-nowrap"
        >
          <span className="w-5 h-5 rounded-full bg-[#EF1717] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 text-white" />
          </span>
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="ml-1 text-[#FF8A8A] hover:text-white font-semibold underline underline-offset-2"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
