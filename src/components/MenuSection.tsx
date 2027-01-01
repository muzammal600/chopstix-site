import { Minus, Plus, Eye } from 'lucide-react';
import { CartItem, Dish, DishCategory } from '../types';
import { DishImage } from './DishImage';

interface MenuSectionProps {
  dishes: Dish[];
  selectedCategory: DishCategory | 'All';
  onSelectCategory: (category: DishCategory | 'All') => void;
  cartItems: CartItem[];
  onAddToCart: (dish: Dish) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onInspectDish: (dish: Dish) => void;
}

const CATEGORIES: Array<DishCategory | 'All'> = [
  'All',
  'Noodles & Rice',
  'Mains',
  'Dumplings & Soup',
];

export function MenuSection({
  dishes,
  selectedCategory,
  onSelectCategory,
  cartItems,
  onAddToCart,
  onUpdateQty,
  onInspectDish,
}: MenuSectionProps) {
  const filteredDishes =
    selectedCategory === 'All'
      ? dishes
      : dishes.filter((d) => d.category === selectedCategory);

  const getItemQuantity = (dishId: string) => {
    const found = cartItems.find((item) => item.dish.id === dishId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="bg-white py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/[0.08]">
          <div>
            <p className="text-[13px] font-semibold text-[#EF1717] mb-2">
              Signature Collection
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.2vw,2.75rem)] tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Popular Chinese Dishes
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter menu by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                    active
                      ? 'bg-[#EF1717] text-white shadow-[0_6px_16px_rgba(239,23,23,0.22)]'
                      : 'bg-[#F5F5F5] text-[#111111] hover:bg-[#111111] hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Dishes' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure-White Floating Dish Grid (ZERO colored boxes or white card frames behind food!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 mt-14">
          {filteredDishes.map((dish) => {
            const qty = getItemQuantity(dish.id);
            return (
              <article
                key={dish.id}
                className="group flex flex-col bg-white pb-8 border-b border-black/[0.08]"
              >
                {/* Floating Food Photo Directly on #FFFFFF Canvas */}
                <button
                  type="button"
                  onClick={() => onInspectDish(dish)}
                  className="relative w-full aspect-square max-w-[300px] mx-auto mb-4 flex items-center justify-center bg-white cursor-pointer"
                  aria-label={`Inspect ${dish.name}`}
                >
                  <DishImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white border border-black/[0.1] shadow-[0_6px_18px_rgba(0,0,0,0.08)] flex items-center justify-center text-[#111111]">
                    <Eye className="w-4 h-4" />
                  </span>
                </button>

                {/* Quiet Unboxed Text Metadata */}
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#666666] mb-1.5">
                  <span>{dish.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.spiceLevel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.prepTime}</span>
                </div>

                {/* Title + Tabular Price */}
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <button
                    type="button"
                    onClick={() => onInspectDish(dish)}
                    className="text-left font-display font-bold text-[20px] text-[#111111] group-hover:text-[#EF1717] transition-colors tracking-[-0.015em]"
                  >
                    {dish.name}
                  </button>
                  <span className="font-display font-extrabold text-[19px] text-[#EF1717] tabular-nums shrink-0">
                    ${dish.price.toFixed(2)}
                  </span>
                </div>

                <p className="text-[14px] leading-[1.6] text-[#555555] mb-6 flex-1">
                  {dish.description}
                </p>

                {/* Add to Cart / Quantity Stepper */}
                <div className="flex items-center justify-between gap-3 mt-auto">
                  <button
                    type="button"
                    onClick={() => onInspectDish(dish)}
                    className="text-[13.5px] font-semibold text-[#111111] hover:text-[#EF1717] underline underline-offset-4 decoration-black/20 hover:decoration-[#EF1717] transition-colors"
                  >
                    View details
                  </button>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(dish)}
                      className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#EF1717] text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      Add to Cart
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-[#EF1717] text-white rounded-full px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(dish.id, -1)}
                        aria-label={`Remove one ${dish.name}`}
                        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-[13.5px] font-bold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(dish.id, 1)}
                        aria-label={`Add one more ${dish.name}`}
                        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
