import { useEffect, useState } from 'react'
import { fetchDomainBySlug } from '../api/domains'
import { ModuleCard } from './ModuleCard'

/**
 * Modules page for a selected paper (/learn/:slug/:paperSlug).
 * Fetches the domain from the backend API and renders the selected paper's modules.
 */
export function ModulesPage({
  domainSlug,
  paperSlug,
  onBack,
  onSelectModule,
  sectionLabel = 'Modules',
  modulesKey = 'modules',
}) {
  const [domain, setDomain] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const domainData = await fetchDomainBySlug(domainSlug, {
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setDomain(domainData)
          setErrorMessage('')
          setIsLoading(false)
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        setErrorMessage(error.message || 'Unable to load modules.')
        setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [domainSlug, reloadCount])

  const handleRetry = () => {
    setIsLoading(true)
    setErrorMessage('')
    setReloadCount((count) => count + 1)
  }

  const paper = domain?.papers?.find((item) => item.slug === paperSlug) || null
  const modules = Array.isArray(paper?.[modulesKey]) ? paper[modulesKey] : []

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-5 sm:gap-6">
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
          {domain && paper ? `${domain.name} · ${paper.name}` : sectionLabel}
        </p>
      </div>

      <h2 className="text-center font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#161513] sm:text-4xl">
        Modules
      </h2>

      {isLoading ? (
        <section
          aria-label="Loading modules"
          className="flex flex-wrap items-start justify-center gap-4 py-2 sm:gap-6"
        >
          {[1, 2].map((item) => (
            <div
              key={item}
              className="aspect-[4/3] w-[calc(50%-0.5rem)] min-w-[152px] max-w-[270px] animate-pulse rounded-2xl border-[3px] border-[#161513] bg-[#fef3c7] p-2.5 shadow-[4px_4px_0px_#161513] sm:w-[255px] sm:p-3 sm:shadow-[6px_6px_0px_#161513] md:w-[272px] md:p-3.5"
            />
          ))}
        </section>
      ) : errorMessage ? (
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-6 text-center shadow-[6px_6px_0px_#161513]"
        >
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Could not load modules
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
      ) : !paper ? (
        <section className="mx-auto max-w-md rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] p-6 text-center shadow-[6px_6px_0px_#161513]">
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Paper not found
          </p>
          <p className="mt-1 text-sm font-medium text-[#44403c]">
            This paper does not exist in {domain?.name || 'this domain'}.
          </p>
        </section>
      ) : modules.length === 0 ? (
        <section className="mx-auto max-w-md rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] p-6 text-center shadow-[6px_6px_0px_#161513]">
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            No modules yet
          </p>
          <p className="mt-1 text-sm font-medium text-[#44403c]">
            Add modules to {paper.name} in MongoDB to see them here.
          </p>
        </section>
      ) : (
        <section
          aria-label="Paper modules"
          className="flex flex-wrap items-start justify-center gap-4 py-2 sm:gap-6"
        >
          {modules.map((mod, index) => (
            <ModuleCard
              key={mod._id || mod.slug}
              mod={mod}
              index={index}
              onClick={(selectedMod) => onSelectModule(paper, selectedMod)}
            />
          ))}
        </section>
      )}
    </main>
  )
}
