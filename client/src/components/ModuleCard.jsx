import { PortalCard } from './PortalCard'

const MODULE_PALETTES = [
  {
    containerClassName: 'bg-[#facc15] hover:shadow-[8px_8px_0px_#ca8a04]',
    artworkFrameClassName: 'bg-[#fefce8]',
    skyTop: '#fefce8',
    skyBottom: '#fef08a',
    rays: '#facc15',
    ground: '#854d0e',
    badgeFill: '#18181b',
    badgeText: '#facc15',
  },
  {
    containerClassName: 'bg-[#fb923c] hover:shadow-[8px_8px_0px_#c2410c]',
    artworkFrameClassName: 'bg-[#fff7ed]',
    skyTop: '#fff7ed',
    skyBottom: '#fed7aa',
    rays: '#fb923c',
    ground: '#9a3412',
    badgeFill: '#18181b',
    badgeText: '#fb923c',
  },
  {
    containerClassName: 'bg-[#38bdf8] hover:shadow-[8px_8px_0px_#0284c7]',
    artworkFrameClassName: 'bg-[#f0f9ff]',
    skyTop: '#f0f9ff',
    skyBottom: '#bae6fd',
    rays: '#38bdf8',
    ground: '#075985',
    badgeFill: '#18181b',
    badgeText: '#38bdf8',
  },
  {
    containerClassName: 'bg-[#a78bfa] hover:shadow-[8px_8px_0px_#7c3aed]',
    artworkFrameClassName: 'bg-[#f5f3ff]',
    skyTop: '#f5f3ff',
    skyBottom: '#ddd6fe',
    rays: '#a78bfa',
    ground: '#4c1d95',
    badgeFill: '#18181b',
    badgeText: '#c4b5fd',
  },
]

function ModuleArtwork({ mod, index, palette }) {
  const gradientId = `module-sky-${(mod.slug || index).toString().replace(/[^a-z0-9_-]/gi, '-')}`
  const shortCode = (mod.name || 'MOD').trim().slice(0, 10).toUpperCase()
  const codeFontSize =
    shortCode.length > 8 ? 22 : shortCode.length > 6 ? 26 : 34
  const orderLabel = `M${mod.order || index + 1}`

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

      {/* Pedestal ground */}
      <path
        d="M0 198 Q140 180 260 188 T520 194 L520 250 L0 250 Z"
        fill={palette.ground}
        stroke="#161513"
        strokeWidth="4"
      />

      {/* Module shield emblem */}
      <g className="animate-hero-bob" transform="translate(150, 34)">
        <rect
          x="0"
          y="0"
          width="220"
          height="142"
          rx="20"
          fill={palette.badgeFill}
          stroke="#161513"
          strokeWidth="4.5"
        />
        <rect
          x="12"
          y="12"
          width="196"
          height="84"
          rx="12"
          fill="#ffffff"
          stroke="#161513"
          strokeWidth="3"
        />
        <text
          x="110"
          y="67"
          textAnchor="middle"
          fill="#161513"
          fontSize={codeFontSize}
          fontWeight="800"
          fontFamily="monospace"
        >
          {shortCode}
        </text>
        <text
          x="110"
          y="125"
          textAnchor="middle"
          fill={palette.badgeText}
          fontSize="16"
          fontWeight="800"
          fontFamily="monospace"
        >
          {orderLabel}
        </text>
      </g>

      {/* Foreground mini sword */}
      <g transform="translate(260, 194) rotate(-14)">
        <rect
          x="-4"
          y="-32"
          width="8"
          height="20"
          rx="2"
          fill="#78350f"
          stroke="#161513"
          strokeWidth="2.8"
        />
        <circle
          cx="0"
          cy="-35"
          r="5.5"
          fill="#f59e0b"
          stroke="#161513"
          strokeWidth="2.8"
        />
        <path
          d="M-16 -14 Q0 -8 16 -14 L14 -8 Q0 -3 -14 -8 Z"
          fill="#f59e0b"
          stroke="#161513"
          strokeWidth="2.8"
        />
        <path
          d="M-6 -8 L-5 32 L0 44 L5 32 L6 -8 Z"
          fill="#f8fafc"
          stroke="#161513"
          strokeWidth="2.8"
        />
      </g>
    </svg>
  )
}

/**
 * Clickable module card rendered from a paper's modules array in MongoDB.
 */
export function ModuleCard({ mod, index, onClick }) {
  const palette = MODULE_PALETTES[index % MODULE_PALETTES.length]
  const caption = mod.description || `Module ${mod.order || index + 1}`

  return (
    <PortalCard
      variant="poster"
      title={mod.name}
      caption={caption}
      artwork={<ModuleArtwork mod={mod} index={index} palette={palette} />}
      onClick={() => onClick(mod)}
      containerClassName={palette.containerClassName}
      artworkFrameClassName={palette.artworkFrameClassName}
      titleClassName="text-[#161513]"
      captionClassName="text-[#1c1917]"
    />
  )
}
