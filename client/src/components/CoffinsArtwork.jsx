/**
 * Meme-inspired graveyard coffins illustration for the "See Pendings" card.
 */
export function CoffinsArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 300"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="coffin-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090c18" />
          <stop offset="100%" stopColor="#1b213d" />
        </linearGradient>
        <radialGradient id="coffin-moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1b213d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Night sky */}
      <rect x="0" y="0" width="520" height="300" fill="url(#coffin-sky)" />

      {/* Stars & Moon */}
      <g fill="#e2e8f0" opacity="0.7">
        <circle cx="54" cy="42" r="1.8" />
        <circle cx="132" cy="28" r="1.4" />
        <circle cx="215" cy="54" r="2" />
        <circle cx="310" cy="30" r="1.5" />
        <circle cx="472" cy="48" r="1.8" />
      </g>
      <circle cx="426" cy="64" r="64" fill="url(#coffin-moon-glow)" />
      <circle cx="426" cy="64" r="26" fill="#fef3c7" stroke="#090c18" strokeWidth="3" />

      {/* Ground floor */}
      <path
        d="M0 232 Q150 218 270 226 T520 222 L520 300 L0 300 Z"
        fill="#151b33"
        stroke="#090c18"
        strokeWidth="3"
      />

      {/* Left Tilted Coffin ("CSS GRID") */}
      <g transform="translate(52, 108) rotate(-8)">
        <polygon
          points="24,0 76,0 96,46 78,136 22,136 4,46"
          fill="#5c3a21"
          stroke="#090c18"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polygon
          points="30,10 70,10 86,47 71,126 29,126 14,47"
          fill="#7c4d2b"
          stroke="#3b2313"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Cross / trim */}
        <path d="M50 28 V68 M36 44 H64" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <text
          x="50"
          y="96"
          textAnchor="middle"
          fill="#fde68a"
          fontSize="11"
          fontWeight="800"
          fontFamily="monospace"
        >
          CSS GRID
        </text>
      </g>

      {/* Center Hero Coffin (slightly ajar with glowing ???) */}
      <g transform="translate(204, 88)">
        {/* Dark interior */}
        <polygon
          points="28,0 90,0 112,54 92,162 26,162 6,54"
          fill="#090c18"
          stroke="#090c18"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Eerie mint glow peeking out */}
        <polygon
          points="32,12 86,12 102,54 85,148 33,148 16,54"
          fill="#312e81"
          opacity="0.7"
        />
        {/* Floating ??? spirits */}
        <g className="animate-float-spirit">
          <text
            x="58"
            y="62"
            textAnchor="middle"
            fill="#a5b4fc"
            fontSize="24"
            fontWeight="800"
            fontFamily="monospace"
          >
            ???
          </text>
        </g>
        {/* Sliding coffin lid tilted right */}
        <g transform="translate(30, 8) rotate(11)">
          <polygon
            points="28,0 88,0 108,52 88,156 26,156 6,52"
            fill="#6b4423"
            stroke="#090c18"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <polygon
            points="34,10 82,10 98,52 81,146 33,146 16,52"
            fill="#8b5a2b"
            stroke="#3f2712"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M57 32 V74 M42 48 H72" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" />
          <text
            x="57"
            y="108"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="12"
            fontWeight="800"
            fontFamily="monospace"
          >
            UNSOLVED
          </text>
        </g>
      </g>

      {/* Right Coffin ("ASYNC?") */}
      <g transform="translate(376, 114) rotate(7)">
        <polygon
          points="22,0 72,0 90,44 74,132 20,132 4,44"
          fill="#4b2e1b"
          stroke="#090c18"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polygon
          points="28,10 66,10 80,45 67,122 27,122 14,45"
          fill="#694228"
          stroke="#2f1c0f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M47 28 V64 M35 42 H59" stroke="#94a3b8" strokeWidth="3.8" strokeLinecap="round" />
        <text
          x="47"
          y="92"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          ASYNC?
        </text>
      </g>

      {/* Floating spirit & candle */}
      <g className="animate-float-spirit-delayed" transform="translate(148, 72)">
        <path
          d="M12 32 C9 32, 8 28, 8 20 C8 9, 15 4, 22 4 C29 4, 36 9, 36 20 C36 28, 35 32, 32 32 C29 32, 28 29, 25 29 C22 29, 21 32, 18 32 C15 32, 14 29, 12 32 Z"
          fill="#e0e7ff"
          stroke="#090c18"
          strokeWidth="2.4"
        />
        <circle cx="17" cy="15" r="2" fill="#0f172a" />
        <circle cx="27" cy="15" r="2" fill="#0f172a" />
        <circle cx="22" cy="22" r="2.6" fill="#0f172a" />
      </g>

      {/* Soft mist */}
      <g className="animate-drift-mist" opacity="0.24" fill="#a5b4fc">
        <ellipse cx="140" cy="264" rx="95" ry="12" />
        <ellipse cx="360" cy="268" rx="115" ry="13" />
      </g>
    </svg>
  )
}
