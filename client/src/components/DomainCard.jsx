import { PortalCard } from './PortalCard'

const CARD_PALETTES = {
  green: {
    containerClassName: 'bg-[#34d399] hover:shadow-[8px_8px_0px_#059669]',
    artworkFrameClassName: 'bg-[#ecfdf5]',
    skyTop: '#ecfdf5',
    skyBottom: '#a7f3d0',
    rays: '#34d399',
    ground: '#065f46',
  },
  blue: {
    containerClassName: 'bg-[#38bdf8] hover:shadow-[8px_8px_0px_#0284c7]',
    artworkFrameClassName: 'bg-[#f0f9ff]',
    skyTop: '#f0f9ff',
    skyBottom: '#bae6fd',
    rays: '#38bdf8',
    ground: '#075985',
  },
  amber: {
    containerClassName: 'bg-[#fbbf24] hover:shadow-[8px_8px_0px_#d97706]',
    artworkFrameClassName: 'bg-[#fffbeb]',
    skyTop: '#fffbeb',
    skyBottom: '#fde68a',
    rays: '#fbbf24',
    ground: '#92400e',
  },
  violet: {
    containerClassName: 'bg-[#a78bfa] hover:shadow-[8px_8px_0px_#7c3aed]',
    artworkFrameClassName: 'bg-[#f5f3ff]',
    skyTop: '#f5f3ff',
    skyBottom: '#ddd6fe',
    rays: '#a78bfa',
    ground: '#4c1d95',
  },
  coral: {
    containerClassName: 'bg-[#fb7185] hover:shadow-[8px_8px_0px_#e11d48]',
    artworkFrameClassName: 'bg-[#fff1f2]',
    skyTop: '#fff1f2',
    skyBottom: '#fecdd3',
    rays: '#fb7185',
    ground: '#881337',
  },
}

const PALETTE_LIST = Object.values(CARD_PALETTES)

const BADGE_STYLES = [
  { fill: '#16a34a', inner: '#dcfce7', text: '#ffffff' },
  { fill: '#fbbf24', inner: '#fef9c3', text: '#161513' },
  { fill: '#0ea5e9', inner: '#e0f2fe', text: '#ffffff' },
  { fill: '#18181b', inner: '#27272a', text: '#4ade80' },
]

function pickPalette(color, seed = '') {
  if (color && CARD_PALETTES[color]) {
    return CARD_PALETTES[color]
  }
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  }
  return PALETTE_LIST[hash % PALETTE_LIST.length]
}

function BadgeGlyph({ index, label }) {
  const glyphType = index % 4

  if (glyphType === 0) {
    return (
      <>
        <path
          d="M49 18 C64 31, 66 53, 49 69 C32 53, 34 31, 49 18 Z"
          fill="#22c55e"
          stroke="#161513"
          strokeWidth="2.8"
        />
        <path
          d="M49 27 V73"
          stroke="#161513"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </>
    )
  }

  if (glyphType === 1) {
    return (
      <path
        d="M55 18 L35 47 H50 L43 72 L65 41 H50 Z"
        fill="#f97316"
        stroke="#161513"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    )
  }

  if (glyphType === 2) {
    return (
      <g transform="translate(49, 46)">
        <ellipse rx="25" ry="10.5" fill="none" stroke="#0284c7" strokeWidth="3" />
        <ellipse
          rx="25"
          ry="10.5"
          transform="rotate(60)"
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
        />
        <ellipse
          rx="25"
          ry="10.5"
          transform="rotate(-60)"
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
        />
        <circle cx="0" cy="0" r="6" fill="#161513" />
      </g>
    )
  }

  const monogram = label.slice(0, 2).toUpperCase() || 'JS'
  return (
    <>
      <polygon
        points="49,19 72,32 72,59 49,72 26,59 26,32"
        fill="#4ade80"
        stroke="#161513"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <text
        x="49"
        y="52"
        textAnchor="middle"
        fill="#161513"
        fontSize="16"
        fontWeight="800"
        fontFamily="monospace"
      >
        {monogram}
      </text>
    </>
  )
}

function DomainArtwork({ name, slug, tags = [], palette }) {
  const gradientId = `domain-sky-${(slug || name || 'stack').replace(/[^a-z0-9_-]/gi, '-')}`
  const visibleTags = Array.isArray(tags) ? tags.filter(Boolean).slice(0, 4) : []
  const badgeCount = visibleTags.length
  const spacing = 122
  const startX = 260 - ((badgeCount - 1) * spacing + 98) / 2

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

      {/* Action sunburst rays */}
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

      {/* Ground pedestal */}
      <path
        d="M0 198 Q140 180 260 188 T520 194 L520 250 L0 250 Z"
        fill={palette.ground}
        stroke="#161513"
        strokeWidth="4"
      />

      {badgeCount > 0 ? (
        <>
          <path
            d="M78 124 Q170 74 260 124 T442 124"
            fill="none"
            stroke="#facc15"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="12 10"
          />

          {visibleTags.map((tag, index) => {
            const x = startX + index * spacing
            const y = index === 1 || index === 2 ? 34 : 46
            const rotate = index % 2 === 0 ? -4 : 4
            const badgeStyle = BADGE_STYLES[index % BADGE_STYLES.length]
            const shortLabel = tag.slice(0, 7).toUpperCase()

            return (
              <g
                key={`${tag}-${index}`}
                className={index % 2 === 0 ? 'animate-hero-bob' : undefined}
                transform={`translate(${x}, ${y}) rotate(${rotate})`}
              >
                <rect
                  x="0"
                  y="0"
                  width="98"
                  height="122"
                  rx="16"
                  fill={badgeStyle.fill}
                  stroke="#161513"
                  strokeWidth="4"
                />
                <rect
                  x="9"
                  y="9"
                  width="80"
                  height="74"
                  rx="10"
                  fill={badgeStyle.inner}
                  stroke="#161513"
                  strokeWidth="2.8"
                />
                <BadgeGlyph index={index} label={tag} />
                <text
                  x="49"
                  y="109"
                  textAnchor="middle"
                  fill={badgeStyle.text}
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {shortLabel}
                </text>
              </g>
            )
          })}
        </>
      ) : (
        <g className="animate-hero-bob" transform="translate(140, 42)">
          <rect
            x="0"
            y="0"
            width="240"
            height="132"
            rx="20"
            fill="#f97316"
            stroke="#161513"
            strokeWidth="4"
          />
          <rect
            x="12"
            y="12"
            width="216"
            height="108"
            rx="12"
            fill="#fffbeb"
            stroke="#161513"
            strokeWidth="2.8"
          />
          <text
            x="120"
            y="76"
            textAnchor="middle"
            fill="#161513"
            fontSize="26"
            fontWeight="800"
            fontFamily="monospace"
          >
            {(name || 'DOMAIN').slice(0, 11).toUpperCase()}
          </text>
        </g>
      )}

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
 * Dynamic, database-driven domain card built on top of PortalCard.
 * Renders any domain returned from the backend API without hardcoded domain configs.
 */
export function DomainCard({ domain, onClick }) {
  const palette = pickPalette(domain.color, domain.slug || domain.name)

  return (
    <PortalCard
      variant="poster"
      title={domain.name}
      caption={domain.description || 'Explore this domain.'}
      artwork={
        <DomainArtwork
          name={domain.name}
          slug={domain.slug}
          tags={domain.tags}
          palette={palette}
        />
      }
      onClick={() => onClick(domain)}
      containerClassName={palette.containerClassName}
      artworkFrameClassName={palette.artworkFrameClassName}
      titleClassName="text-[#161513]"
      captionClassName="text-[#1c1917]"
    />
  )
}
