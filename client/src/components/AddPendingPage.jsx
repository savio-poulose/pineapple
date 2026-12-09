import { useEffect, useState } from 'react'
import { fetchDomainBySlug } from '../api/domains'
import { createPendings } from '../api/pendings'

const MAX_ITEMS_PER_BATCH = 100
const MAX_ITEM_CHARS = 500

function getTodayDateInput() {
  const now = new Date()
  const year = String(now.getFullYear())
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parsePendingLines(rawText) {
  return rawText
    .split('\n')
    .map((line) => line.replace(/^[-*•\s]+/, '').trim())
    .filter(Boolean)
}

/**
 * Add Pendings page (/pendings/add/:domainSlug/:paperSlug/:moduleSlug).
 * Submits date-stamped pendings with paperId and moduleId to MongoDB.
 */
export function AddPendingPage({
  domainSlug,
  paperSlug,
  moduleSlug,
  onBack,
  onSubmitted,
  onViewPendings,
}) {
  const [domain, setDomain] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)
  const [reviewDate, setReviewDate] = useState(getTodayDateInput)
  const [rawPendings, setRawPendings] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [didSave, setDidSave] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await fetchDomainBySlug(domainSlug, {
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setDomain(data)
          setErrorMessage('')
          setIsLoading(false)
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        setErrorMessage(error.message || 'Unable to load module details.')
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
  const mod =
    paper?.pendingModules?.find((item) => item.slug === moduleSlug) ||
    paper?.modules?.find((item) => item.slug === moduleSlug) ||
    null

  const parsedItems = parsePendingLines(rawPendings)
  const overLineCountLimit = parsedItems.length > MAX_ITEMS_PER_BATCH
  const overCharLimit = parsedItems.some((item) => item.length > MAX_ITEM_CHARS)
  const validationNotice = overLineCountLimit
    ? `Too many lines (${parsedItems.length}/${MAX_ITEMS_PER_BATCH}). Split into smaller batches.`
    : overCharLimit
      ? `One or more lines exceed ${MAX_ITEM_CHARS} characters.`
      : ''

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (
      parsedItems.length === 0 ||
      overLineCountLimit ||
      overCharLimit ||
      !domain ||
      !paper ||
      !mod ||
      isSubmitting
    ) {
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const saved = await createPendings({
        domainId: domain._id,
        paperId: paper._id,
        moduleId: mod._id,
        domainSlug: domain.slug,
        paperSlug: paper.slug,
        moduleSlug: mod.slug,
        reviewDate,
        items: parsedItems,
      })

      setRawPendings('')
      setDidSave(true)
      onSubmitted({
        domain,
        paper,
        mod,
        reviewDate,
        batch: saved,
      })
    } catch (error) {
      setSubmitError(error.message || 'Could not save pendings.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl min-w-0 flex-1 flex-col gap-5 pb-10 sm:gap-6 sm:pb-12">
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
          <div className="h-28 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#2e1065] shadow-[6px_6px_0px_#161513]" />
          <div className="h-72 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[6px_6px_0px_#161513]" />
        </div>
      ) : errorMessage ? (
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-6 text-center shadow-[6px_6px_0px_#161513]"
        >
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Could not load module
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
          {/* Add Pendings Banner */}
          <section className="flex min-w-0 flex-col justify-between gap-4 rounded-3xl border-[3px] border-[#161513] bg-[#2e1065] p-4 text-[#fef9c3] shadow-[6px_6px_0px_#161513] sm:flex-row sm:items-center sm:p-7 sm:shadow-[8px_8px_0px_#161513]">
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[#161513] bg-[#190e2e] text-2xl shadow-[3px_3px_0px_#f59e0b] sm:h-16 sm:w-16 sm:text-4xl"
              >
                ⚰️
              </div>
              <div className="min-w-0">
                <p className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#e9d5ff] sm:text-xs">
                  Add Pendings
                </p>
                <h2 className="break-words font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#fef9c3] sm:text-4xl">
                  Bury {mod.name} Pendings
                </h2>
              </div>
            </div>

            {onViewPendings && (
              <button
                type="button"
                onClick={onViewPendings}
                className="self-start shrink-0 cursor-pointer rounded-full border-2 border-[#161513] bg-[#fef08a] px-3.5 py-1.5 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[3px_3px_0px_#161513] transition-transform hover:-translate-y-0.5 sm:self-auto"
              >
                See Pendings →
              </button>
            )}
          </section>

          {/* Add Pendings Form */}
          <form
            onSubmit={handleSubmit}
            className="flex min-w-0 flex-col gap-5 rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] p-4 shadow-[5px_5px_0px_#161513] sm:p-7 sm:shadow-[6px_6px_0px_#161513]"
          >
            {submitError && (
              <div
                role="alert"
                className="rounded-xl border-2 border-[#161513] bg-[#fee2e2] px-4 py-2.5 text-sm font-bold text-[#7f1d1d]"
              >
                {submitError}
              </div>
            )}

            {didSave && !submitError && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#161513] bg-[#dcfce7] px-4 py-2.5 text-sm font-bold text-[#14532d]"
              >
                <span>Buried 1 pending in {mod.name}.</span>
                {onViewPendings && (
                  <button
                    type="button"
                    onClick={onViewPendings}
                    className="cursor-pointer underline underline-offset-4 hover:text-[#161513]"
                  >
                    View in See Pendings →
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-col gap-2 sm:max-w-xs">
              <label
                htmlFor="pending-date"
                className="font-[var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[#161513]"
              >
                Review Date
              </label>
              <input
                id="pending-date"
                type="date"
                value={reviewDate}
                onChange={(event) => setReviewDate(event.target.value)}
                required
                className="rounded-xl border-2 border-[#161513] bg-[#ffffff] px-3.5 py-2 font-[var(--font-mono)] text-sm font-bold text-[#161513] shadow-[3px_3px_0px_#161513] focus:outline-none focus:ring-2 focus:ring-[#161513]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="pendings-input"
                className="font-[var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[#161513]"
              >
                Pendings
              </label>

              <textarea
                id="pendings-input"
                rows={7}
                value={rawPendings}
                onChange={(event) => {
                  setRawPendings(event.target.value)
                  if (didSave) setDidSave(false)
                }}
                placeholder={
                  '- Sum of prime numbers in an array.\n- Promise.all vs promise.race\n- Async-await vs Promise\n- Currying'
                }
                className="w-full rounded-2xl border-2 border-[#161513] bg-[#ffffff] p-3.5 font-[var(--font-mono)] text-xs leading-relaxed text-[#161513] shadow-[3px_3px_0px_#161513] placeholder:text-[#78716c] focus:outline-none focus:ring-2 focus:ring-[#161513] sm:p-4 sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#57534e]">
                  Paste raw review bullets—leading dashes and extra spaces are cleaned automatically.
                </p>
                {validationNotice ? (
                  <p role="alert" className="text-xs font-bold text-[#b91c1c]">
                    {validationNotice}
                  </p>
                ) : null}
              </div>
              <button
                type="submit"
                disabled={
                  parsedItems.length === 0 ||
                  overLineCountLimit ||
                  overCharLimit ||
                  isSubmitting
                }
                className="cursor-pointer rounded-full border-[2.5px] border-[#161513] bg-[#ffb703] px-5 py-2.5 font-[var(--font-mono)] text-xs font-extrabold uppercase tracking-wide text-[#161513] shadow-[4px_4px_0px_#161513] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#facc15] active:translate-y-0.5 active:shadow-[2px_2px_0px_#161513] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:text-sm"
              >
                {isSubmitting ? 'Burying…' : 'Bury Pendings'}
              </button>
            </div>
          </form>
        </>
      )}
    </main>
  )
}
