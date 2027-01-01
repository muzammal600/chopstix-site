import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * Renders studio food photography blended seamlessly onto pure #FFFFFF
 * backgrounds (zero rectangular frame edges or colored container boxes).
 * Includes a resilient fallback if the asset ever fails to load.
 */
export function DishImage({ src, alt, className = '', priority = false }: DishImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F8F8F8] text-[#666666] rounded-full aspect-square p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 text-[#EF1717] mb-2" />
        <span className="text-xs font-medium text-center leading-tight">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`food-cutout object-contain select-none ${className}`}
    />
  );
}
