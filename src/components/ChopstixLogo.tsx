interface ChopstixLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function ChopstixLogo({ inverted = false, compact = false }: ChopstixLogoProps) {
  const inkColor = inverted ? '#FFFFFF' : '#111111';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      {/* Custom Chopsticks & Bowl Emblem matching reference */}
      <svg
        width={compact ? 42 : 52}
        height={compact ? 34 : 42}
        viewBox="0 0 60 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Chopsticks angled into bowl */}
        <path
          d="M17 25L36 4.5"
          stroke={inkColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M23.5 25L41.5 7.5"
          stroke={inkColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Outer bowl rim highlight */}
        <path
          d="M7 24C12 19 20 18.5 26 21.5C32 18.5 39.5 19.5 44 24H7Z"
          fill="#EF1717"
        />
        {/* Bowl body */}
        <path
          d="M6.5 24H44.5C43.2 33.5 35.8 40 25.5 40C15.2 40 7.8 33.5 6.5 24Z"
          fill={inkColor}
        />
        {/* Red wave accent across inner bowl */}
        <path
          d="M11 26.5C15.5 23.5 20 27.5 25.5 25C31 22.5 36.5 24.5 40 26.5C38.5 32 33 36.2 25.5 36.2C18 36.2 12.5 32 11 26.5Z"
          fill="#EF1717"
        />
        {/* Bowl foot */}
        <path
          d="M19 40.5H32C32 42.3 30.8 43.2 29.3 43.2H21.7C20.2 43.2 19 42.3 19 40.5Z"
          fill={inkColor}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className="font-display font-extrabold tracking-tight flex items-baseline"
          style={{
            fontSize: compact ? '1.35rem' : '1.65rem',
            color: inkColor,
            letterSpacing: '-0.035em',
          }}
        >
          <span>CHOPSTI</span>
          <span className="text-[#EF1717] relative inline-block">
            X
            {/* Subtle chopstick diagonal crossing the X leg */}
            <svg
              viewBox="0 0 28 34"
              fill="none"
              className="absolute -top-0.5 -right-0.5 w-[18px] h-[22px] pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M5 30L21 4"
                stroke={inkColor}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>
        {!compact && (
          <span
            className="text-[9.5px] font-semibold tracking-[0.26em] uppercase mt-1"
            style={{ color: inverted ? 'rgba(255,255,255,0.68)' : '#111111' }}
          >
            Chinese Restaurant
          </span>
        )}
      </span>
    </span>
  );
}

/**
 * Large display wordmark used inside the Hero left column,
 * featuring two bold black chopsticks crossing through the red X
 * on both desktop and mobile.
 */
export function HeroBrandWordmark() {
  return (
    <div className="inline-flex items-end relative select-none pr-7 sm:pr-10" aria-label="CHOPSTIX">
      <span
        className="font-display font-extrabold leading-[0.88] tracking-[-0.045em] text-[#111111]"
        style={{ fontSize: 'clamp(3.15rem, 5.4vw, 4.9rem)' }}
      >
        CHOPSTI
        <span className="relative inline-block text-[#EF1717]">
          X
          {/* Crossed ebony chopsticks slicing diagonally across the red X (visible on all screen sizes) */}
          <svg
            viewBox="0 0 68 88"
            fill="none"
            className="absolute -top-[18%] -right-[42%] w-[0.82em] h-[1.12em] pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M12 80L48 6"
              stroke="#111111"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              d="M21 80L61 14"
              stroke="#111111"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              d="M26 78L64 24"
              stroke="#111111"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.88"
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
