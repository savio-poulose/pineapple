import { useEffect, useRef, useState } from 'react'
import { fetchDomainBySlug } from '../api/domains'
import { fetchModulePendings } from '../api/pendings'
import { lookupPendingTopic } from '../api/topics'
import { PendingAnswerModal } from './PendingAnswerModal'

function formatReviewDate(isoDateString) {
  const dateKey = String(isoDateString || '').slice(0, 10)
  if (!dateKey) return 'Unknown Date'
  const date = new Date(`${dateKey}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return dateKey
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function getPendingLines(doc) {
  if (Array.isArray(doc?.items) && doc.items.length > 0) {
    return doc.items
  }
  if (typeof doc?.text === 'string' && doc.text.trim()) {
    return [doc.text.trim()]
  }
  return []
}

/**
 * Module Pendings page (/pendings/see/:domainSlug/:paperSlug/:moduleSlug).
 * Displays each buried pending document as a scrollable card with its date header,
 * styled in the Pineapple neo-brutalist theme.
 */
export function ModulePendingsPage({
  domainSlug,
  paperSlug,
  moduleSlug,
  onBack,
  onAddPending,
  onOpenLearnTopic,
}) {
  const [domain, setDomain] = useState(null)
  const [pendings, setPendings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)
  const [sortOrder, setSortOrder] = useState('newest')
  const [activeLineKey, setActiveLineKey] = useState(null)
  const [modalState, setModalState] = useState({
    isOpen: false,
    query: '',
    loading: false,
    error: '',
    data: null,
  })
  const lookupAbortRef = useRef(null)
  const loadingTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      clearTimeout(loadingTimerRef.current)
      lookupAbortRef.current?.abort()
    }
  }, [])

  const paper = domain?.papers?.find((item) => item.slug === paperSlug) || null
  const mod =
    paper?.pendingModules?.find((item) => item.slug === moduleSlug) ||
    paper?.modules?.find((item) => item.slug === moduleSlug) ||
    null

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const domainData = await fetchDomainBySlug(domainSlug, {
          signal: controller.signal,
        })
        if (controller.signal.aborted) return

        const matchedPaper =
          domainData?.papers?.find((item) => item.slug === paperSlug) || null
        const matchedMod =
          matchedPaper?.pendingModules?.find(
            (item) => item.slug === moduleSlug,
          ) ||
          matchedPaper?.modules?.find((item) => item.slug === moduleSlug) ||
          null

        let loadedPendings = []
        if (matchedPaper && matchedMod) {
          loadedPendings = await fetchModulePendings(
            {
              paperId: matchedPaper._id,
              moduleId: matchedMod._id,
              sort: sortOrder,
            },
            { signal: controller.signal },
          )
        }

        if (!controller.signal.aborted) {
          setDomain(domainData)
          setPendings(loadedPendings)
          setErrorMessage('')
          setIsLoading(false)
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        setErrorMessage(error.message || 'Unable to load module pendings.')
        setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [domainSlug, paperSlug, moduleSlug, sortOrder, reloadCount])

  const handleRetry = () => {
    setIsLoading(true)
    setErrorMessage('')
    setReloadCount((count) => count + 1)
  }

  const handleSortChange = (nextOrder) => {
    if (nextOrder === sortOrder) return
    setIsLoading(true)
    setSortOrder(nextOrder)
  }

  const handlePendingLineClick = async (line, lineKey) => {
    clearTimeout(loadingTimerRef.current)
    lookupAbortRef.current?.abort()
    const controller = new AbortController()
    lookupAbortRef.current = controller

    setActiveLineKey(lineKey)
    loadingTimerRef.current = setTimeout(() => {
      if (!controller.signal.aborted) {
        setModalState({
          isOpen: true,
          query: line,
          loading: true,
          error: '',
          data: null,
        })
      }
    }, 300)

    try {
      const result = await lookupPendingTopic(line, domainSlug, {
        signal: controller.signal,
      })

      if (controller.signal.aborted) return
      clearTimeout(loadingTimerRef.current)
      setActiveLineKey(null)

      if (result.source === 'learn' && result.match && onOpenLearnTopic) {
        setModalState((prev) => ({ ...prev, isOpen: false }))
        onOpenLearnTopic(result.match)
        return
      }

      setModalState({
        isOpen: true,
        query: line,
        loading: false,
        error: '',
        data: result.external || null,
      })
    } catch (error) {
      if (error.name === 'AbortError' || controller.signal.aborted) return
      clearTimeout(loadingTimerRef.current)
      setActiveLineKey(null)
      setModalState({
        isOpen: true,
        query: line,
        loading: false,
        error: error.message || 'Unable to fetch information for this topic.',
        data: null,
      })
    }
  }

  const handleCloseModal = () => {
    clearTimeout(loadingTimerRef.current)
    lookupAbortRef.current?.abort()
    setActiveLineKey(null)
    setModalState((prev) => ({ ...prev, isOpen: false }))
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-5 pb-10 sm:gap-6 sm:pb-12">
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-[2.5px] border-[#161513] bg-[#fffbeb] px-3.5 py-1.5 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[3px_3px_0px_#161513] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fef08a] active:translate-y-0.5 active:shadow-[2px_2px_0px_#161513] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#161513] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm sm:shadow-[4px_4px_0px_#161513]"
        >
          <span aria-hidden="true">←</span>
          Back
        </button>

        <p className="break-all font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#161513]/80 sm:text-sm">
          {domain && paper && mod
            ? `${domain.name} · ${paper.name} · ${mod.name}`
            : `${domainSlug} · ${paperSlug} · ${moduleSlug}`}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="h-28 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#1e293b] shadow-[6px_6px_0px_#161513]" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[5px_5px_0px_#161513]"
              />
            ))}
          </div>
        </div>
      ) : errorMessage ? (
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-6 text-center shadow-[6px_6px_0px_#161513]"
        >
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Could not load pendings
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
      ) : !mod ? (
        <section className="mx-auto max-w-md rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] p-6 text-center shadow-[6px_6px_0px_#161513]">
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Module not found
          </p>
          <p className="mt-1 text-sm font-medium text-[#44403c]">
            This module was not found under {domain?.name || domainSlug}.
          </p>
        </section>
      ) : (
        <>
          {/* Module Pendings Banner */}
          <section className="flex min-w-0 flex-col justify-between gap-4 rounded-3xl border-[3px] border-[#161513] bg-[#121629] p-4 text-[#f8fafc] shadow-[6px_6px_0px_#161513] sm:flex-row sm:items-center sm:p-7 sm:shadow-[8px_8px_0px_#161513]">
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[#161513] bg-[#1e2440] text-2xl shadow-[3px_3px_0px_#6366f1] sm:h-16 sm:w-16 sm:text-4xl"
              >
                🪦
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#a5b4fc] sm:text-xs">
                    Pendings Graveyard
                  </p>
                  <span className="rounded-full border border-[#6366f1] bg-[#1e2440] px-2.5 py-0.5 font-[var(--font-mono)] text-[11px] font-bold text-[#fef08a]">
                    {pendings.length}{' '}
                    {pendings.length === 1 ? 'pending' : 'pendings'}
                  </span>
                </div>
                <h2 className="break-words font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#f8fafc] sm:text-4xl">
                  {mod.name} Pendings
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <div
                role="group"
                aria-label="Sort pendings by date"
                className="inline-flex rounded-full border-2 border-[#334155] bg-[#0b0e1a] p-1"
              >
                {[
                  { id: 'newest', label: 'Newest' },
                  { id: 'oldest', label: 'Oldest' },
                ].map((option) => {
                  const isSelected = sortOrder === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSortChange(option.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-[var(--font-mono)] text-xs font-bold transition-colors sm:px-3.5 ${
                        isSelected
                          ? 'bg-[#fef08a] text-[#161513]'
                          : 'text-[#cbd5e1] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>

              {onAddPending && (
                <button
                  type="button"
                  onClick={onAddPending}
                  className="cursor-pointer rounded-full border-2 border-[#161513] bg-[#ffb703] px-3.5 py-1.5 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[2px_2px_0px_#161513] transition-transform hover:-translate-y-0.5"
                >
                  + Add
                </button>
              )}
            </div>
          </section>

          {/* Scrollable Date Cards Grid (1 document = 1 pending card) */}
          {pendings.length === 0 ? (
            <section className="flex min-h-[210px] flex-col items-center justify-center rounded-3xl border-[3px] border-dashed border-[#161513]/40 bg-[#fffbeb] p-6 text-center shadow-[5px_5px_0px_#161513]">
              <span aria-hidden="true" className="text-3xl">
                ⚰️
              </span>
              <p className="mt-2 font-[var(--font-display)] text-base font-extrabold text-[#161513] sm:text-lg">
                No pendings buried here yet.
              </p>
              <p className="mt-1 font-[var(--font-mono)] text-xs text-[#57534e]">
                Each pending you bury for {mod.name} will appear as a date card here.
              </p>
            </section>
          ) : (
            <section
              aria-label="Buried pending cards"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {pendings.map((doc, docIndex) => {
                const lines = getPendingLines(doc)
                const docId = doc._id || String(docIndex)

                return (
                  <article
                    key={docId}
                    className="flex min-w-0 flex-col overflow-hidden rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[5px_5px_0px_#161513] transition-transform duration-200 hover:-translate-y-1 sm:shadow-[6px_6px_0px_#161513]"
                  >
                    <header className="border-b-[2.5px] border-[#161513] bg-[#fef08a] px-4 py-2.5 text-center">
                      <time
                        dateTime={String(doc.reviewDate || '').slice(0, 10)}
                        className="font-[var(--font-mono)] text-xs font-extrabold tracking-wide text-[#161513] sm:text-sm"
                      >
                        {formatReviewDate(doc.reviewDate)}
                      </time>
                    </header>

                    <div className="max-h-[280px] flex-1 overflow-y-auto p-3.5 sm:p-4">
                      <ul className="space-y-1.5">
                        {lines.map((line, lineIndex) => {
                          const lineKey = `${docId}-${lineIndex}`
                          const isBusy = activeLineKey === lineKey

                          return (
                            <li key={lineKey}>
                              <button
                                type="button"
                                onClick={() =>
                                  handlePendingLineClick(line, lineKey)
                                }
                                className="group flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-xl border-2 border-transparent px-2 py-1.5 text-left text-sm leading-snug text-[#161513] transition-all hover:border-[#161513] hover:bg-[#fef08a] hover:shadow-[2px_2px_0px_#161513] focus-visible:border-[#161513] focus-visible:bg-[#fef08a] focus-visible:outline-none"
                              >
                                <span className="min-w-0 flex-1 break-words font-semibold text-[#161513]">
                                  {line}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="mt-0.5 shrink-0 font-[var(--font-mono)] text-xs font-extrabold text-[#57534e] transition-transform group-hover:translate-x-0.5 group-hover:text-[#161513]"
                                >
                                  {isBusy ? '...' : '→'}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  </article>
                )
              })}
            </section>
          )}
        </>
      )}

      <PendingAnswerModal
        isOpen={modalState.isOpen}
        query={modalState.query}
        loading={modalState.loading}
        error={modalState.error}
        data={modalState.data}
        onClose={handleCloseModal}
      />
    </main>
  )
}
