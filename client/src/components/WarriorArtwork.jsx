/**
 * Bold, heroic, slightly humorous knight/warrior illustration for the Learn block.
 * Represents students standing atop their textbooks ready to battle knowledge gaps.
 */
export function WarriorArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 340"
      className="h-full w-full select-none object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="arena-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff7db" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="blade-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <clipPath id="arena-frame">
          <rect x="8" y="8" width="544" height="324" rx="22" />
        </clipPath>
      </defs>

      {/* Warm comic poster sky */}
      <rect x="8" y="8" width="544" height="324" rx="22" fill="url(#arena-sky)" />

      {/* Dramatic sunburst rays */}
      <g clipPath="url(#arena-frame)">
        <g className="animate-ray-pulse" opacity="0.55" fill="#fbbf24">
          <polygon points="280,175 180,0 235,0" />
          <polygon points="280,175 290,0 345,0" />
          <polygon points="280,175 415,0 475,0" />
          <polygon points="280,175 560,35 560,95" />
          <polygon points="280,175 560,165 560,225" />
          <polygon points="280,175 0,165 0,225" />
          <polygon points="280,175 0,35 0,95" />
          <polygon points="280,175 85,0 145,0" />
        </g>

        {/* Bold comic clouds */}
        <g fill="#fffbeb" stroke="#161513" strokeWidth="2.5">
          <path d="M46 92 Q52 72 72 74 Q82 60 100 66 Q116 66 120 82 Q132 84 130 96 L46 96 Z" />
          <path d="M432 82 Q438 66 456 68 Q468 54 486 62 Q502 64 504 78 Q516 80 512 90 L432 90 Z" />
        </g>
      </g>

      {/* Giant Stack of Textbooks as the Summit */}
      <g transform="translate(150, 240)">
        {/* Bottom huge book: SYSTEMS */}
        <rect
          x="10"
          y="46"
          width="240"
          height="32"
          rx="6"
          fill="#1d4ed8"
          stroke="#161513"
          strokeWidth="3"
        />
        <rect x="26" y="52" width="186" height="20" rx="3" fill="#eff6ff" stroke="#161513" strokeWidth="2" />
        <text
          x="119"
          y="66"
          textAnchor="middle"
          fill="#1e3a8a"
          fontSize="11"
          fontWeight="800"
          fontFamily="monospace"
        >
          OPERATING SYSTEMS
        </text>

        {/* Middle tilted book: ALGORITHMS */}
        <g transform="rotate(-2, 130, 32)">
          <rect
            x="28"
            y="18"
            width="206"
            height="28"
            rx="6"
            fill="#dc2626"
            stroke="#161513"
            strokeWidth="3"
          />
          <rect x="44" y="23" width="160" height="18" rx="3" fill="#fef2f2" stroke="#161513" strokeWidth="2" />
          <text
            x="124"
            y="36"
            textAnchor="middle"
            fill="#991b1b"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            DSA &amp; GRAPHS
          </text>
        </g>

        {/* Top book: MATH / CORE */}
        <g transform="rotate(1.5, 130, 8)">
          <rect
            x="54"
            y="-6"
            width="156"
            height="24"
            rx="5"
            fill="#15803d"
            stroke="#161513"
            strokeWidth="3"
          />
          <text
            x="132"
            y="10"
            textAnchor="middle"
            fill="#f0fdf4"
            fontSize="10"
            fontWeight="800"
            fontFamily="monospace"
          >
            DISCRETE MATH
          </text>
        </g>
      </g>

      {/* Heroic Knight standing on the textbook summit */}
      <g className="animate-hero-bob">
        {/* Dramatic flowing crimson cape */}
        <path
          className="animate-cape-flutter"
          d="M254 142 C210 156, 184 198, 166 234 C194 226, 218 234, 240 222 C248 202, 256 180, 266 156 Z"
          fill="#ef4444"
          stroke="#161513"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Legs & Boots */}
        <rect x="256" y="198" width="16" height="34" rx="5" fill="#64748b" stroke="#161513" strokeWidth="3" />
        <rect x="284" y="198" width="16" height="34" rx="5" fill="#64748b" stroke="#161513" strokeWidth="3" />
        <path d="M250 228 H274 V238 H248 Q245 233 250 228 Z" fill="#334155" stroke="#161513" strokeWidth="3" />
        <path d="M282 228 H308 Q313 233 308 238 H282 Z" fill="#334155" stroke="#161513" strokeWidth="3" />

        {/* Torso armor */}
        <path
          d="M248 138 L308 138 L302 202 L254 202 Z"
          fill="#cbd5e1"
          stroke="#161513"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Gold belt + buckle */}
        <rect x="253" y="182" width="50" height="11" rx="2" fill="#f59e0b" stroke="#161513" strokeWidth="2.5" />
        <rect x="272" y="180" width="12" height="15" rx="2" fill="#fef08a" stroke="#161513" strokeWidth="2.2" />

        {/* Left Shoulder + Shield Arm */}
        <circle cx="248" cy="146" r="13" fill="#94a3b8" stroke="#161513" strokeWidth="3" />
        {/* Kite Shield */}
        <g transform="translate(212, 148) rotate(-8)">
          <path
            d="M0 0 L48 0 L46 36 C44 54, 24 68, 24 68 C24 68, 4 54, 2 36 Z"
            fill="#f97316"
            stroke="#161513"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M8 8 L40 8 L38 34 C37 46, 24 57, 24 57 C24 57, 11 46, 10 34 Z"
            fill="#ffedd5"
            stroke="#161513"
            strokeWidth="2"
          />
          {/* Lightning / pineapple crest on shield */}
          <path
            d="M26 16 L18 32 H25 L22 46 L32 28 H25 Z"
            fill="#f59e0b"
            stroke="#161513"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Shoulder + Sword Arm raised high */}
        <circle cx="308" cy="144" r="13" fill="#94a3b8" stroke="#161513" strokeWidth="3" />
        <path
          d="M312 140 L342 114 L350 126 L316 154 Z"
          fill="#cbd5e1"
          stroke="#161513"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* GLEAMING OVERSIZED SWORD */}
        <g transform="translate(344, 116) rotate(32)">
          {/* Pommel & Grip */}
          <rect x="-5" y="12" width="10" height="24" rx="3" fill="#78350f" stroke="#161513" strokeWidth="2.8" />
          <circle cx="0" cy="40" r="6" fill="#f59e0b" stroke="#161513" strokeWidth="2.8" />
          {/* Crossguard */}
          <path
            d="M-20 8 Q0 16 20 8 L18 16 Q0 22 -18 16 Z"
            fill="#f59e0b"
            stroke="#161513"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Broadsword Blade */}
          <path
            d="M-10 8 L-8 -92 L0 -114 L8 -92 L10 8 Z"
            fill="url(#blade-shine)"
            stroke="#161513"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M0 4 L0 -96" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Bucket Knight Helmet + Determined Eyes + Pineapple Leaf Plume */}
        <g transform="translate(252, 74)">
          {/* Pineapple-leaf helmet crest! */}
          <path
            d="M26 14 C22 -2, 18 -6, 12 -10 C20 -6, 26 -1, 28 8 C30 -4, 34 -12, 38 -14 C36 -4, 34 4, 32 14"
            fill="#22c55e"
            stroke="#161513"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M30 14 C36 0, 44 -4, 48 -6 C42 2, 38 7, 34 14"
            fill="#16a34a"
            stroke="#161513"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Helmet dome */}
          <path
            d="M4 62 L4 28 A23 22 0 0 1 50 28 L50 62 Z"
            fill="#e2e8f0"
            stroke="#161513"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Visor band */}
          <rect x="9" y="28" width="38" height="14" rx="4" fill="#18181b" />
          {/* Determined glowing eyes inside visor */}
          <path d="M16 33 L24 35 L16 38 Z" fill="#facc15" />
          <path d="M40 33 L32 35 L40 38 Z" fill="#facc15" />
          {/* Helmet breathing vents */}
          <path
            d="M16 50 H24 M32 50 H40 M16 56 H24 M32 56 H40"
            stroke="#475569"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Sword Sparkles & Comic Action Lines */}
      <g fill="#ffffff" stroke="#161513" strokeWidth="2">
        <path d="M430 44 L434 56 L446 60 L434 64 L430 76 L426 64 L414 60 L426 56 Z" />
        <path d="M352 38 L354.5 45 L361.5 47.5 L354.5 50 L352 57 L349.5 50 L342.5 47.5 L349.5 45 Z" />
      </g>
      <g
        stroke="#ea580c"
        strokeWidth="3"
        strokeLinecap="round"
        className="transition-transform duration-300 group-hover:scale-110"
        style={{ transformOrigin: '410px 75px' }}
      >
        <path d="M448 84 L466 76" />
        <path d="M454 102 L474 102" />
        <path d="M372 30 L366 16" />
      </g>
    </svg>
  )
}
