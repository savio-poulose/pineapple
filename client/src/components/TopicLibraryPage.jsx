import { useEffect, useState } from 'react'
import { fetchModuleTopics } from '../api/topics'
import { isValidYouTubeId, safeHttpUrl } from '../utils/urls'

/**
 * Renders inline markdown segments (`code` and **bold**) in warm Pineapple style.
 */
function renderInlineText(text) {
  if (typeof text !== 'string' || !text) return null
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)

  return tokens.map((token, index) => {
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code
          key={index}
          className="mx-0.5 break-words rounded-md border border-[#161513]/30 bg-[#fef08a] px-1.5 py-0.5 font-[var(--font-mono)] text-[0.86em] font-bold text-[#9a3412]"
        >
          {token.slice(1, -1)}
        </code>
      )
    }

    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return (
        <strong key={index} className="font-bold text-[#161513]">
          {token.slice(2, -2)}
        </strong>
      )
    }

    return <span key={index}>{token}</span>
  })
}

/**
 * Renders a topic answer containing paragraphs, lists, callouts, and fenced code blocks.
 */
function TopicAnswer({ answer }) {
  if (typeof answer !== 'string' || !answer.trim()) return null
  const blocks = answer.split(/(```[\s\S]*?```)/g).filter(Boolean)

  return (
    <div className="min-w-0 space-y-3 text-sm leading-relaxed text-[#292524] sm:text-[15px]">
      {blocks.map((block, blockIndex) => {
        if (block.startsWith('```') && block.endsWith('```')) {
          const lines = block.slice(3, -3).split('\n')
          const firstLine = lines[0]?.trim() || ''
          const hasLang = /^[a-z]+$/i.test(firstLine)
          const code = (hasLang ? lines.slice(1) : lines).join('\n').trim()

          return (
            <pre
              key={blockIndex}
              className="max-w-full overflow-x-auto rounded-xl border-2 border-[#161513] bg-[#f5efe2] p-3 font-[var(--font-mono)] text-xs leading-relaxed text-[#161513] shadow-[3px_3px_0px_#161513] sm:p-3.5 sm:text-[13px]"
            >
              <code>{code}</code>
            </pre>
          )
        }

        const lines = block
          .split('\n')
          .map((line) => line.trimEnd())
          .filter((line) => line.trim().length > 0)

        return (
          <div key={blockIndex} className="min-w-0 space-y-2">
            {lines.map((line, lineIndex) => {
              const trimmed = line.trim()

              if (trimmed.startsWith('- ')) {
                return (
                  <div key={lineIndex} className="flex min-w-0 items-start gap-2 pl-1 sm:gap-2.5 sm:pl-2">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full border border-[#161513] bg-[#ffb703]" />
                    <p className="min-w-0 flex-1 break-words">{renderInlineText(trimmed.slice(2))}</p>
                  </div>
                )
              }

              if (/^\d+\.\s/.test(trimmed)) {
                const match = trimmed.match(/^(\d+\.)\s(.*)$/)
                return (
                  <div key={lineIndex} className="flex min-w-0 items-start gap-2 pl-1 sm:pl-2">
                    <span className="mt-0.5 shrink-0 font-[var(--font-mono)] text-xs font-bold text-[#161513]">
                      {match[1]}
                    </span>
                    <p className="min-w-0 flex-1 break-words">{renderInlineText(match[2])}</p>
                  </div>
                )
              }

              if (trimmed.startsWith('💡')) {
                return (
                  <aside
                    key={lineIndex}
                    className="break-words rounded-xl border-2 border-[#161513] bg-[#fef9c3] px-3.5 py-2.5 text-sm font-medium text-[#161513] shadow-[3px_3px_0px_#161513] sm:px-4 sm:py-3"
                  >
                    {renderInlineText(trimmed)}
                  </aside>
                )
              }

              return (
                <p key={lineIndex} className="break-words">
                  {renderInlineText(trimmed)}
                </p>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

/**
 * Module library page (/learn/:slug/:paperSlug/:moduleSlug) styled in the Pineapple theme.
 */
export function TopicLibraryPage({
  domainSlug,
  paperSlug,
  moduleSlug,
  focusTopicId = '',
  onBack,
}) {
  const [library, setLibrary] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadCount, setReloadCount] = useState(0)
  const [openIds, setOpenIds] = useState(() => new Set())
  const [activeVideoId, setActiveVideoId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await fetchModuleTopics(domainSlug, paperSlug, moduleSlug, {
          signal: controller.signal,
        })
        if (!controller.signal.aborted) {
          setLibrary(data)
          setErrorMessage('')
          const initialOpen = new Set()
          if (focusTopicId && Array.isArray(data?.topics)) {
            const matchedIndex = data.topics.findIndex(
              (topic, index) =>
                String(topic._id || index) === String(focusTopicId),
            )
            if (matchedIndex !== -1) {
              const matchedTopic = data.topics[matchedIndex]
              initialOpen.add(String(matchedTopic._id || matchedIndex))
            }
          }
          setOpenIds(initialOpen)
          setActiveVideoId(null)
          setIsLoading(false)
        }
      } catch (error) {
        if (error.name === 'AbortError' || controller.signal.aborted) return
        setErrorMessage(error.message || 'Unable to load module topics.')
        setIsLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [domainSlug, paperSlug, moduleSlug, focusTopicId, reloadCount])

  useEffect(() => {
    if (isLoading || !focusTopicId) return undefined
    const targetElement = document.getElementById(`topic-row-${focusTopicId}`)
    if (!targetElement) return undefined

    const timer = setTimeout(() => {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)

    return () => clearTimeout(timer)
  }, [isLoading, focusTopicId, library])

  const handleRetry = () => {
    setIsLoading(true)
    setErrorMessage('')
    setReloadCount((count) => count + 1)
  }

  const topics = Array.isArray(library?.topics) ? library.topics : []
  const resources = Array.isArray(library?.resources) ? library.resources : []
  const videos = Array.isArray(library?.videos) ? library.videos : []

  const toggleTopic = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const allExpanded = topics.length > 0 && openIds.size === topics.length

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set())
    } else {
      setOpenIds(new Set(topics.map((item, idx) => item._id || String(idx))))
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
          {domainSlug} · {paperSlug} · {moduleSlug}
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="h-28 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#fef3c7] shadow-[6px_6px_0px_#161513]" />
          <div className="h-44 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[6px_6px_0px_#161513]" />
          <div className="h-64 w-full animate-pulse rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[6px_6px_0px_#161513]" />
        </div>
      ) : errorMessage ? (
        <section
          role="alert"
          className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border-[3px] border-[#161513] bg-[#fee2e2] p-6 text-center shadow-[6px_6px_0px_#161513]"
        >
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#161513]">
            Could not load module topics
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
      ) : (
        <>
          {/* Module Heading Banner */}
          <section className="flex min-w-0 items-center gap-3.5 rounded-3xl border-[3px] border-[#161513] bg-[#ffb703] p-4 shadow-[6px_6px_0px_#161513] sm:gap-5 sm:p-7 sm:shadow-[8px_8px_0px_#161513]">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[#161513] bg-[#fff7db] text-2xl shadow-[3px_3px_0px_#161513] sm:h-16 sm:w-16 sm:text-4xl"
            >
              {library.icon || '⌨️'}
            </div>
            <div className="min-w-0">
              <p className="font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#292524] sm:text-xs">
                Module Library
              </p>
              <h2 className="break-words font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#161513] sm:text-4xl md:text-5xl">
                {library.title}
              </h2>
            </div>
          </section>

          {/* Resources Card */}
          {resources.length > 0 && (
            <section
              aria-labelledby="resources-heading"
              className="min-w-0 rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] p-4 shadow-[5px_5px_0px_#161513] sm:p-7 sm:shadow-[6px_6px_0px_#161513]"
            >
              <h3
                id="resources-heading"
                className="font-[var(--font-display)] text-xl font-extrabold text-[#161513] sm:text-2xl"
              >
                Resources
              </h3>
              <p className="mt-1 text-xs italic text-[#57534e] sm:text-sm">
                Looking to brush up? Start here.
              </p>

              <ul className="mt-4 space-y-2.5 pl-4 sm:pl-5">
                {resources.map((res, index) => {
                  const safeUrl = safeHttpUrl(res.url)
                  return (
                    <li
                      key={res._id || index}
                      className="list-disc text-sm font-medium text-[#161513] marker:text-[#161513] sm:text-[15px]"
                    >
                      {safeUrl ? (
                        <a
                          href={safeUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="break-words rounded px-0.5 font-bold underline decoration-[#161513]/50 decoration-2 underline-offset-4 transition-colors hover:bg-[#fef08a] hover:decoration-[#161513]"
                        >
                          {res.title}
                        </a>
                      ) : (
                        <span className="font-bold">{res.title}</span>
                      )}
                      {res.description ? (
                        <span className="mt-0.5 block text-xs text-[#57534e] sm:mt-0 sm:ml-2 sm:inline">
                          — {res.description}
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {/* Related YouTube Videos */}
          {videos.length > 0 && (
            <section aria-labelledby="videos-heading" className="min-w-0 space-y-3">
              <h3
                id="videos-heading"
                className="font-[var(--font-display)] text-xl font-extrabold text-[#161513] sm:text-2xl"
              >
                YouTube Videos
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {videos.map((video, index) => {
                  const validId = isValidYouTubeId(video.videoId)
                    ? video.videoId.trim()
                    : ''
                  const safeVideoUrl = safeHttpUrl(video.url)
                  const isPlaying = Boolean(validId && activeVideoId === validId)
                  return (
                    <div
                      key={video._id || index}
                      className="min-w-0 overflow-hidden rounded-2xl border-[3px] border-[#161513] bg-[#fffbeb] shadow-[5px_5px_0px_#161513] sm:shadow-[6px_6px_0px_#161513]"
                    >
                      {isPlaying ? (
                        <div className="aspect-video w-full border-b-2 border-[#161513] bg-[#f5efe2]">
                          <iframe
                            src={`https://www.youtube.com/embed/${validId}?autoplay=1`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="h-full w-full border-0"
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (validId) {
                              setActiveVideoId(validId)
                            } else if (safeVideoUrl) {
                              window.open(
                                safeVideoUrl,
                                '_blank',
                                'noopener,noreferrer',
                              )
                            }
                          }}
                          className="group relative block aspect-video w-full cursor-pointer overflow-hidden border-b-2 border-[#161513] bg-[#fef3c7]"
                        >
                          {validId ? (
                            <img
                              src={`https://img.youtube.com/vi/${validId}/mqdefault.jpg`}
                              alt={video.title}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : null}
                          <span className="absolute inset-0 flex items-center justify-center bg-[#161513]/15">
                            <span className="flex h-12 w-16 items-center justify-center rounded-2xl border-2 border-[#161513] bg-[#ffb703] text-base font-extrabold text-[#161513] shadow-[3px_3px_0px_#161513] transition-transform group-hover:scale-110">
                              ▶
                            </span>
                          </span>
                        </button>
                      )}
                      <div className="flex items-center justify-between gap-2 px-4 py-3">
                        <span className="truncate text-sm font-bold text-[#161513]">
                          {video.title}
                        </span>
                        {safeVideoUrl ? (
                          <a
                            href={safeVideoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="shrink-0 font-[var(--font-mono)] text-xs font-bold text-[#161513] underline underline-offset-2 hover:text-[#ea580c]"
                          >
                            YouTube ↗
                          </a>
                        ) : null}
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Commonly Asked Questions Card */}
          <section
            aria-labelledby="faq-heading"
            className="min-w-0 rounded-3xl border-[3px] border-[#161513] bg-[#fffbeb] p-4 shadow-[5px_5px_0px_#161513] sm:p-7 sm:shadow-[6px_6px_0px_#161513]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <h3
                  id="faq-heading"
                  className="font-[var(--font-display)] text-xl font-extrabold text-[#161513] sm:text-2xl"
                >
                  Commonly Asked Questions
                </h3>
                <p className="mt-1 text-xs italic text-[#57534e] sm:text-sm">
                  Derived from frequent pending topics. You should also do your own
                  research.
                </p>
              </div>

              {topics.length > 0 && (
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="self-start shrink-0 cursor-pointer rounded-full border-2 border-[#161513] bg-[#fef08a] px-3.5 py-1 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[2px_2px_0px_#161513] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:self-auto"
                >
                  {allExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              )}
            </div>

            <div className="mt-4 divide-y-2 divide-[#161513]/10 sm:mt-5">
              {topics.map((topic, index) => {
                const itemId = String(topic._id || index)
                const isOpen = openIds.has(itemId)
                const isFocused =
                  Boolean(focusTopicId) && String(focusTopicId) === itemId

                return (
                  <div
                    key={itemId}
                    id={`topic-row-${itemId}`}
                    className={`min-w-0 py-1 ${
                      isFocused
                        ? 'my-1 rounded-2xl border-2 border-[#161513] bg-[#fef9c3] px-2 shadow-[3px_3px_0px_#161513]'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleTopic(itemId)}
                      className="flex w-full cursor-pointer items-start gap-2 rounded-xl px-1.5 py-2 text-left transition-colors hover:bg-[#fef9c3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] sm:gap-2.5 sm:px-2.5 sm:py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-block shrink-0 text-xs text-[#161513] transition-transform duration-150 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      >
                        ▶
                      </span>
                      <span className="min-w-0 flex-1 break-words text-sm font-bold leading-snug text-[#161513] sm:text-base">
                        {renderInlineText(topic.question)}
                      </span>
                      {isFocused ? (
                        <span className="shrink-0 rounded-full border-2 border-[#161513] bg-[#ffb703] px-2 py-0.5 font-[var(--font-mono)] text-[10px] font-extrabold uppercase tracking-wider text-[#161513]">
                          From Pending
                        </span>
                      ) : null}
                    </button>

                    {isOpen && (
                      <div className="ml-2 min-w-0 border-l-[3px] border-[#ffb703] pb-4 pl-3 pr-1 pt-1.5 sm:ml-4 sm:pl-4 sm:pr-2">
                        <TopicAnswer answer={topic.answer} />
                        {safeHttpUrl(topic.videoUrl) ? (
                          <div className="mt-3">
                            <a
                              href={safeHttpUrl(topic.videoUrl)}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border-2 border-[#161513] bg-[#fef08a] px-3.5 py-1 font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[2px_2px_0px_#161513] transition-transform hover:-translate-y-0.5"
                            >
                              ▶ Watch related YouTube video ↗
                            </a>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        </>
      )}
    </main>
  )
}
