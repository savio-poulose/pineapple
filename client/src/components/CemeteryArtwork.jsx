/**
 * Meme-inspired midnight cemetery illustration for the Pendings block.
 * Represents unanswered questions and postponed study topics resting in peace.
 */
export function CemeteryArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 340"
      className="h-full w-full select-none object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="cemetery-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0e1a" />
          <stop offset="65%" stopColor="#171d36" />
          <stop offset="100%" stopColor="#232949" />
        </linearGradient>
        <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#a5b4fc" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#171d36" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tombstone-main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="tombstone-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Midnight sky backdrop */}
      <rect x="8" y="8" width="544" height="324" rx="22" fill="url(#cemetery-sky)" />

      {/* Twinkling stars */}
      <g fill="#e2e8f0" opacity="0.75">
        <circle cx="64" cy="52" r="1.8" />
        <circle cx="118" cy="36" r="1.3" />
        <circle cx="182" cy="68" r="2" />
        <circle cx="248" cy="34" r="1.4" />
        <circle cx="322" cy="48" r="1.8" />
        <circle cx="486" cy="56" r="1.6" />
        <circle cx="512" cy="96" r="2" />
        <path d="M92 86 L94 92 L100 94 L94 96 L92 102 L90 96 L84 94 L90 92 Z" fill="#fef08a" />
        <path d="M352 80 L353.5 84 L357.5 85.5 L353.5 87 L352 91 L350.5 87 L346.5 85.5 L350.5 84 Z" fill="#cbd5e1" />
      </g>

      {/* Dramatic Moon + Halo */}
      <circle cx="430" cy="84" r="78" fill="url(#moon-glow)" />
      <circle
        cx="430"
        cy="84"
        r="34"
        fill="#fef3c7"
        stroke="#0b0e1a"
        strokeWidth="3"
      />
      {/* Subtle moon craters */}
      <circle cx="418" cy="76" r="6" fill="#fde68a" />
      <circle cx="442" cy="92" r="8" fill="#fde68a" />
      <circle cx="436" cy="70" r="3.5" fill="#fde68a" />

      {/* Distant spooky-funny hill silhouette */}
      <path
        d="M8 250 Q135 205 275 236 T552 225 L552 332 L8 332 Z"
        fill="#15192e"
      />

      {/* Crooked iron fence in background */}
      <g stroke="#293252" strokeWidth="3" strokeLinecap="round">
        <path d="M24 236 H200" />
        <path d="M24 252 H200" />
        <path d="M40 218 V264 M66 216 V264 M92 220 V264 M118 217 V264 M144 221 V264 M170 219 V264" />
        <path d="M356 232 H536" />
        <path d="M356 248 H536" />
        <path d="M374 214 V260 M402 216 V260 M430 212 V260 M458 215 V260 M486 218 V260 M514 214 V260" />
      </g>

      {/* Dramatic gnarled tree + tiny deadpan crow */}
      <path
        d="M52 268 C48 210, 44 170, 62 128 C70 110, 92 98, 114 94 M60 158 C78 144, 100 144, 118 152 M56 142 C40 124, 30 118, 22 114"
        fill="none"
        stroke="#101324"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crow on branch */}
      <g transform="translate(88, 128)">
        <ellipse cx="10" cy="10" rx="9" ry="7" fill="#090b14" />
        <circle cx="16" cy="5" r="5" fill="#090b14" />
        <polygon points="20,4 27,6 20,8" fill="#fbbf24" />
        <circle cx="17" cy="4.5" r="1.2" fill="#f8fafc" />
      </g>

      {/* Far background mini tombstones */}
      <g transform="translate(154, 198) rotate(-7)">
        <path
          d="M0 44 L0 16 A18 18 0 0 1 36 16 L36 44 Z"
          fill="#334155"
          stroke="#0b0e1a"
          strokeWidth="2.5"
        />
        <text
          x="18"
          y="22"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="7"
          fontWeight="700"
          fontFamily="monospace"
        >
          DUE
        </text>
        <text
          x="18"
          y="32"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          11:59
        </text>
      </g>

      <g transform="translate(454, 196) rotate(8)">
        <path
          d="M0 46 L0 18 A19 19 0 0 1 38 18 L38 46 Z"
          fill="#334155"
          stroke="#0b0e1a"
          strokeWidth="2.5"
        />
        <text
          x="19"
          y="22"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="7"
          fontWeight="700"
          fontFamily="monospace"
        >
          EASY
        </text>
        <text
          x="19"
          y="32"
          textAnchor="middle"
          fill="#cbd5e1"
          fontSize="5.5"
          fontFamily="monospace"
        >
          (it wasn&apos;t)
        </text>
      </g>

      {/* Foreground grassy mound */}
      <path
        d="M8 274 Q140 248 280 264 T552 260 L552 332 L8 332 Z"
        fill="#1b223b"
      />

      {/* Left Main Tombstone: R.I.P. SLEEP */}
      <g transform="translate(92, 184) rotate(-6)">
        <rect x="-4" y="80" width="84" height="12" rx="4" fill="#1e293b" stroke="#0b0e1a" strokeWidth="2.5" />
        <path
          d="M4 80 L4 30 A34 30 0 0 1 72 30 L72 80 Z"
          fill="url(#tombstone-side)"
          stroke="#0b0e1a"
          strokeWidth="3"
        />
        <path d="M54 20 L48 34 L55 40" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        <text
          x="38"
          y="36"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="11"
          fontWeight="800"
          fontFamily="monospace"
        >
          R.I.P.
        </text>
        <text
          x="38"
          y="53"
          textAnchor="middle"
          fill="#cbd5e1"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          SLEEP
        </text>
        <text
          x="38"
          y="67"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="7.5"
          fontFamily="monospace"
        >
          gone too soon
        </text>
      </g>

      {/* Center Hero Tombstone: RECURSION */}
      <g transform="translate(218, 148)">
        {/* Pedestal */}
        <rect x="-6" y="116" width="136" height="16" rx="5" fill="#334155" stroke="#0b0e1a" strokeWidth="3" />
        {/* Stone slab */}
        <path
          d="M8 116 L8 46 A54 44 0 0 1 116 46 L116 116 Z"
          fill="url(#tombstone-main)"
          stroke="#0b0e1a"
          strokeWidth="3.2"
        />
        {/* Inner engraved border */}
        <path
          d="M17 108 L17 48 A45 35 0 0 1 107 48 L107 108 Z"
          fill="none"
          stroke="#334155"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        {/* Crack */}
        <path d="M20 55 L32 63 L26 71" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />
        <text
          x="62"
          y="46"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="16"
          fontWeight="800"
          fontFamily="monospace"
        >
          R.I.P.
        </text>
        <text
          x="62"
          y="67"
          textAnchor="middle"
          fill="#1e293b"
          fontSize="12.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          RECURSION
        </text>
        <text
          x="62"
          y="85"
          textAnchor="middle"
          fill="#334155"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          &quot;i&apos;ll trace it
        </text>
        <text
          x="62"
          y="96"
          textAnchor="middle"
          fill="#334155"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          tomorrow&quot;
        </text>
      </g>

      {/* Right Main Tombstone: 404 ANSWER */}
      <g transform="translate(378, 192) rotate(5)">
        <rect x="-4" y="76" width="84" height="12" rx="4" fill="#1e293b" stroke="#0b0e1a" strokeWidth="2.5" />
        <path
          d="M4 76 L8 22 L38 8 L68 22 L72 76 Z"
          fill="url(#tombstone-side)"
          stroke="#0b0e1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          x="38"
          y="36"
          textAnchor="middle"
          fill="#fef08a"
          fontSize="14"
          fontWeight="800"
          fontFamily="monospace"
        >
          404
        </text>
        <text
          x="38"
          y="52"
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize="9"
          fontWeight="700"
          fontFamily="monospace"
        >
          ANSWER
        </text>
        <text
          x="38"
          y="64"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="7.5"
          fontFamily="monospace"
        >
          not found
        </text>
      </g>

      {/* Cute confused ghost spirits floating above graves */}
      <g className="animate-float-spirit" transform="translate(178, 122)">
        <path
          d="M16 40 C12 40, 10 35, 10 24 C10 10, 20 4, 28 4 C36 4, 46 10, 46 24 C46 35, 44 40, 40 40 C37 40, 35 36, 32 36 C29 36, 27 40, 24 40 C21 40, 19 36, 16 40 Z"
          fill="#e0e7ff"
          fillOpacity="0.9"
          stroke="#0b0e1a"
          strokeWidth="2.4"
        />
        <circle cx="22" cy="18" r="2.2" fill="#0f172a" />
        <circle cx="34" cy="18" r="2.2" fill="#0f172a" />
        <ellipse cx="28" cy="25" rx="3" ry="3.5" fill="#0f172a" />
        <text
          x="48"
          y="10"
          fill="#a5b4fc"
          fontSize="16"
          fontWeight="800"
          fontFamily="monospace"
        >
          ?
        </text>
      </g>

      <g className="animate-float-spirit-delayed" transform="translate(352, 134)">
        <path
          d="M12 32 C9 32, 8 28, 8 20 C8 9, 15 4, 22 4 C29 4, 36 9, 36 20 C36 28, 35 32, 32 32 C29 32, 28 29, 25 29 C22 29, 21 32, 18 32 C15 32, 14 29, 12 32 Z"
          fill="#c7d2fe"
          fillOpacity="0.85"
          stroke="#0b0e1a"
          strokeWidth="2.2"
        />
        <circle cx="17" cy="15" r="1.9" fill="#0f172a" />
        <circle cx="27" cy="15" r="1.9" fill="#0f172a" />
        <path d="M19 22 Q22 20 25 22" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        <text
          x="-12"
          y="12"
          fill="#fef08a"
          fontSize="14"
          fontWeight="800"
          fontFamily="monospace"
        >
          ??
        </text>
      </g>

      {/* Wilted flower + grass tufts */}
      <g transform="translate(200, 266)">
        <path d="M8 18 Q8 6 16 4" fill="none" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="18" cy="6" r="4" fill="#f472b6" stroke="#0b0e1a" strokeWidth="1.5" />
      </g>
      <g stroke="#334155" strokeWidth="2.5" strokeLinecap="round">
        <path d="M72 282 L68 270 M76 282 L78 268 M80 282 L85 272" />
        <path d="M336 286 L332 275 M340 286 L343 272" />
        <path d="M472 280 L468 269 M477 280 L481 270" />
      </g>

      {/* Soft drifting mist at bottom */}
      <g className="animate-drift-mist" opacity="0.24" fill="#a5b4fc">
        <ellipse cx="145" cy="294" rx="88" ry="12" />
        <ellipse cx="290" cy="304" rx="115" ry="13" />
        <ellipse cx="430" cy="292" rx="85" ry="11" />
      </g>
    </svg>
  )
}
