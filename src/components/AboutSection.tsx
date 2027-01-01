import { Play } from 'lucide-react';
import { CHEF_WOK_IMAGE } from '../data/menu';

interface AboutSectionProps {
  onWatchVideo: () => void;
}

export function AboutSection({ onWatchVideo }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white py-20 lg:py-28 border-t border-black/[0.06] scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Editorial Wok-Fire Photography */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#111111] min-h-[340px] lg:min-h-[480px] group">
            <img
              src={CHEF_WOK_IMAGE}
              alt="CHOPSTIX master chef tossing a seasoned wok over high flames"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[20%_55%] scale-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.1]"
            />
            {/* Measured gradient scrim to keep background signage subdued and caption legible */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35"
            />
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-1/2 h-1/3 bg-gradient-to-bl from-black/90 via-black/55 to-transparent"
            />

            <button
              type="button"
              onClick={onWatchVideo}
              aria-label="Play kitchen story reel"
              className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 inline-flex items-center gap-3.5 text-white text-left group/play"
            >
              <span className="w-14 h-14 rounded-full bg-[#EF1717] hover:bg-[#D21212] flex items-center justify-center shadow-[0_12px_28px_rgba(239,23,23,0.45)] transition-transform duration-200 group-hover/play:scale-105">
                <Play className="w-5 h-5 fill-white text-white ml-0.5" />
              </span>
              <span>
                <span className="block text-[15px] font-bold leading-tight">
                  Inside Our Kitchen
                </span>
                <span className="block text-[12.5px] text-white/75 mt-0.5">
                  Watch how wok-hei flavor is born
                </span>
              </span>
            </button>
          </div>

          {/* Right: Story & Craftsmanship */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-[13px] font-semibold text-[#EF1717] mb-3">
              About CHOPSTIX
            </p>

            <h2 className="font-display font-bold text-[clamp(2rem,3vw,2.75rem)] tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance] mb-5">
              Fire, Precision, and Three Generations of Taste.
            </h2>

            <p className="text-[15.5px] leading-[1.7] text-[#555555] mb-5 max-w-[52ch]">
              At CHOPSTIX, every dish starts before sunrise: hand-rolling thin dumpling wrappers, simmering aromatic broths, slicing crisp farm vegetables, and seasoning carbon-steel woks for blistering heat.
            </p>

            <p className="text-[15.5px] leading-[1.7] text-[#555555] mb-10 max-w-[52ch]">
              Our sauces are balanced in-house with aged double-fermented soy, Chinkiang black vinegar, roasted garlic, and fragrant Sichuan chili oil—delivering bold flavor that stays bright, clean, and unforgettable down to the last bite.
            </p>

            {/* Clean Hairline Milestone Row */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-black/[0.08]">
              <div>
                <p className="font-display font-extrabold text-[28px] sm:text-[32px] text-[#111111] tabular-nums leading-none">
                  18<span className="text-[#EF1717]">+</span>
                </p>
                <p className="text-[12.5px] text-[#666666] mt-2 leading-snug">
                  Years of culinary craft
                </p>
              </div>
              <div>
                <p className="font-display font-extrabold text-[28px] sm:text-[32px] text-[#111111] tabular-nums leading-none">
                  100<span className="text-[#EF1717]">%</span>
                </p>
                <p className="text-[12.5px] text-[#666666] mt-2 leading-snug">
                  Cooked fresh to order
                </p>
              </div>
              <div>
                <p className="font-display font-extrabold text-[28px] sm:text-[32px] text-[#111111] tabular-nums leading-none">
                  45K<span className="text-[#EF1717]">+</span>
                </p>
                <p className="text-[12.5px] text-[#666666] mt-2 leading-snug">
                  Signature bowls served
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
