/**
 * Reusable clickable choice block for Pineapple pages.
 * Supports "hero" (full homepage cards), "medium" (average-big cards), and "poster" (compact landscape cards).
 */
export function PortalCard({
  title,
  caption,
  artwork,
  onClick,
  variant = 'hero',
  containerClassName = '',
  titleClassName = '',
  captionClassName = '',
  artworkFrameClassName = '',
}) {
  const isPoster = variant === 'poster'
  const isMedium = variant === 'medium'

  const cardSizeClass = isPoster
    ? 'aspect-[4/3] w-[calc(50%-0.5rem)] min-w-[152px] max-w-[270px] rounded-2xl p-2.5 shadow-[4px_4px_0px_#161513] active:shadow-[2px_2px_0px_#161513] sm:w-[255px] sm:p-3 sm:shadow-[6px_6px_0px_#161513] md:w-[272px] md:p-3.5'
    : isMedium
      ? 'h-full min-h-[280px] w-full rounded-3xl p-4 shadow-[6px_6px_0px_#161513] active:shadow-[3px_3px_0px_#161513] sm:min-h-[330px] sm:p-5 sm:shadow-[8px_8px_0px_#161513]'
      : 'h-full min-h-[300px] w-full rounded-3xl p-4 shadow-[6px_6px_0px_#161513] active:shadow-[3px_3px_0px_#161513] sm:min-h-[380px] sm:p-7 sm:shadow-[8px_8px_0px_#161513] lg:min-h-[calc(100vh-10.5rem)]'

  const titleSizeClass = isPoster
    ? 'truncate text-base leading-tight sm:text-xl'
    : isMedium
      ? 'text-2xl sm:text-3xl'
      : 'text-3xl sm:text-5xl xl:text-6xl'

  const captionSizeClass = isPoster
    ? 'truncate text-[11px] leading-tight sm:text-xs'
    : isMedium
      ? 'text-sm leading-snug sm:text-base'
      : 'text-sm leading-snug sm:text-lg'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${title} — ${caption}`}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden border-[3px] border-[#161513] text-left transition-all duration-300 ease-out hover:-translate-y-1.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#161513] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f1e7] ${cardSizeClass} ${containerClassName}`}
    >
      <div
        className={`relative flex w-full flex-1 items-center justify-center overflow-hidden border-2 border-[#161513]/80 ${
          isPoster ? 'rounded-xl' : 'rounded-2xl'
        } ${artworkFrameClassName}`}
      >
        {artwork}
      </div>

      <div
        className={
          isPoster
            ? 'mt-2 flex min-w-0 flex-col gap-0.5 sm:mt-2.5'
            : isMedium
              ? 'mt-3.5 flex min-w-0 flex-col gap-1 sm:mt-4'
              : 'mt-4 flex min-w-0 flex-col gap-1.5 sm:mt-6'
        }
      >
        <h2
          className={`font-[var(--font-display)] font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${titleSizeClass} ${titleClassName}`}
        >
          {title}
        </h2>
        <p className={`font-medium ${captionSizeClass} ${captionClassName}`}>
          {caption}
        </p>
      </div>
    </button>
  )
}
