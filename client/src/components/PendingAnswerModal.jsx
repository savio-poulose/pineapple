import { useEffect } from 'react'
import { safeHttpUrl } from '../utils/urls'

/**
 * Large neo-brutalist popup displaying external explanations and references
 * when a clicked pending line is not present in the Learn curriculum.
 */
export function PendingAnswerModal({
  isOpen,
  query,
  loading,
  error,
  data,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const cleanTitle = data?.query || query
  const sources = data?.sources || []
  const searchLinks = data?.searchLinks || []

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pending-answer-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/70 p-3 backdrop-blur-[2px] sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.5rem] border-[3px] border-[#161513] bg-[#fffbeb] shadow-[8px_8px_0px_#161513] sm:rounded-[1.75rem]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b-[3px] border-[#161513] bg-[#ffb703] px-4 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#161513] bg-[#fffbeb] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#161513] shadow-[2px_2px_0px_#161513]">
              <span>Not in Learn Library</span>
              <span>•</span>
              <span>Web Lookup</span>
            </div>
            <h2
              id="pending-answer-modal-title"
              className="mt-2 break-words text-lg font-black leading-snug text-[#161513] sm:text-2xl"
            >
              {cleanTitle}
            </h2>
            {query && cleanTitle && query.trim() !== cleanTitle.trim() ? (
              <p className="mt-1 break-words text-xs font-semibold text-[#161513]/75">
                Original pending line: {query}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="shrink-0 cursor-pointer rounded-xl border-2 border-[#161513] bg-[#fffbeb] px-3 py-1.5 text-sm font-black text-[#161513] shadow-[2px_2px_0px_#161513] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#fef08a] active:translate-x-0 active:translate-y-0"
          >
            Close ✕
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {loading ? (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-[#161513] bg-[#fef08a] p-4 shadow-[3px_3px_0px_#161513]">
                <p className="text-sm font-bold text-[#161513]">
                  Digging up references from MDN, Wikipedia, and Stack Overflow...
                </p>
              </div>
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 animate-pulse rounded-2xl border-2 border-[#161513]/25 bg-[#f6f1e7]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-5 text-center shadow-[4px_4px_0px_#161513]">
              <p className="text-base font-black text-[#7f1d1d]">
                Could not fetch web references
              </p>
              <p className="mt-1 text-sm font-semibold text-[#7f1d1d]/85">
                {error}
              </p>
            </div>
          ) : (
            <>
              {/* Quick Summary */}
              {data?.summary ? (
                <section className="rounded-2xl border-[3px] border-[#161513] bg-[#fef08a] p-4 shadow-[4px_4px_0px_#161513] sm:p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#161513]/75">
                    Quick Answer / Overview
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm font-semibold leading-relaxed text-[#161513] sm:text-base">
                    {data.summary}
                  </p>
                </section>
              ) : null}

              {/* Reference Results */}
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#161513]">
                    Fetched Explanations & Docs
                  </h3>
                  <span className="rounded-full border-2 border-[#161513] bg-[#f6f1e7] px-2.5 py-0.5 text-xs font-extrabold text-[#161513]">
                    {sources.length} {sources.length === 1 ? 'source' : 'sources'}
                  </span>
                </div>

                {sources.length > 0 ? (
                  <div className="space-y-3">
                    {sources.map((src, index) => {
                      const safeUrl = safeHttpUrl(src.url)
                      return (
                        <article
                          key={`${src.provider}-${src.url}-${index}`}
                          className="rounded-2xl border-2 border-[#161513] bg-white p-4 shadow-[3px_3px_0px_#161513] transition-transform hover:-translate-y-0.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center rounded-lg border-2 border-[#161513] bg-[#d9f99d] px-2.5 py-0.5 text-xs font-black text-[#161513]">
                              {src.provider}
                            </span>
                            {safeUrl ? (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="text-xs font-extrabold text-[#1d4ed8] underline decoration-2 underline-offset-2 hover:text-[#1e3a8a]"
                              >
                                Open full article ↗
                              </a>
                            ) : null}
                          </div>

                          <h4 className="mt-2.5 text-base font-black text-[#161513] sm:text-lg">
                            {src.title}
                          </h4>

                          {src.snippet ? (
                            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#3f3a34]">
                              {src.snippet}
                            </p>
                          ) : null}
                        </article>
                      )
                    })}
                  </div>
                ) : (
                  <div className="rounded-2xl border-2 border-dashed border-[#161513]/40 bg-[#f6f1e7] p-5 text-center">
                    <p className="text-sm font-bold text-[#161513]">
                      No direct snippets matched from MDN, Wikipedia, or Stack Overflow.
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#5c554c]">
                      Use the direct search links below to look up this topic.
                    </p>
                  </div>
                )}
              </section>

              {/* Quick Search Links */}
              {searchLinks.length > 0 ? (
                <section className="rounded-2xl border-2 border-[#161513] bg-[#f6f1e7] p-4 shadow-[3px_3px_0px_#161513]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#161513]/75">
                    Search Further On
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {searchLinks.map((item) => {
                      const safeUrl = safeHttpUrl(item.url)
                      if (!safeUrl) return null
                      return (
                        <a
                          key={safeUrl}
                          href={safeUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#161513] bg-[#fffbeb] px-3 py-1.5 text-xs font-extrabold text-[#161513] shadow-[2px_2px_0px_#161513] transition-all hover:-translate-y-0.5 hover:bg-[#fef08a]"
                        >
                          <span>{item.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )
                    })}
                  </div>
                </section>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
