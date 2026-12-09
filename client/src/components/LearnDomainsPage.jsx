import { useEffect, useState } from 'react'
import { fetchActiveDomains } from '../api/domains'
import { DomainCard } from './DomainCard'

/**
 * Learn domains selection view.
 * Loads active domains from the backend API and renders dynamic DomainCard items.
 */
export function LearnDomainsPage({
  onBack,
  onSelectDomain,
  headerLabel = 'Pick a domain · Swing the sword',
}) {
  const [domains, setDomains] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const activeDomains = await fetchActiveDomains({
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setDomains(activeDomains)
          setErrorMessage('')
          setIsLoading(false)
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        setErrorMessage(error.message || 'Unable to load domains.')
        setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [reloadCount])

  const handleRetry = () => {
    setIsLoading(true)
    setErrorMessage('')
    setReloadCount((count) => count + 1)
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 sm:gap-8">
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
          {headerLabel}
        </p>
      </div>

      {isLoading ? (
        <section
          aria-label="Loading domains"
          className="flex flex-wrap items-start justify-center gap-4 py-2 sm:gap-6"
        >
          <div className="aspect-[4/3] w-[calc(50%-0.5rem)] min-w-[152px] max-w-[270px] animate-pulse rounded-2xl border-[3px] border-[#161513] bg-[#fef3c7] p-2.5 shadow-[4px_4px_0px_#161513] sm:w-[255px] sm:p-3 sm:shadow-[6px_6px_0px_#161513] md:w-[272px] md:p-3.5" />
        </section>
      ) : errorMessage ? (
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-6 text-center shadow-[6px_6px_0px_#161513]"
        >
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Could not reach the backend
          </p>
          <p className="text-sm font-medium text-[#450a0a]">{errorMessage}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="cursor-pointer rounded-full border-2 border-[#161513] bg-[#fffbeb] px-4 py-1.5 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[3px_3px_0px_#161513] transition-transform hover:-translate-y-0.5"
          >
            Retry
          </button>
        </section>
      ) : domains.length === 0 ? (
        <section className="mx-auto max-w-md rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] p-6 text-center shadow-[6px_6px_0px_#161513]">
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            No active domains yet
          </p>
          <p className="mt-1 text-sm font-medium text-[#44403c]">
            Add a domain in MongoDB to see it appear here.
          </p>
        </section>
      ) : (
        <section
          aria-label="Available learning domains"
          className="flex flex-wrap items-start justify-center gap-4 py-2 sm:gap-6"
        >
          {domains.map((domain) => (
            <DomainCard
              key={domain._id || domain.slug}
              domain={domain}
              onClick={onSelectDomain}
            />
          ))}
        </section>
      )}
    </main>
  )
}
