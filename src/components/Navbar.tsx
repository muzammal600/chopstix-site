import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { ChopstixLogo } from './ChopstixLogo';
import { DishCategory } from '../types';

interface NavbarProps {
  cartCount: number;
  activeSection: string;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectCategory: (category: DishCategory | 'All') => void;
  onOrderNow: () => void;
}

const MENU_CATEGORIES: Array<DishCategory | 'All'> = [
  'All',
  'Noodles & Rice',
  'Mains',
  'Dumplings & Soup',
];

export function Navbar({
  cartCount,
  activeSection,
  onOpenCart,
  onOpenSearch,
  onSelectCategory,
  onOrderNow,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = (id: string) =>
    `relative py-1 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
      activeSection === id
        ? 'text-[#EF1717]'
        : 'text-[#111111] hover:text-[#EF1717]'
    }`;

  const handleCategoryClick = (cat: DishCategory | 'All') => {
    setMenuDropdownOpen(false);
    setMobileOpen(false);
    onSelectCategory(cat);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-all duration-200 ${
        scrolled ? 'border-b border-black/[0.07] py-3' : 'border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 focus-visible:rounded-md"
          aria-label="CHOPSTIX Home"
        >
          <ChopstixLogo compact={scrolled} />
        </a>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 px-7 py-2.5 rounded-full border border-black/[0.07] bg-white shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
        >
          <a href="#home" className={navLinkClass('home')}>
            Home
            {activeSection === 'home' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
            )}
          </a>

          {/* Our Menu Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMenuDropdownOpen((prev) => !prev)}
              aria-expanded={menuDropdownOpen}
              className={`${navLinkClass('menu')} inline-flex items-center gap-1`}
            >
              Our Menu
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  menuDropdownOpen ? 'rotate-180' : ''
                }`}
              />
              {activeSection === 'menu' && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
              )}
            </button>

            {menuDropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3.5 w-48 bg-white border border-black/[0.08] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.09)] py-1.5 z-50">
                {MENU_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className="w-full text-left px-4 py-2 text-[13.5px] font-medium text-[#111111] hover:bg-[#EF1717]/[0.06] hover:text-[#EF1717] transition-colors whitespace-nowrap"
                  >
                    {category === 'All' ? 'All Signature Dishes' : category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="#about" className={navLinkClass('about')}>
            About
            {activeSection === 'about' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
            )}
          </a>

          <a href="#gallery" className={navLinkClass('gallery')}>
            Gallery
            {activeSection === 'gallery' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
            )}
          </a>

          <a href="#reviews" className={navLinkClass('reviews')}>
            Reviews
            {activeSection === 'reviews' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
            )}
          </a>

          <a href="#contact" className={navLinkClass('contact')}>
            Contact
            {activeSection === 'contact' && (
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#EF1717] rounded-full" />
            )}
          </a>
        </nav>

        {/* Right: Search, Cart, Order Now */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search menu"
            className="w-10 h-10 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111111] hover:border-[#EF1717]/40 hover:text-[#EF1717] transition-colors"
          >
            <Search className="w-[17px] h-[17px]" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} items`}
            className="relative w-10 h-10 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111111] hover:border-[#EF1717]/40 hover:text-[#EF1717] transition-colors"
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            <span
              className={`absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[11px] font-bold tabular-nums flex items-center justify-center transition-transform duration-200 ${
                cartCount > 0
                  ? 'bg-[#EF1717] text-white scale-100'
                  : 'bg-[#111111] text-white scale-90'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOrderNow}
            className="hidden sm:inline-flex items-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[14px] font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(239,23,23,0.22)]"
          >
            Order Now
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111111] hover:text-[#EF1717] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/[0.07] bg-white px-6 py-5 shadow-[0_16px_36px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col divide-y divide-black/[0.06]">
            {[
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Our Menu' },
              { id: 'about', label: 'About' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`py-3 text-[15px] font-medium flex items-center justify-between ${
                  activeSection === item.id ? 'text-[#EF1717]' : 'text-[#111111]'
                }`}
              >
                {item.label}
                <ArrowRight className="w-4 h-4 opacity-40" />
              </a>
            ))}
          </div>
          <div className="mt-4 pt-3 flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryClick(category)}
                className="px-3 py-1.5 text-[12.5px] font-medium rounded-md bg-[#F5F5F5] text-[#111111] hover:bg-[#EF1717] hover:text-white transition-colors"
              >
                {category === 'All' ? 'All Dishes' : category}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOrderNow();
            }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[14px] font-semibold py-3 rounded-full transition-colors"
          >
            Order Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
