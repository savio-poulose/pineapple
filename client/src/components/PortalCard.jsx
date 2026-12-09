/**
 * Reusable clickable choice block for Pineapple pages.
 * Supports "hero" (full homepage cards) and "poster" (compact landscape domain cards).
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

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${title} — ${caption}`}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden border-[3px] border-[#161513] text-left transition-all duration-300 ease-out hover:-translate-y-1.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#161513] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f6f1e7] ${
        isPoster
          ? 'aspect-[4/3] w-[190px] rounded-2xl p-2.5 shadow-[5px_5px_0px_#161513] active:shadow-[2px_2px_0px_#161513] sm:w-[210px]'
          : 'h-full min-h-[380px] w-full rounded-3xl p-5 shadow-[8px_8px_0px_#161513] active:shadow-[4px_4px_0px_#161513] sm:p-7 lg:min-h-[calc(100vh-10.5rem)]'
      } ${containerClassName}`}
    >
      <div
        className={`relative flex w-full flex-1 items-center justify-center overflow-hidden border-2 border-[#161513]/80 ${
          isPoster ? 'rounded-xl' : 'rounded-2xl'
        } ${artworkFrameClassName}`}
      >
        {artwork}
      </div>

      <div className={isPoster ? 'mt-2 flex flex-col gap-0.5' : 'mt-5 flex flex-col gap-1.5 sm:mt-6'}>
        <h2
          className={`font-[var(--font-display)] font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
            isPoster ? 'text-base leading-tight sm:text-lg' : 'text-4xl sm:text-5xl xl:text-6xl'
          } ${titleClassName}`}
        >
          {title}
        </h2>
        <p
          className={`font-medium ${
            isPoster ? 'truncate text-[11px] leading-tight' : 'text-base leading-snug sm:text-lg'
          } ${captionClassName}`}
        >
          {caption}
        </p>
      </div>
    </button>
  )
}
