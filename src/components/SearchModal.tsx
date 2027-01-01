import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { Dish } from '../types';
import { DishImage } from './DishImage';

interface SearchModalProps {
  isOpen: boolean;
  dishes: Dish[];
  onClose: () => void;
  onAddToCart: (dish: Dish) => void;
  onSelectDish: (dish: Dish) => void;
}

export function SearchModal({
  isOpen,
  dishes,
  onClose,
  onAddToCart,
  onSelectDish,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return dishes;
    return dishes.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }, [dishes, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search CHOPSTIX menu"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[600px] bg-white rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.22)] overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-black/[0.08]">
          <Search className="w-5 h-5 text-[#EF1717] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chow mein, dumplings, spicy, tofu..."
            className="flex-1 text-[15.5px] text-[#111111] placeholder:text-[#999999] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-4 py-3 divide-y divide-black/[0.06]">
          {results.length === 0 ? (
            <p className="py-12 text-center text-[14px] text-[#666666]">
              No dishes matched &ldquo;{query}&rdquo;. Try searching for noodles, rice, chicken, or soup.
            </p>
          ) : (
            results.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center gap-4 px-2 py-3 hover:bg-[#FAFAFA] rounded-xl transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectDish(dish);
                    onClose();
                  }}
                  className="w-16 h-16 shrink-0 flex items-center justify-center bg-white"
                >
                  <DishImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectDish(dish);
                    onClose();
                  }}
                  className="flex-1 min-w-0 text-left"
                >
                  <p className="font-display font-bold text-[15.5px] text-[#111111] truncate">
                    {dish.name}
                  </p>
                  <p className="text-[12.5px] text-[#666666] truncate">
                    {dish.category} · {dish.spiceLevel} · ${dish.price.toFixed(2)}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onAddToCart(dish)}
                  className="inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#EF1717] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-full transition-colors shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
