/**
 * Restraint travel-journal illustration matching Tsuvira's Marine Ink,
 * Atlantic Blue, Glacier Mist, and Natural Sand visual identity.
 * Evokes comparing postcards, regional coastlines, and seasonal field notes
 * without generic clip-art or comic-book bubbles.
 */
export function TravelJournalIllustration() {
  return (
    <figure
      aria-label="Illustrated field notes comparing mountain, coastal, and historic destination cards"
      className="w-full max-w-[30rem] select-none"
    >
      <svg
        viewBox="0 0 480 310"
        fill="none"
        className="w-full h-auto"
        role="img"
        aria-hidden="true"
      >
        {/* Soft glacier sheet desk backdrop */}
        <rect
          x="16"
          y="24"
          width="448"
          height="262"
          rx="10"
          fill="#EDF2F4"
          stroke="#DCE6EB"
          strokeWidth="1.25"
        />

        {/* Latitude / longitude faint cartographic grid */}
        <path
          d="M54 64H426M54 114H426M54 164H426M54 214H426M110 42V256M210 42V256M310 42V256M410 42V256"
          stroke="#B9C9D2"
          strokeWidth="0.65"
          strokeOpacity="0.55"
        />

        {/* Open traveller field notebook on left */}
        <rect
          x="52"
          y="58"
          width="172"
          height="198"
          rx="6"
          fill="#FAFAF7"
          stroke="#1B3040"
          strokeWidth="1.4"
        />
        <path
          d="M68 88H146M68 104H188M68 120H168"
          stroke="#45677E"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Hand-sketched alpine & fjord contour inside notebook */}
        <path
          d="M68 176L94 146L116 164L142 138L174 176H68Z"
          fill="#DCE6EB"
          stroke="#1B3040"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M68 198C88 192 106 204 128 196C150 188 170 202 194 195"
          stroke="#45677E"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect
          x="68"
          y="218"
          width="74"
          height="14"
          rx="3"
          fill="#F5F3ED"
          stroke="#B7A889"
          strokeWidth="1"
        />

        {/* Overlapping coastline postcard on upper right */}
        <g transform="rotate(2.5 322 115)">
          <rect
            x="248"
            y="62"
            width="164"
            height="108"
            rx="5"
            fill="#FAFAF7"
            stroke="#1B3040"
            strokeWidth="1.35"
          />
          <rect x="260" y="74" width="140" height="60" rx="2" fill="#DCE6EB" />
          <path
            d="M260 120C286 105 314 108 338 98C362 88 380 100 400 112V134H260V120Z"
            fill="#45677E"
            fillOpacity="0.82"
          />
          <circle cx="364" cy="92" r="8" fill="#B7A889" />
          <path
            d="M262 148H332M262 158H308"
            stroke="#27343D"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>

        {/* Quiet route thread linking journal to destination card */}
        <path
          d="M196 154C230 156 244 188 286 198"
          stroke="#B7A889"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <circle cx="196" cy="154" r="4" fill="#1B3040" />
        <circle cx="286" cy="198" r="4.5" fill="#B7A889" stroke="#1B3040" strokeWidth="1.2" />

        {/* Small regional note slip on lower right */}
        <rect
          x="284"
          y="194"
          width="136"
          height="58"
          rx="4"
          fill="#FAFAF7"
          stroke="#45677E"
          strokeWidth="1.2"
        />
        <path
          d="M300 214H390M300 228H364"
          stroke="#27343D"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="394" cy="228" r="3" fill="#45677E" />
      </svg>
    </figure>
  );
}
