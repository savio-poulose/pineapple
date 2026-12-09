import { PortalCard } from './PortalCard'

const PAPER_PALETTES = [
  {
    containerClassName: 'bg-[#fef08a] hover:shadow-[8px_8px_0px_#ca8a04]',
    artworkFrameClassName: 'bg-[#fffbeb]',
    skyTop: '#fffbeb',
    skyBottom: '#fde68a',
    rays: '#fbbf24',
    accent: '#f97316',
  },
  {
    containerClassName: 'bg-[#7dd3fc] hover:shadow-[8px_8px_0px_#0284c7]',
    artworkFrameClassName: 'bg-[#f0f9ff]',
    skyTop: '#f0f9ff',
    skyBottom: '#bae6fd',
    rays: '#38bdf8',
    accent: '#0ea5e9',
  },
  {
    containerClassName: 'bg-[#86efac] hover:shadow-[8px_8px_0px_#16a34a]',
    artworkFrameClassName: 'bg-[#f0fdf4]',
    skyTop: '#f0fdf4',
    skyBottom: '#bbf7d0',
    rays: '#4ade80',
    accent: '#16a34a',
  },
  {
    containerClassName: 'bg-[#c4b5fd] hover:shadow-[8px_8px_0px_#7c3aed]',
    artworkFrameClassName: 'bg-[#f5f3ff]',
    skyTop: '#f5f3ff',
    skyBottom: '#ddd6fe',
    rays: '#a78bfa',
    accent: '#7c3aed',
  },
]

function PaperArtwork({ paper, index, palette }) {
  const gradientId = `paper-sky-${(paper.slug || index).toString().replace(/[^a-z0-9_-]/gi, '-')}`
  const badgeNumber = String(paper.order || index + 1).padStart(2, '0')

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 250"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.skyTop} />
          <stop offset="100%" stopColor={palette.skyBottom} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="520" height="250" fill={`url(#${gradientId})`} />

      {/* Comic sunburst rays */}
      <g className="animate-ray-pulse" opacity="0.45" fill={palette.rays}>
        <polygon points="260,130 165,0 220,0" />
        <polygon points="260,130 285,0 340,0" />
        <polygon points="260,130 415,0 480,0" />
        <polygon points="260,130 520,50 520,105" />
        <polygon points="260,130 520,165 520,215" />
        <polygon points="260,130 0,165 0,215" />
        <polygon points="260,130 0,50 0,105" />
        <polygon points="260,130 45,0 110,0" />
      </g>

      {/* Stylized paper sheet */}
      <g className="animate-hero-bob" transform="translate(178, 30)">
        <rect
          x="14"
          y="10"
          width="136"
          height="168"
          rx="14"
          fill="#ffffff"
          stroke="#161513"
          strokeWidth="4.5"
        />
        <rect
          x="58"
          y="0"
          width="48"
          height="20"
          rx="6"
          fill={palette.accent}
          stroke="#161513"
          strokeWidth="3.5"
        />
        <path
          d="M36 52 H112 M36 78 H128 M36 104 H102 M36 130 H118"
          stroke="#cbd5e1"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle
          cx="132"
          cy="144"
          r="30"
          fill={palette.accent}
          stroke="#161513"
          strokeWidth="4"
        />
        <text
          x="132"
          y="152"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="22"
          fontWeight="800"
          fontFamily="monospace"
        >
          #{badgeNumber}
        </text>
      </g>
    </svg>
  )
}

/**
 * Clickable paper card matching the compact landscape Pineapple card shape.
 */
export function PaperCard({ paper, index, onClick, modulesKey = 'modules' }) {
  const palette = PAPER_PALETTES[index % PAPER_PALETTES.length]
  const moduleList = Array.isArray(paper[modulesKey]) ? paper[modulesKey] : []
  const moduleCount = moduleList.length
  const caption =
    paper.description ||
    `${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'}`

  return (
    <PortalCard
      variant="poster"
      title={paper.name}
      caption={caption}
      artwork={<PaperArtwork paper={paper} index={index} palette={palette} />}
      onClick={() => onClick(paper)}
      containerClassName={palette.containerClassName}
      artworkFrameClassName={palette.artworkFrameClassName}
      titleClassName="text-[#161513]"
      captionClassName="text-[#1c1917]"
    />
  )
}
