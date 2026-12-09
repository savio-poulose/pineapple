import { CoffinsArtwork } from './CoffinsArtwork'
import { PineappleCoffinArtwork } from './PineappleCoffinArtwork'
import { PortalCard } from './PortalCard'

/**
 * Pendings hub page (/pendings) with two average-big action cards:
 * "See Pendings" (coffins) and "Add Pendings" (pineapple entering a coffin).
 */
export function PendingsPage({ onBack, onExplorePendings, onAddPending }) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 sm:gap-8">
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-[2.5px] border-[#161513] bg-[#fffbeb] px-3.5 py-1.5 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[3px_3px_0px_#161513] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fef08a] active:translate-y-0.5 active:shadow-[2px_2px_0px_#161513] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#161513] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm sm:shadow-[4px_4px_0px_#161513]"
        >
          <span aria-hidden="true">←</span>
          Back
        </button>

        <p className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#161513]/80 sm:text-sm">
          Graveyard · Pendings
        </p>
      </div>

      <section
        aria-label="Pendings actions"
        className="my-auto grid w-full grid-cols-1 gap-5 pb-4 md:grid-cols-2 md:gap-7"
      >
        <PortalCard
          variant="medium"
          title="See Pendings"
          caption="Peek inside the coffins of unsolved topics."
          artwork={<CoffinsArtwork />}
          onClick={onExplorePendings}
          containerClassName="bg-[#121629] hover:shadow-[10px_10px_0px_#6366f1]"
          artworkFrameClassName="bg-[#090c18]"
          titleClassName="text-[#f8fafc]"
          captionClassName="text-[#cbd5e1]"
        />

        <PortalCard
          variant="medium"
          title="Add Pendings"
          caption="Lay another unanswered question to rest."
          artwork={<PineappleCoffinArtwork />}
          onClick={onAddPending}
          containerClassName="bg-[#2e1065] hover:shadow-[10px_10px_0px_#f59e0b]"
          artworkFrameClassName="bg-[#190e2e]"
          titleClassName="text-[#fef9c3]"
          captionClassName="text-[#e9d5ff]"
        />
      </section>
    </main>
  )
}
