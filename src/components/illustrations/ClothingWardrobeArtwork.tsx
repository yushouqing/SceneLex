export function ClothingWardrobeArtwork() {
  return (
    <g aria-hidden="true">
      {/* Boutique closet & laundry studio background */}
      <rect x="0" y="0" width="1200" height="760" fill="#F4F8FB" />
      {/* Closet wood interior left */}
      <rect x="52" y="58" width="790" height="495" rx="14" fill="#FAF6F0" stroke="#1E293B" strokeWidth="2.6" />
      {/* Hanging brass rod */}
      <rect x="64" y="88" width="766" height="10" rx="5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
      {/* Shoe & detail lower shelf */}
      <rect x="64" y="376" width="766" height="14" fill="#D4A373" stroke="#1E293B" strokeWidth="2" />
      {/* Laundry alcove right */}
      <rect x="858" y="58" width="298" height="495" rx="14" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.6" />
      <rect x="868" y="294" width="278" height="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
      {/* Bottom action studio floor */}
      <rect x="0" y="568" width="1200" height="192" fill="#E2E8F0" />
      <line x1="0" y1="568" x2="1200" y2="568" stroke="#1E293B" strokeWidth="2.5" />

      {/* 1. Tailored Navy Blazer (75,95,145,215) */}
      <g>
        <path d="M148 88 Q148 104 134 114 L106 124 L82 220 L108 228 L116 172 L114 302 L182 302 L180 172 L188 228 L214 220 L190 124 L162 114 Q148 104 148 88 Z" fill="#1E3A8A" stroke="#1E293B" strokeWidth="2.5" />
        <polygon points="134,114 148,176 162,114" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="148" cy="198" r="4" fill="#FBBF24" />
        <circle cx="148" cy="224" r="4" fill="#FBBF24" />
      </g>

      {/* 2. Knit Cardigan (240,95,140,210) */}
      <g>
        <path d="M310 88 L286 112 L262 124 L244 228 L268 232 L278 176 L276 298 L344 298 L342 176 L352 232 L376 228 L358 124 L334 112 Z" fill="#D97706" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="310" y1="112" x2="310" y2="298" stroke="#1E293B" strokeWidth="2.2" />
        {[155, 185, 215, 245].map((y) => (
          <circle key={y} cx="318" cy={y} r="3.5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.2" />
        ))}
      </g>

      {/* 3. Trench Coat (400,85,155,265) */}
      <g>
        <path d="M478 88 L452 110 L424 124 L404 242 L430 248 L438 182 L428 344 L528 344 L518 182 L526 248 L552 242 L532 124 L504 110 Z" fill="#D6C0A1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="434" y="218" width="88" height="14" rx="4" fill="#B08968" stroke="#1E293B" strokeWidth="2" />
        <rect x="470" y="216" width="16" height="18" rx="2" fill="#1E293B" />
        <line x1="478" y1="138" x2="478" y2="344" stroke="#78350F" strokeWidth="1.8" />
      </g>

      {/* 4. Denim Jeans (575,105,130,245) */}
      <g>
        <rect x="594" y="108" width="92" height="14" rx="4" fill="#475569" stroke="#1E293B" strokeWidth="2" />
        <path d="M598 122 H682 L690 344 H650 L640 206 L630 344 H590 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="640" y1="122" x2="640" y2="174" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3 3" />
        <path d="M600 148 Q616 148 618 130 M680 148 Q664 148 662 130" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
      </g>

      {/* 5. Silk Scarf (725,105,105,195) */}
      <g>
        <path d="M776 92 C742 122 738 220 752 292 L780 282 C770 218 776 156 792 142 C806 164 812 222 802 292 L826 286 C836 218 824 128 776 92 Z" fill="#0EA5E9" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="764" cy="212" r="7" fill="#FEF08A" />
        <circle cx="810" cy="236" r="7" fill="#FEF08A" />
        <circle cx="786" cy="148" r="6" fill="#FFFFFF" />
      </g>

      {/* 6. Sneakers (85,410,170,95) */}
      <g>
        <path d="M98 468 Q112 432 144 432 L176 452 Q216 454 242 476 L242 492 H96 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="96" y="484" width="146" height="12" rx="5" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
        <path d="M138 446 L156 454 M150 452 L168 460" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 7. Leather Loafers (280,410,165,95) */}
      <g>
        <path d="M296 462 Q314 436 350 442 L386 456 Q420 460 434 480 L434 494 H296 Z" fill="#92400E" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="342" y="448" width="28" height="10" rx="3" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.6" />
        <rect x="296" y="486" width="138" height="10" rx="3" fill="#451A03" />
      </g>

      {/* 8. Crisp Shirt Collar Close-Up Badge (475,395,135,105) */}
      <g>
        <rect x="480" y="402" width="124" height="96" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        <polygon points="502,418 542,436 520,464" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2" />
        <polygon points="582,418 542,436 564,464" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2" />
        <line x1="542" y1="436" x2="542" y2="492" stroke="#1E293B" strokeWidth="2" />
        <circle cx="542" cy="458" r="3.5" fill="#0284C7" />
        <circle cx="542" cy="478" r="3.5" fill="#0284C7" />
      </g>

      {/* 9. Metal Zipper Close-Up (635,395,110,105) */}
      <g>
        <rect x="642" y="402" width="96" height="96" rx="12" fill="#F1F5F9" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="690" y1="414" x2="690" y2="488" stroke="#64748B" strokeWidth="5" strokeDasharray="5 5" />
        <rect x="681" y="438" width="18" height="22" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        <rect x="686" y="458" width="8" height="18" rx="3" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.6" />
      </g>

      {/* 10. Laundry Detergent Bottle (870,120,115,165) */}
      <g>
        <rect x="908" y="126" width="38" height="22" rx="5" fill="#DC2626" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M894 148 H962 Q976 148 976 168 V276 Q976 286 962 286 H894 Q882 286 882 272 V168 Q882 148 894 148 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="896" y="184" width="64" height="62" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="928" cy="215" r="16" fill="#38BDF8" />
      </g>

      {/* 11. Steam Iron (1010,160,140,120) */}
      <g>
        <path d="M1020 264 L1052 212 H1128 Q1142 212 1142 232 V264 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M1066 212 Q1084 186 1126 196 L1132 212" fill="none" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
        <rect x="1020" y="264" width="122" height="10" rx="3" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        {/* Steam puffs */}
        <path d="M1022 204 Q1016 190 1024 180 M1038 198 Q1034 186 1042 176" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 12. Front-Load Washing Machine (870,325,270,205) */}
      <g>
        <rect x="888" y="330" width="234" height="202" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
        <rect x="888" y="330" width="234" height="42" rx="12" fill="#F1F5F9" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="1005" cy="351" r="10" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
        <rect x="912" y="343" width="46" height="16" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="1078" cy="351" r="5" fill="#16A34A" />
        {/* Glass drum */}
        <circle cx="1005" cy="448" r="62" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.6" />
        <circle cx="1005" cy="448" r="46" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M962 454 Q986 436 1008 454 T1048 452 A46 46 0 0 1 962 454 Z" fill="#0EA5E9" fillOpacity="0.6" />
      </g>

      {/* Action Vignette Dock (A-D) at y=590 */}
      {[
        { x: 65, accent: '#0284C7' },
        { x: 340, accent: '#D97706' },
        { x: 615, accent: '#0D9488' },
        { x: 890, accent: '#7C3AED' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="590" width="245" height="95" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 12} y="604" width="66" height="66" rx="12" fill="#E0F2FE" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <path d={`M${c.x + 45} 618 L${c.x + 26} 642 H${c.x + 64} Z`} fill="none" stroke="#1E293B" strokeWidth="2.5" />}
          {idx === 1 && (
            <g>
              <circle cx={c.x + 36} cy="637" r="12" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
              <circle cx={c.x + 54} cy="637" r="12" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            </g>
          )}
          {idx === 2 && (
            <g>
              <rect x={c.x + 24} y="624" width="18" height="26" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
              <rect x={c.x + 48} y="624" width="18" height="26" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            </g>
          )}
          {idx === 3 && (
            <g>
              <line x1={c.x + 24} y1="650" x2={c.x + 66} y2="626" stroke="#1E293B" strokeWidth="2.5" strokeDasharray="4 3" />
              <circle cx={c.x + 36} cy="642" r="6" fill="none" stroke="#7C3AED" strokeWidth="2.4" />
            </g>
          )}
          <rect x={c.x + 92} y="622" width="132" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 92} y="644" width="98" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
