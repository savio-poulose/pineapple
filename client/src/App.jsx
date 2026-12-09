import { useEffect, useState } from 'react'
import { AddPendingPage } from './components/AddPendingPage'
import { CemeteryArtwork } from './components/CemeteryArtwork'
import { LearnDomainsPage } from './components/LearnDomainsPage'
import { ModulePendingsPage } from './components/ModulePendingsPage'
import { ModulesPage } from './components/ModulesPage'
import { PapersPage } from './components/PapersPage'
import { PendingsPage } from './components/PendingsPage'
import { PineappleHeader } from './components/PineappleHeader'
import { PortalCard } from './components/PortalCard'
import { TopicLibraryPage } from './components/TopicLibraryPage'
import { WarriorArtwork } from './components/WarriorArtwork'

function normalizePath(pathname) {
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned || '/'
}

function safeDecodeSegment(segment) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return segment
  }
}

function parseSectionRoute(pathname, base) {
  const escaped = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  const moduleMatch = pathname.match(
    new RegExp(`^/${escaped}/([^/]+)/([^/]+)/([^/]+)$`),
  )
  if (moduleMatch) {
    return {
      inSection: true,
      domainSlug: safeDecodeSegment(moduleMatch[1]),
      paperSlug: safeDecodeSegment(moduleMatch[2]),
      moduleSlug: safeDecodeSegment(moduleMatch[3]),
    }
  }

  const paperMatch = pathname.match(new RegExp(`^/${escaped}/([^/]+)/([^/]+)$`))
  if (paperMatch) {
    return {
      inSection: true,
      domainSlug: safeDecodeSegment(paperMatch[1]),
      paperSlug: safeDecodeSegment(paperMatch[2]),
      moduleSlug: null,
    }
  }

  const domainMatch = pathname.match(new RegExp(`^/${escaped}/([^/]+)$`))
  if (domainMatch) {
    return {
      inSection: true,
      domainSlug: safeDecodeSegment(domainMatch[1]),
      paperSlug: null,
      moduleSlug: null,
    }
  }

  if (pathname === `/${base}`) {
    return {
      inSection: true,
      domainSlug: null,
      paperSlug: null,
      moduleSlug: null,
    }
  }

  return {
    inSection: false,
    domainSlug: null,
    paperSlug: null,
    moduleSlug: null,
  }
}

function App() {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }))
  const [statusMessage, setStatusMessage] = useState('')
  const { pathname, search } = locationState

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      })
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
    const url = new URL(to, window.location.origin)
    const targetPathname = normalizePath(url.pathname)
    const targetSearch = url.search
    if (targetPathname === pathname && targetSearch === search) return
    window.history.pushState({}, '', `${targetPathname}${targetSearch}`)
    setLocationState({ pathname: targetPathname, search: targetSearch })
    setStatusMessage('')
    if (!targetSearch) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const focusedTopicId = new URLSearchParams(search).get('topic') || ''

  const isPendingsHub = pathname === '/pendings'
  const seePendingsRoute = parseSectionRoute(pathname, 'pendings/see')
  const addPendingsRoute = parseSectionRoute(pathname, 'pendings/add')
  const learnRoute = parseSectionRoute(pathname, 'learn')

  const activePendingsFlow = seePendingsRoute.inSection
    ? {
        base: '/pendings/see',
        route: seePendingsRoute,
        labelPrefix: 'Pendings',
        domainHeaderLabel: 'Pendings · Choose a domain',
      }
    : addPendingsRoute.inSection
      ? {
          base: '/pendings/add',
          route: addPendingsRoute,
          labelPrefix: 'Add Pendings',
          domainHeaderLabel: 'Add Pendings · Choose a domain',
        }
      : null

  const isInnerPage =
    isPendingsHub || Boolean(activePendingsFlow) || learnRoute.inSection

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-clip px-3.5 pb-6 sm:px-6 sm:pb-8 lg:px-10"
      style={{
        backgroundImage:
          'radial-gradient(rgba(22, 21, 19, 0.11) 1.25px, transparent 1.25px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* Element 1: Centered Pineapple Heading */}
      <PineappleHeader onHomeClick={isInnerPage ? () => navigate('/') : undefined} />

      {activePendingsFlow ? (
        activePendingsFlow.route.domainSlug &&
        activePendingsFlow.route.paperSlug &&
        activePendingsFlow.route.moduleSlug ? (
          activePendingsFlow.base === '/pendings/add' ? (
            <AddPendingPage
              key={`add-${activePendingsFlow.route.domainSlug}-${activePendingsFlow.route.paperSlug}-${activePendingsFlow.route.moduleSlug}`}
              domainSlug={activePendingsFlow.route.domainSlug}
              paperSlug={activePendingsFlow.route.paperSlug}
              moduleSlug={activePendingsFlow.route.moduleSlug}
              onBack={() =>
                navigate(
                  `${activePendingsFlow.base}/${activePendingsFlow.route.domainSlug}/${activePendingsFlow.route.paperSlug}`,
                )
              }
              onViewPendings={() =>
                navigate(
                  `/pendings/see/${activePendingsFlow.route.domainSlug}/${activePendingsFlow.route.paperSlug}/${activePendingsFlow.route.moduleSlug}`,
                )
              }
              onSubmitted={({ mod, reviewDate }) =>
                setStatusMessage(
                  `Buried 1 pending in ${mod.name} (${reviewDate})!`,
                )
              }
            />
          ) : (
            <ModulePendingsPage
              key={`see-${activePendingsFlow.route.domainSlug}-${activePendingsFlow.route.paperSlug}-${activePendingsFlow.route.moduleSlug}`}
              domainSlug={activePendingsFlow.route.domainSlug}
              paperSlug={activePendingsFlow.route.paperSlug}
              moduleSlug={activePendingsFlow.route.moduleSlug}
              onBack={() =>
                navigate(
                  `${activePendingsFlow.base}/${activePendingsFlow.route.domainSlug}/${activePendingsFlow.route.paperSlug}`,
                )
              }
              onAddPending={() =>
                navigate(
                  `/pendings/add/${activePendingsFlow.route.domainSlug}/${activePendingsFlow.route.paperSlug}/${activePendingsFlow.route.moduleSlug}`,
                )
              }
              onOpenLearnTopic={(match) =>
                navigate(
                  `/learn/${match.domainSlug}/${match.paperSlug}/${match.moduleSlug}?topic=${encodeURIComponent(match.topicId)}`,
                )
              }
            />
          )
        ) : activePendingsFlow.route.domainSlug &&
          activePendingsFlow.route.paperSlug ? (
          <ModulesPage
            key={`pendings-mods-${activePendingsFlow.route.domainSlug}-${activePendingsFlow.route.paperSlug}`}
            domainSlug={activePendingsFlow.route.domainSlug}
            paperSlug={activePendingsFlow.route.paperSlug}
            sectionLabel={`${activePendingsFlow.labelPrefix} · Modules`}
            modulesKey="pendingModules"
            onBack={() =>
              navigate(
                `${activePendingsFlow.base}/${activePendingsFlow.route.domainSlug}`,
              )
            }
            onSelectModule={(_paper, mod) =>
              navigate(
                `${activePendingsFlow.base}/${activePendingsFlow.route.domainSlug}/${activePendingsFlow.route.paperSlug}/${mod.slug}`,
              )
            }
          />
        ) : activePendingsFlow.route.domainSlug ? (
          <PapersPage
            key={`pendings-papers-${activePendingsFlow.route.domainSlug}`}
            domainSlug={activePendingsFlow.route.domainSlug}
            sectionLabel={`${activePendingsFlow.labelPrefix} · Papers`}
            modulesKey="pendingModules"
            onBack={() => navigate(activePendingsFlow.base)}
            onSelectPaper={(paper) =>
              navigate(
                `${activePendingsFlow.base}/${activePendingsFlow.route.domainSlug}/${paper.slug}`,
              )
            }
          />
        ) : (
          <LearnDomainsPage
            headerLabel={activePendingsFlow.domainHeaderLabel}
            onBack={() => navigate('/pendings')}
            onSelectDomain={(domain) =>
              navigate(`${activePendingsFlow.base}/${domain.slug}`)
            }
          />
        )
      ) : isPendingsHub ? (
        <PendingsPage
          onBack={() => navigate('/')}
          onExplorePendings={() => navigate('/pendings/see')}
          onAddPending={() => navigate('/pendings/add')}
        />
      ) : learnRoute.domainSlug &&
        learnRoute.paperSlug &&
        learnRoute.moduleSlug ? (
        <TopicLibraryPage
          key={`topic-${learnRoute.domainSlug}-${learnRoute.paperSlug}-${learnRoute.moduleSlug}`}
          domainSlug={learnRoute.domainSlug}
          paperSlug={learnRoute.paperSlug}
          moduleSlug={learnRoute.moduleSlug}
          focusTopicId={focusedTopicId}
          onBack={() =>
            navigate(`/learn/${learnRoute.domainSlug}/${learnRoute.paperSlug}`)
          }
        />
      ) : learnRoute.domainSlug && learnRoute.paperSlug ? (
        <ModulesPage
          key={`learn-mods-${learnRoute.domainSlug}-${learnRoute.paperSlug}`}
          domainSlug={learnRoute.domainSlug}
          paperSlug={learnRoute.paperSlug}
          onBack={() => navigate(`/learn/${learnRoute.domainSlug}`)}
          onSelectModule={(_paper, mod) =>
            navigate(
              `/learn/${learnRoute.domainSlug}/${learnRoute.paperSlug}/${mod.slug}`,
            )
          }
        />
      ) : learnRoute.domainSlug ? (
        <PapersPage
          key={`learn-papers-${learnRoute.domainSlug}`}
          domainSlug={learnRoute.domainSlug}
          onBack={() => navigate('/learn')}
          onSelectPaper={(paper) =>
            navigate(`/learn/${learnRoute.domainSlug}/${paper.slug}`)
          }
        />
      ) : learnRoute.inSection ? (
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
            onClick={() => navigate('/pendings')}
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
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border-2 border-[#161513] bg-[#fef9c3] px-4 py-2.5 text-center font-[var(--font-mono)] text-xs font-bold text-[#161513] shadow-[4px_4px_0px_#161513] sm:bottom-5 sm:w-auto sm:max-w-xl sm:rounded-full sm:px-5 sm:text-sm"
        >
          {statusMessage}
        </div>
      )}
    </div>
  )
}

export default App
