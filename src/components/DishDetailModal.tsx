import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Dish } from '../types';
import { DishImage } from './DishImage';

interface DishDetailModalProps {
  dish: Dish | null;
  onClose: () => void;
  onAddMultiple: (dish: Dish, quantity: number) => void;
}

export function DishDetailModal({
  dish,
  onClose,
  onAddMultiple,
}: DishDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={dish.name}
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[820px] bg-white rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.2)] overflow-hidden max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full border border-black/[0.08] bg-white flex items-center justify-center text-[#111111] hover:text-[#EF1717] hover:border-[#EF1717]/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center p-6 sm:p-10">
          {/* Pure-white floating dish showcase */}
          <div className="w-full aspect-square flex items-center justify-center bg-white">
            <DishImage
              src={dish.image}
              alt={dish.name}
              priority
              className="w-[95%] h-[95%] object-contain"
            />
          </div>

          <div className="flex flex-col">
            <p className="text-[12.5px] font-semibold text-[#EF1717] mb-2">
              {dish.category} · {dish.spiceLevel} · {dish.prepTime}
            </p>

            <h2 className="font-display font-bold text-[28px] leading-[1.15] tracking-[-0.025em] text-[#111111] mb-2">
              {dish.name}
            </h2>

            <p className="font-display font-extrabold text-[24px] text-[#EF1717] tabular-nums mb-4">
              ${dish.price.toFixed(2)}
            </p>

            <p className="text-[14.5px] leading-[1.68] text-[#555555] mb-5">
              {dish.fullDescription}
            </p>

            <div className="text-[13px] text-[#666666] mb-5 pb-5 border-b border-black/[0.08]">
              <p className="font-semibold text-[#111111] mb-1.5">Key Ingredients</p>
              <p className="leading-relaxed">{dish.ingredients.join(' · ')}</p>
              <p className="mt-3 text-[#666666]">
                {dish.servingSize} · {dish.calories}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-3 border border-black/[0.12] rounded-full px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[20px] text-center font-bold text-[15px] tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddMultiple(dish, qty);
                  onClose();
                }}
                className="flex-1 bg-[#EF1717] hover:bg-[#D21212] text-white text-[14.5px] font-semibold py-3.5 px-6 rounded-full transition-colors whitespace-nowrap shadow-[0_8px_20px_rgba(239,23,23,0.22)]"
              >
                Add · ${(dish.price * qty).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
