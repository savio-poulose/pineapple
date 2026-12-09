/**
 * Meme-inspired illustration of the Pineapple-plume Knight from Learn
 * giving up (dropped sword & shield, white flag) and climbing into an open coffin.
 * Used for the "Add Pendings" card.
 */
export function PineappleCoffinArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 300"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="knight-coffin-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#190e2e" />
          <stop offset="100%" stopColor="#311752" />
        </linearGradient>
        <linearGradient id="knight-coffin-spotlight" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fde047" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="dropped-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Dramatic twilight sky */}
      <rect x="0" y="0" width="520" height="300" fill="url(#knight-coffin-sky)" />

      {/* Spotlight beam */}
      <polygon points="235,0 335,0 420,275 110,275" fill="url(#knight-coffin-spotlight)" />

      {/* Stars */}
      <g fill="#fef3c7" opacity="0.75">
        <circle cx="52" cy="44" r="1.8" />
        <circle cx="114" cy="70" r="1.4" />
        <circle cx="436" cy="52" r="2" />
        <circle cx="472" cy="96" r="1.6" />
      </g>

      {/* Graveyard ground */}
      <path
        d="M0 232 Q160 214 285 224 T520 220 L520 300 L0 300 Z"
        fill="#1e1035"
        stroke="#0f071c"
        strokeWidth="3"
      />

      {/* Dropped Knight Gear on the left (Sword stuck in ground + leaning Shield) */}
      <g transform="translate(52, 166)">
        {/* Dirt mound */}
        <ellipse cx="44" cy="72" rx="44" ry="14" fill="#4b2e1b" stroke="#0f071c" strokeWidth="3" />

        {/* Dropped Broadsword stuck upside down / tilted in dirt */}
        <g transform="translate(26, 48) rotate(-26)">
          <path
            d="M-7 -48 L-5 24 L0 36 L5 24 L7 -48 Z"
            fill="url(#dropped-blade)"
            stroke="#161513"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M-16 -48 Q0 -42 16 -48 L14 -55 Q0 -60 -14 -55 Z"
            fill="#f59e0b"
            stroke="#161513"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <rect x="-4" y="-70" width="8" height="16" rx="2" fill="#78350f" stroke="#161513" strokeWidth="2.5" />
          <circle cx="0" cy="-73" r="5" fill="#f59e0b" stroke="#161513" strokeWidth="2.5" />
        </g>

        {/* Dropped Orange Lightning Kite Shield leaning against dirt */}
        <g transform="translate(48, 26) rotate(14)">
          <path
            d="M0 0 L42 0 L40 31 C38 46, 21 58, 21 58 C21 58, 4 46, 2 31 Z"
            fill="#f97316"
            stroke="#161513"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M7 7 L35 7 L33 29 C32 40, 21 49, 21 49 C21 49, 10 40, 9 29 Z"
            fill="#ffedd5"
            stroke="#161513"
            strokeWidth="2"
          />
          <path
            d="M23 14 L16 28 H22 L19 40 L28 24 H22 Z"
            fill="#f59e0b"
            stroke="#161513"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Open Coffin on the right */}
      <g transform="translate(226, 128)">
        {/* Open lid leaning behind */}
        <g transform="translate(76, -42) rotate(24)">
          <polygon
            points="22,0 74,0 92,40 74,126 22,126 4,40"
            fill="#5c3a21"
            stroke="#0f071c"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M48 24 V60 M34 38 H62" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Coffin outer box */}
        <polygon
          points="16,32 140,16 176,64 148,126 28,126 0,76"
          fill="#7c4d2b"
          stroke="#0f071c"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        {/* Velvet interior */}
        <polygon
          points="24,42 132,28 162,66 140,116 36,116 12,76"
          fill="#7f1d1d"
          stroke="#0f071c"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Pillow */}
        <ellipse cx="124" cy="64" rx="20" ry="14" fill="#fca5a5" stroke="#0f071c" strokeWidth="2.5" />
      </g>

      {/* Defeated Knight climbing into the open coffin! */}
      <g className="animate-hero-bob" transform="translate(186, 56) rotate(14)">
        {/* Drooping red cape trailing behind */}
        <path
          d="M28 84 C0 96, -16 134, -20 166 C0 158, 18 164, 34 150 C38 130, 40 108, 42 90 Z"
          fill="#ef4444"
          stroke="#161513"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Left leg already stepping inside coffin */}
        <g transform="translate(56, 134) rotate(-42)">
          <rect x="0" y="0" width="14" height="32" rx="4" fill="#64748b" stroke="#161513" strokeWidth="2.8" />
          <path d="M-2 28 H22 Q26 33 22 37 H-2 Z" fill="#334155" stroke="#161513" strokeWidth="2.8" />
        </g>

        {/* Right leg dragging in */}
        <g transform="translate(30, 136) rotate(12)">
          <rect x="0" y="0" width="14" height="32" rx="4" fill="#64748b" stroke="#161513" strokeWidth="2.8" />
          <path d="M-4 28 H18 V37 H-6 Q-9 32 -4 28 Z" fill="#334155" stroke="#161513" strokeWidth="2.8" />
        </g>

        {/* Torso armor + gold belt */}
        <path
          d="M24 78 L78 78 L72 138 L30 138 Z"
          fill="#cbd5e1"
          stroke="#161513"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <rect x="29" y="118" width="44" height="10" rx="2" fill="#f59e0b" stroke="#161513" strokeWidth="2.5" />
        <rect x="46" y="116" width="11" height="14" rx="2" fill="#fef08a" stroke="#161513" strokeWidth="2.2" />

        {/* Left arm holding up a tiny white surrender flag! */}
        <circle cx="24" cy="86" r="11" fill="#94a3b8" stroke="#161513" strokeWidth="2.8" />
        <path
          d="M20 88 L-2 64 L6 56 L26 78 Z"
          fill="#cbd5e1"
          stroke="#161513"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <g transform="translate(-4, 18) rotate(-18)">
          <rect x="0" y="0" width="4" height="48" rx="2" fill="#78350f" stroke="#161513" strokeWidth="2" />
          <path
            d="M4 3 L34 6 L28 16 L34 26 L4 24 Z"
            fill="#ffffff"
            stroke="#161513"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Right arm resting defeated on coffin edge */}
        <circle cx="78" cy="86" r="11" fill="#94a3b8" stroke="#161513" strokeWidth="2.8" />
        <path
          d="M80 86 L104 106 L96 116 L74 96 Z"
          fill="#cbd5e1"
          stroke="#161513"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Bucket Helmet + Droopy Pineapple Plume + Defeated X_X Eyes */}
        <g transform="translate(26, 16)">
          {/* Wilted/droopy pineapple-leaf crest */}
          <path
            d="M24 14 C18 2, 10 2, 4 6 C14 5, 20 8, 25 14"
            fill="#22c55e"
            stroke="#161513"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M27 14 C28 0, 34 -4, 42 -2 C36 2, 33 7, 30 14"
            fill="#16a34a"
            stroke="#161513"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M31 14 C38 6, 46 8, 50 14 C42 12, 36 12, 32 14"
            fill="#22c55e"
            stroke="#161513"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Helmet dome */}
          <path
            d="M4 60 L4 28 A22 21 0 0 1 48 28 L48 60 Z"
            fill="#e2e8f0"
            stroke="#161513"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Visor band */}
          <rect x="8" y="26" width="36" height="13" rx="4" fill="#18181b" />
          {/* Defeated X _ X yellow eyes inside visor */}
          <path
            d="M14 29 L21 36 M21 29 L14 36 M31 29 L38 36 M38 29 L31 36"
            stroke="#facc15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Helmet breathing vents */}
          <path
            d="M15 48 H23 M30 48 H38 M15 54 H23 M30 54 H38"
            stroke="#475569"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Comic sweat drop */}
          <path
            d="M52 20 C56 26, 56 32, 52 32 C48 32, 48 26, 52 20 Z"
            fill="#38bdf8"
            stroke="#161513"
            strokeWidth="1.8"
          />
        </g>
      </g>

      {/* Front coffin rim overlap for depth */}
      <path
        d="M226 204 L254 254 L374 254 L402 192"
        fill="none"
        stroke="#0f071c"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Surrender speech bubble */}
      <g transform="translate(100, 32)">
        <rect
          x="0"
          y="0"
          width="94"
          height="32"
          rx="12"
          fill="#fef9c3"
          stroke="#161513"
          strokeWidth="2.8"
        />
        <text
          x="47"
          y="21"
          textAnchor="middle"
          fill="#161513"
          fontSize="12.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          AFTER EXAM
        </text>
      </g>
    </svg>
  )
}
