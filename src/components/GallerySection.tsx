import { ArrowUpRight } from 'lucide-react';
import { Dish } from '../types';
import { DishImage } from './DishImage';

interface GallerySectionProps {
  dishes: Dish[];
  onInspectDish: (dish: Dish) => void;
}

export function GallerySection({ dishes, onInspectDish }: GallerySectionProps) {
  return (
    <section id="gallery" className="bg-white py-20 lg:py-24 border-t border-black/[0.06] scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[13px] font-semibold text-[#EF1717] mb-2">
              Visual Showcase
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.2vw,2.75rem)] tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Fresh From the Wok
            </h2>
          </div>
          <p className="text-[14.5px] text-[#555555] max-w-[38ch]">
            Select any dish below to view full ingredients, spice notes, and add directly to your order.
          </p>
        </div>

        {/* Pure-white asymmetric editorial gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12 items-end">
          {dishes.map((dish, idx) => {
            const isFeatured = idx < 2;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => onInspectDish(dish)}
                className={`group flex flex-col items-center text-center bg-white pb-5 border-b border-black/[0.08] transition-colors hover:border-[#EF1717]/50 ${
                  isFeatured ? 'lg:col-span-3' : 'lg:col-span-2'
                } ${idx === dishes.length - 1 ? 'col-span-2 lg:col-span-2 max-w-xs mx-auto lg:max-w-none w-full' : ''}`}
              >
                <div
                  className={`w-full flex items-center justify-center bg-white mb-3 ${
                    isFeatured ? 'max-w-[360px] aspect-square' : 'max-w-[260px] aspect-square'
                  }`}
                >
                  <DishImage
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="font-display font-bold text-[16px] sm:text-[18px] text-[#111111] group-hover:text-[#EF1717] transition-colors">
                    {dish.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EF1717] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                </div>
                <span className="text-[13px] font-medium text-[#666666] tabular-nums mt-0.5">
                  ${dish.price.toFixed(2)} · {dish.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
