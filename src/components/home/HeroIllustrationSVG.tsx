/**
 * Ilustrasi hero: layar kode + buku belajar, gaya flat.
 * Warna hanya dari palet biru tua–biru sedang–biru muda–putih.
 */
export default function HeroIllustrationSVG() {
  return (
    <svg
      viewBox="0 0 420 320"
      role="img"
      aria-label="Ilustrasi layar kode dan buku belajar"
      className="h-auto w-full max-w-[420px]"
    >
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="10"
            floodColor="#1E293B"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      {/* Latar lembut */}
      <circle cx="210" cy="150" r="128" fill="#FFFFFF" opacity="0.12" />
      <circle cx="348" cy="252" r="34" fill="#FFFFFF" opacity="0.1" />

      {/* Layar kode */}
      <g filter="url(#softShadow)">
        <rect x="66" y="34" width="288" height="200" rx="18" fill="#FFFFFF" />
      </g>
      <line x1="66" y1="76" x2="354" y2="76" stroke="#E2E8F0" strokeWidth="2" />
      <circle cx="90" cy="55" r="6" fill="#1E3A8A" />
      <circle cx="108" cy="55" r="6" fill="#5E92EC" />
      <circle cx="126" cy="55" r="6" fill="#3B6FD8" opacity="0.45" />
      <rect x="150" y="48" width="112" height="14" rx="7" fill="#EAF2FF" />

      {/* Baris kode */}
      <rect x="88" y="94" width="54" height="11" rx="5.5" fill="#3B6FD8" />
      <rect x="148" y="94" width="96" height="11" rx="5.5" fill="#E2E8F0" />

      <rect x="108" y="118" width="42" height="11" rx="5.5" fill="#1E3A8A" />
      <rect x="156" y="118" width="124" height="11" rx="5.5" fill="#E2E8F0" />

      <rect x="108" y="142" width="70" height="11" rx="5.5" fill="#5E92EC" />
      <rect x="184" y="142" width="104" height="11" rx="5.5" fill="#E2E8F0" />

      <rect x="88" y="166" width="40" height="11" rx="5.5" fill="#E2E8F0" />
      <rect x="134" y="166" width="132" height="11" rx="5.5" fill="#EAF2FF" />

      <rect x="108" y="190" width="80" height="11" rx="5.5" fill="#3B6FD8" />
      <rect x="194" y="190" width="62" height="11" rx="5.5" fill="#E2E8F0" />

      <rect x="88" y="212" width="30" height="11" rx="5.5" fill="#E2E8F0" />

      {/* Badge kurung kurawal */}
      <circle
        cx="346"
        cy="44"
        r="26"
        fill="#1E3A8A"
        stroke="#FFFFFF"
        strokeWidth="5"
      />
      <text
        x="346"
        y="52"
        textAnchor="middle"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="21"
        fontWeight="700"
        fill="#FFFFFF"
      >
        {'{ }'}
      </text>

      {/* Buku terbuka */}
      <ellipse cx="112" cy="298" rx="82" ry="10" fill="#1E293B" opacity="0.12" />
      <g filter="url(#softShadow)">
        <path
          d="M34 250 C58 238 92 238 112 247 L112 300 C92 291 58 291 34 302 Z"
          fill="#FFFFFF"
        />
        <path
          d="M112 247 C132 238 166 238 190 250 L190 302 C166 291 132 291 112 300 Z"
          fill="#EAF2FF"
        />
      </g>
      <line
        x1="112"
        y1="247"
        x2="112"
        y2="300"
        stroke="#3B6FD8"
        strokeWidth="4"
      />

      <rect x="46" y="258" width="50" height="6" rx="3" fill="#E2E8F0" />
      <rect x="46" y="270" width="42" height="6" rx="3" fill="#E2E8F0" />
      <rect x="46" y="282" width="34" height="6" rx="3" fill="#E2E8F0" />

      <rect x="124" y="258" width="50" height="6" rx="3" fill="#C7DAFB" />
      <rect x="124" y="270" width="40" height="6" rx="3" fill="#C7DAFB" />
      <rect x="124" y="282" width="26" height="6" rx="3" fill="#1E3A8A" />

      {/* Aksen kecil */}
      <circle cx="306" cy="268" r="9" fill="#1E3A8A" opacity="0.85" />
      <circle cx="330" cy="286" r="5" fill="#FFFFFF" opacity="0.55" />
    </svg>
  )
}
