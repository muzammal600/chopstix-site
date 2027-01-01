import { Star } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <section id="reviews" className="bg-white py-20 lg:py-24 border-t border-black/[0.06] scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[13px] font-semibold text-[#EF1717] mb-2">
              Customer Reviews
            </p>
            <h2 className="font-display font-bold text-[clamp(2rem,3.2vw,2.75rem)] tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Trusted by Food Lovers
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#EF1717] text-[#EF1717]" />
              ))}
            </div>
            <div className="text-sm leading-tight">
              <p className="font-display font-extrabold text-[#111111] tabular-nums">
                5.0 / 5.0
              </p>
              <p className="text-[#666666]">1,280+ verified orders</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between pt-6 pb-2 border-t border-black/[0.1]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#EF1717] text-[#EF1717]"
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#666666]">{review.date}</span>
                </div>

                <p className="text-[14.5px] leading-[1.68] text-[#222222] mb-6">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div>
                <p className="font-display font-bold text-[15px] text-[#111111]">
                  {review.name}
                </p>
                <p className="text-[12.5px] text-[#666666] mt-0.5">
                  {review.role} · {review.dishOrdered}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
