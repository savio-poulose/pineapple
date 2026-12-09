/**
 * Centered top heading for Pineapple pages.
 * Optionally clickable to navigate back home from inner views.
 */
export function PineappleHeader({ onHomeClick }) {
  const brandContent = (
    <div className="inline-flex items-center gap-3 sm:gap-4">
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 drop-shadow-[2px_3px_0px_#161513] transition-transform duration-300 hover:rotate-12"
      >
        {/* Crown leaves */}
        <path
          d="M32 4 C29 12, 27 17, 32 21 C37 17, 35 12, 32 4 Z"
          fill="#22c55e"
          stroke="#161513"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M20 9 C22 15, 25 19, 30 22 C28 16, 25 12, 20 9 Z"
          fill="#16a34a"
          stroke="#161513"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M44 9 C42 15, 39 19, 34 22 C36 16, 39 12, 44 9 Z"
          fill="#16a34a"
          stroke="#161513"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Pineapple body */}
        <ellipse
          cx="32"
          cy="40"
          rx="16"
          ry="19"
          fill="#facc15"
          stroke="#161513"
          strokeWidth="3"
        />
        {/* Criss-cross pattern */}
        <path
          d="M21 31 L43 49 M18 41 L37 56 M27 24 L46 40"
          stroke="#ca8a04"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M43 31 L21 49 M46 41 L27 56 M37 24 L18 40"
          stroke="#ca8a04"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Cute sunglasses / meme vibe */}
        <rect x="21" y="34" width="9" height="6" rx="1.5" fill="#161513" />
        <rect x="34" y="34" width="9" height="6" rx="1.5" fill="#161513" />
        <path d="M30 36.5 H34" stroke="#161513" strokeWidth="2.5" />
        <path
          d="M23 36 L26 36 M36 36 L39 36"
          stroke="#fef08a"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M27 45 Q32 49 37 45"
          fill="none"
          stroke="#161513"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <h1 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-[#161513] sm:text-5xl md:text-6xl">
        Pineapple
      </h1>
    </div>
  )

  return (
    <header className="flex flex-col items-center justify-center pt-6 pb-4 sm:pt-8 sm:pb-6 select-none">
      {onHomeClick ? (
        <button
          type="button"
          onClick={onHomeClick}
          aria-label="Back to Pineapple home"
          className="cursor-pointer rounded-2xl px-2 py-1 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#161513]"
        >
          {brandContent}
        </button>
      ) : (
        brandContent
      )}
    </header>
  )
}
