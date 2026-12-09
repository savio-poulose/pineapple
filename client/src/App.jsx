import { useEffect, useState } from 'react'
import { CemeteryArtwork } from './components/CemeteryArtwork'
import { LearnDomainsPage } from './components/LearnDomainsPage'
import { ModulesPage } from './components/ModulesPage'
import { PapersPage } from './components/PapersPage'
import { PineappleHeader } from './components/PineappleHeader'
import { PortalCard } from './components/PortalCard'
import { TopicLibraryPage } from './components/TopicLibraryPage'
import { WarriorArtwork } from './components/WarriorArtwork'

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned || '/'
}

function parseLearnRoute(pathname) {
  const moduleMatch = pathname.match(/^\/learn\/([^/]+)\/([^/]+)\/([^/]+)$/)
  if (moduleMatch) {
    return {
      domainSlug: decodeURIComponent(moduleMatch[1]),
      paperSlug: decodeURIComponent(moduleMatch[2]),
      moduleSlug: decodeURIComponent(moduleMatch[3]),
    }
  }

  const paperMatch = pathname.match(/^\/learn\/([^/]+)\/([^/]+)$/)
  if (paperMatch) {
    return {
      domainSlug: decodeURIComponent(paperMatch[1]),
      paperSlug: decodeURIComponent(paperMatch[2]),
      moduleSlug: null,
    }
  }

  const domainMatch = pathname.match(/^\/learn\/([^/]+)$/)
  if (domainMatch) {
    return {
      domainSlug: decodeURIComponent(domainMatch[1]),
      paperSlug: null,
      moduleSlug: null,
    }
  }

  return { domainSlug: null, paperSlug: null, moduleSlug: null }
}

function App() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname),
  )
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname))
      setStatusMessage('')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (!statusMessage) return undefined
    const timer = setTimeout(() => setStatusMessage(''), 2600)
    return () => clearTimeout(timer)
  }, [statusMessage])

  const navigate = (to) => {
    const target = normalizePath(to)
    if (target === pathname) return
    window.history.pushState({}, '', target)
    setPathname(target)
    setStatusMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isLearnPage = pathname === '/learn'
  const { domainSlug, paperSlug, moduleSlug } = parseLearnRoute(pathname)
  const isInnerPage = isLearnPage || Boolean(domainSlug)

  return (
    <div
      className="relative flex min-h-screen flex-col px-4 pb-6 sm:px-6 sm:pb-8 lg:px-10"
      style={{
        backgroundImage:
          'radial-gradient(rgba(22, 21, 19, 0.11) 1.25px, transparent 1.25px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* Element 1: Centered Pineapple Heading */}
      <PineappleHeader onHomeClick={isInnerPage ? () => navigate('/') : undefined} />

      {domainSlug && paperSlug && moduleSlug ? (
        <TopicLibraryPage
          domainSlug={domainSlug}
          paperSlug={paperSlug}
          moduleSlug={moduleSlug}
          onBack={() => navigate(`/learn/${domainSlug}/${paperSlug}`)}
        />
      ) : domainSlug && paperSlug ? (
        <ModulesPage
          domainSlug={domainSlug}
          paperSlug={paperSlug}
          onBack={() => navigate(`/learn/${domainSlug}`)}
          onSelectModule={(_paper, mod) =>
            navigate(`/learn/${domainSlug}/${paperSlug}/${mod.slug}`)
          }
        />
      ) : domainSlug ? (
        <PapersPage
          domainSlug={domainSlug}
          onBack={() => navigate('/learn')}
          onSelectPaper={(paper) =>
            navigate(`/learn/${domainSlug}/${paper.slug}`)
          }
        />
      ) : isLearnPage ? (
        <LearnDomainsPage
          onBack={() => navigate('/')}
          onSelectDomain={(domain) => navigate(`/learn/${domain.slug}`)}
        />
      ) : (
        /* Elements 2 & 3: Two giant clickable blocks */
        <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <PortalCard
            title="Pendings"
            caption="Where unanswered questions rest."
            artwork={<CemeteryArtwork />}
            onClick={() =>
              setStatusMessage(
                'Entering the Graveyard of Unanswered Questions… (coming soon)',
              )
            }
            containerClassName="bg-[#121629] hover:shadow-[12px_12px_0px_#6366f1]"
            artworkFrameClassName="bg-[#0b0e1a]"
            titleClassName="text-[#f8fafc]"
            captionClassName="text-[#cbd5e1]"
          />

          <PortalCard
            title="Learn"
            caption="Pick up your sword. Learn something."
            artwork={<WarriorArtwork />}
            onClick={() => navigate('/learn')}
            containerClassName="bg-[#ffb703] hover:shadow-[12px_12px_0px_#ea580c]"
            artworkFrameClassName="bg-[#fff7db]"
            titleClassName="text-[#161513]"
            captionClassName="text-[#292524]"
          />
        </main>
      )}

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border-2 border-[#161513] bg-[#fef9c3] px-5 py-2.5 text-center font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[4px_4px_0px_#161513] sm:text-sm"
        >
          {statusMessage}
        </div>
      )}
    </div>
  )
}

export default App
