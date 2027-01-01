import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bike,
  ChefHat,
  Flame,
  Headset,
  Leaf,
  Play,
  ShieldCheck,
  Star,
  Utensils,
} from 'lucide-react';
import { Dish } from '../types';
import { HERO_PRAWN_NOODLE_IMAGE } from '../data/menu';
import { HeroBrandWordmark } from './ChopstixLogo';
import { DishImage } from './DishImage';

interface HeroSectionProps {
  dishes: Dish[];
  activeIndex: number;
  isCheckoutOpen: boolean;
  onChangeIndex: (index: number) => void;
  onSelectDishForCheckout: (dish: Dish, index: number) => void;
  onOrderNow: () => void;
  onWatchVideo: () => void;
  onInspectDish: (dish: Dish) => void;
}

interface RightCardConfig {
  label: string;
  dishId: string;
  dishIndex: number;
  image: string;
}

const SLIDE_INTERVAL_MS = 2000;

export function HeroSection({
  dishes,
  activeIndex,
  isCheckoutOpen,
  onChangeIndex,
  onSelectDishForCheckout,
  onOrderNow,
  onWatchVideo,
  onInspectDish,
}: HeroSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  // Ordered to match the vertical 5-card right column:
  // 1. Fried Rice  2. Noodles  3. Chicken Manchurian  4. Dumplings  5. Hot & Sour Soup
  const rightCards: RightCardConfig[] = useMemo(() => {
    const orderedIds = [
      { id: 'chicken-fried-rice', label: 'Fried Rice' },
      { id: 'chicken-chow-mein', label: 'Noodles' },
      { id: 'chicken-manchurian', label: 'Chicken Manchurian' },
      { id: 'chinese-dumplings', label: 'Dumplings' },
      { id: 'hot-sour-soup', label: 'Hot & Sour Soup' },
    ];

    return orderedIds
      .map(({ id, label }) => {
        const dishIndex = dishes.findIndex((d) => d.id === id);
        const dish = dishes[dishIndex];
        if (!dish) return null;
        return {
          label,
          dishId: dish.id,
          dishIndex,
          image: id === 'chicken-chow-mein' ? HERO_PRAWN_NOODLE_IMAGE : dish.image,
        };
      })
      .filter((item): item is RightCardConfig => item !== null);
  }, [dishes]);

  const activeDish = dishes[activeIndex] ?? dishes[0];
  const autoPaused = isPaused || isCheckoutOpen;

  // Auto-advance visibly every 2 seconds following the top-to-bottom right-card order
  useEffect(() => {
    if (autoPaused || rightCards.length === 0) return;

    const timer = window.setInterval(() => {
      const currentCardPos = rightCards.findIndex(
        (c) => c.dishId === activeDish.id
      );
      const nextCard = rightCards[(currentCardPos + 1) % rightCards.length];
      onChangeIndex(nextCard.dishIndex);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeDish.id, autoPaused, onChangeIndex, rightCards]);

  const heroImage =
    activeDish.id === 'chicken-chow-mein'
      ? HERO_PRAWN_NOODLE_IMAGE
      : activeDish.image;
  const heroAlt =
    activeDish.id === 'chicken-chow-mein'
      ? 'Prawn noodle bowl with chopsticks lifting glossy noodles, floating chilies, basil leaves, spring onions and sauce splashes'
      : activeDish.name;

  return (
    <section
      id="home"
      className="relative bg-white overflow-x-clip pt-4 pb-10 sm:pt-6 lg:pt-8 lg:pb-14"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Desktop 3-Column Hero: Text Left | Large Bowl Center | 5 Dish Cards Stacked Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(310px,420px)_minmax(0,1fr)_270px] gap-6 sm:gap-8 lg:gap-5 items-center">
          {/* COLUMN 1: Left Branding, Headline, Description, 3 Feature Icons, CTAs */}
          <div className="flex flex-col items-start z-10 order-1 min-w-0">
            {/* Soft Pink Pill behind "Authentic Chinese Cuisine" */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDECEC] mb-5">
              <Flame className="w-4 h-4 fill-[#EF1717] text-[#EF1717] shrink-0" />
              <span className="text-[13.5px] font-bold text-[#111111] whitespace-nowrap">
                Authentic Chinese Cuisine
              </span>
            </div>

            {/* Big Heading with Chopsticks crossing the red X */}
            <div className="mb-3">
              <HeroBrandWordmark />
            </div>

            <h1 className="font-display font-bold text-[#111111] tracking-[-0.025em] leading-[1.15] text-[clamp(1.65rem,2.3vw,2.15rem)] mb-4">
              Taste the True{' '}
              <span className="text-[#EF1717]">Asian Flavor</span>
            </h1>

            <p className="text-[15.5px] leading-[1.58] text-[#444444] max-w-[34ch] mb-8">
              Delicious Chinese dishes, fresh ingredients and unforgettable taste.
            </p>

            {/* 3 Core Promises */}
            <div className="grid grid-cols-3 gap-4 sm:gap-5 w-full max-w-[340px] mb-9">
              <div className="flex flex-col items-center text-center gap-2.5">
                <span className="w-[54px] h-[54px] rounded-full bg-[#FDECEC] text-[#EF1717] flex items-center justify-center">
                  <ChefHat className="w-6 h-6 stroke-[2]" />
                </span>
                <span className="text-[13px] font-bold leading-tight text-[#111111]">
                  Premium Quality
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2.5">
                <span className="w-[54px] h-[54px] rounded-full bg-[#FDECEC] text-[#EF1717] flex items-center justify-center">
                  <Leaf className="w-6 h-6 stroke-[2]" />
                </span>
                <span className="text-[13px] font-bold leading-tight text-[#111111]">
                  Fresh Ingredients
                </span>
              </div>

              <div className="flex flex-col items-center text-center gap-2.5">
                <span className="w-[54px] h-[54px] rounded-full bg-[#FDECEC] text-[#EF1717] flex items-center justify-center">
                  <Bike className="w-6 h-6 stroke-[2]" />
                </span>
                <span className="text-[13px] font-bold leading-tight text-[#111111]">
                  Fast Delivery
                </span>
              </div>
            </div>

            {/* CTAs: Order Now & Watch Video */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center gap-2.5 bg-[#EF1717] hover:bg-[#D21212] text-white text-[15px] font-bold px-7 py-3.5 rounded-full transition-all duration-200 shadow-[0_10px_26px_rgba(239,23,23,0.28)] hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Utensils className="w-4 h-4" />
                Order Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onWatchVideo}
                className="group inline-flex items-center gap-3 text-[15px] font-bold text-[#111111] hover:text-[#EF1717] transition-colors whitespace-nowrap pr-2"
              >
                <span className="w-12 h-12 rounded-full bg-white border border-black/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.09)] flex items-center justify-center group-hover:scale-105 group-hover:border-[#EF1717]/30 transition-all duration-200">
                  <Play className="w-4 h-4 fill-[#EF1717] text-[#EF1717] ml-0.5" />
                </span>
                Watch Video
              </button>
            </div>
          </div>

          {/* Mobile: side-by-side (Large Food Bowl left + Compact Vertical Menu right); Desktop: lg:contents puts them in columns 2 & 3 */}
          <div className="order-2 grid grid-cols-[minmax(0,1fr)_148px] sm:grid-cols-[minmax(0,1fr)_224px] gap-2.5 sm:gap-5 items-center min-w-0 lg:contents">
            {/* COLUMN 2: Giant Uncropped Transparent-Cutout Bowl (Auto-Slides Every 2s) */}
            <div
              className="relative flex items-center justify-center min-w-0 lg:order-2 py-1 lg:py-0"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div
                key={activeDish.id}
                onClick={() => onInspectDish(activeDish)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectDish(activeDish);
                  }
                }}
                aria-label={`Inspect ${activeDish.name}`}
                className="animate-dish-enter w-full max-w-[580px] aspect-square flex items-center justify-center bg-white cursor-pointer"
              >
                <div className="animate-hero-float w-full h-full flex items-center justify-center">
                  <DishImage
                    src={heroImage}
                    alt={heroAlt}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* COLUMN 3: 5 Dish Cards Stacked Vertically on Right (strictly contained thumbnails, zero overlap) */}
            <div
              className="flex flex-col gap-2 sm:gap-3 lg:gap-3.5 z-10 min-w-0 lg:order-3 w-full"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {rightCards.map((card) => {
                const isActive = activeDish.id === card.dishId;
                const dishObj = dishes[card.dishIndex];
                return (
                  <button
                    key={card.dishId}
                    type="button"
                    onClick={() => onSelectDishForCheckout(dishObj, card.dishIndex)}
                    className={`group relative overflow-hidden flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 p-1.5 sm:p-2 pr-2 sm:pr-3.5 lg:pr-4 min-h-[48px] sm:min-h-[60px] lg:min-h-[70px] rounded-full bg-white text-left transition-all duration-300 border w-full min-w-0 ${
                      isActive
                        ? 'border-[#EF1717]/45 shadow-[0_10px_26px_rgba(239,23,23,0.14)] bg-[#FFF9F9]'
                        : 'border-black/[0.08] shadow-[0_4px_16px_rgba(0,0,0,0.045)] hover:border-black/[0.18] hover:shadow-[0_8px_22px_rgba(0,0,0,0.08)]'
                    }`}
                  >
                    {/* Strictly Contained Food Thumbnail Inside Card */}
                    <span className="w-8 h-8 sm:w-11 sm:h-11 lg:w-[54px] lg:h-[54px] rounded-full shrink-0 overflow-hidden bg-white flex items-center justify-center">
                      <DishImage
                        src={card.image}
                        alt={card.label}
                        className={`w-full h-full object-contain transition-transform duration-300 ${
                          isActive ? 'scale-106' : 'group-hover:scale-106'
                        }`}
                      />
                    </span>

                    <span
                      className={`flex-1 min-w-0 text-[10.5px] sm:text-[13px] lg:text-[14.5px] font-bold leading-tight break-words transition-colors ${
                        isActive
                          ? 'text-[#EF1717]'
                          : 'text-[#111111] group-hover:text-[#EF1717]'
                      }`}
                    >
                      {card.label}
                    </span>

                    <ArrowRight
                      className={`w-3 h-3 sm:w-4 sm:h-4 shrink-0 text-[#EF1717] transition-transform duration-200 ${
                        isActive ? 'translate-x-0.5' : 'group-hover:translate-x-0.5'
                      }`}
                    />

                    {/* Subtle 2-second auto-slide progress underline inside active card */}
                    {isActive && !autoPaused && (
                      <span
                        key={activeDish.id}
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-4 right-4 h-[2px] rounded-full overflow-hidden bg-[#EF1717]/15"
                      >
                        <span className="block h-full w-full bg-[#EF1717] animate-card-progress" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom 4 Features in ONE Crisp Horizontal Bar (matching reference exactly) */}
        <div className="mt-8 lg:mt-10 rounded-2xl border border-black/[0.08] bg-white shadow-[0_10px_32px_rgba(0,0,0,0.045)] px-5 py-5 sm:px-8 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x divide-black/[0.1]">
            <div className="flex items-center gap-4 lg:pr-6">
              <Bike className="w-9 h-9 text-[#EF1717] stroke-[2.2] shrink-0" />
              <div>
                <p className="text-[15.5px] font-bold text-[#111111] leading-tight">
                  Free Delivery
                </p>
                <p className="text-[13px] text-[#444444] mt-0.5">
                  On orders over $20
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:px-6">
              <ShieldCheck className="w-9 h-9 text-[#EF1717] fill-[#EF1717] stroke-white stroke-[2] shrink-0" />
              <div>
                <p className="text-[15.5px] font-bold text-[#111111] leading-tight">
                  Secure Payment
                </p>
                <p className="text-[13px] text-[#444444] mt-0.5">
                  100% Secure &amp; Safe
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:px-6">
              <Headset className="w-9 h-9 text-[#EF1717] stroke-[2.4] shrink-0" />
              <div>
                <p className="text-[15.5px] font-bold text-[#111111] leading-tight">
                  24/7 Support
                </p>
                <p className="text-[13px] text-[#444444] mt-0.5">
                  Always Here for You
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:pl-6">
              <Star className="w-9 h-9 text-[#EF1717] fill-[#EF1717] shrink-0" />
              <div>
                <p className="text-[15.5px] font-bold text-[#111111] leading-tight tabular-nums">
                  5.0 Reviews
                </p>
                <p className="text-[13px] text-[#444444] mt-0.5">
                  Trusted by Food Lovers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
