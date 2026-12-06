export function AirportTravelArtwork() {
  return (
    <g aria-hidden="true">
      {/* Upper bright airport terminal concourse + lower coastal road & rental car deck */}
      <rect x="0" y="0" width="1200" height="335" fill="#F5F3FF" />
      {/* Panoramic runway glass window strip */}
      <rect x="0" y="0" width="1200" height="105" fill="#DBEAFE" />
      <line x1="0" y1="105" x2="1200" y2="105" stroke="#94A3B8" strokeWidth="2" />
      {/* Stylized jetliner silhouette outside */}
      <path d="M510 42 H588 L612 52 H502 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
      <polygon points="508,42 496,24 522,42" fill="#7C3AED" />
      {/* Lower rental car lot deck */}
      <rect x="0" y="335" width="1200" height="230" fill="#E2E8F0" />
      <rect x="0" y="565" width="1200" height="195" fill="#EDE9FE" />
      <line x1="0" y1="335" x2="1200" y2="335" stroke="#1E293B" strokeWidth="2.6" />
      <line x1="0" y1="565" x2="1200" y2="565" stroke="#1E293B" strokeWidth="2.6" />

      {/* 1. Boarding Pass (65,75,215,125) */}
      <g>
        <rect x="72" y="84" width="202" height="108" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="72" y="84" width="202" height="28" rx="10" fill="#7C3AED" stroke="#1E293B" strokeWidth="2.5" />
        <text x="90" y="138" fontSize="20" fontWeight="800" fill="#1E293B">SFO → NRT</text>
        <line x1="90" y1="154" x2="210" y2="154" stroke="#94A3B8" strokeWidth="2.2" />
        <line x1="226" y1="114" x2="226" y2="188" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="236" y="128" width="28" height="46" rx="3" fill="#1E293B" />
      </g>

      {/* 6. Customs Declaration Form (65,225,215,95) */}
      <g>
        <rect x="72" y="230" width="202" height="86" rx="8" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.2" />
        <rect x="84" y="242" width="178" height="14" rx="3" fill="#0F766E" />
        <rect x="86" y="266" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M89 274 L93 278 L100 269" fill="none" stroke="#16A34A" strokeWidth="2.4" />
        <line x1="112" y1="274" x2="254" y2="274" stroke="#64748B" strokeWidth="2.2" />
        <line x1="86" y1="296" x2="226" y2="296" stroke="#94A3B8" strokeWidth="2" />
      </g>

      {/* 2. Security Checkpoint Scanner Arch & Tray Belt (310,75,235,175) */}
      <g>
        <rect x="322" y="84" width="96" height="158" rx="8" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="340" y="102" width="60" height="140" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
        <circle cx="370" cy="94" r="5" fill="#16A34A" />
        {/* X-ray conveyor tunnel */}
        <rect x="428" y="138" width="108" height="72" rx="8" fill="#475569" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="444" y="152" width="76" height="44" rx="4" fill="#0F172A" />
        <rect x="426" y="210" width="112" height="22" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
      </g>

      {/* 3. Carry-on Rolling Suitcase (575,95,115,165) */}
      <g>
        <path d="M614 102 H650 V142 H614 Z" fill="none" stroke="#475569" strokeWidth="4" />
        <rect x="590" y="138" width="84" height="106" rx="12" fill="#0D9488" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="606" y1="154" x2="606" y2="228" stroke="#CCFBF1" strokeWidth="3" strokeLinecap="round" />
        <line x1="632" y1="154" x2="632" y2="228" stroke="#CCFBF1" strokeWidth="3" strokeLinecap="round" />
        <line x1="658" y1="154" x2="658" y2="228" stroke="#CCFBF1" strokeWidth="3" strokeLinecap="round" />
        <circle cx="606" cy="252" r="7" fill="#1E293B" />
        <circle cx="658" cy="252" r="7" fill="#1E293B" />
      </g>

      {/* 4. Departure Gate Desk & Flight Board (715,70,215,175) */}
      <g>
        <rect x="726" y="78" width="194" height="86" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <text x="744" y="114" fontSize="22" fontWeight="800" fill="#FBBF24">GATE C4</text>
        <rect x="744" y="128" width="142" height="14" rx="3" fill="#22C55E" />
        {/* Gate counter */}
        <rect x="734" y="176" width="178" height="64" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="734" y="176" width="178" height="16" rx="4" fill="#7C3AED" stroke="#1E293B" strokeWidth="2" />
      </g>

      {/* 5. Baggage Claim Carousel (955,80,185,170) */}
      <g>
        <ellipse cx="1048" cy="206" rx="84" ry="34" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="1048" cy="206" rx="48" ry="16" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
        {/* Suitcases moving on carousel */}
        <rect x="980" y="168" width="44" height="34" rx="6" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        <rect x="1064" y="158" width="48" height="36" rx="6" fill="#2563EB" stroke="#1E293B" strokeWidth="2" />
        <rect x="1014" y="96" width="68" height="34" rx="6" fill="#1E293B" />
        <text x="1048" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FDE047">BELT 3</text>
      </g>

      {/* Car Front / Side Showcase (7. Windshield + 8. Side-view Mirror) */}
      <g>
        {/* Sedan cabin */}
        <path d="M90 486 L128 386 H312 L346 486 Z" fill="#7C3AED" stroke="#1E293B" strokeWidth="2.6" />
        {/* 7. Windshield (115,375,210,100) */}
        <polygon points="140,396 300,396 318,468 122,468" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="158" y1="454" x2="212" y2="424" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="230" y1="454" x2="284" y2="424" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        {/* Hood & bumper */}
        <rect x="86" y="482" width="268" height="44" rx="10" fill="#6D28D9" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="122" cy="504" r="10" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
        <circle cx="318" cy="504" r="10" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
        {/* 8. Side-view Mirror (340,395,95,85) */}
        <line x1="342" y1="454" x2="366" y2="444" stroke="#1E293B" strokeWidth="5" />
        <rect x="364" y="420" width="56" height="42" rx="14" fill="#7C3AED" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="372" y="428" width="40" height="26" rx="8" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.6" />
      </g>

      {/* 9. Open Car Trunk (475,360,235,170) */}
      <g>
        <path d="M512 418 L540 366 H660 L688 418" fill="#DDD6FE" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="492" y="418" width="204" height="106" rx="12" fill="#4F46E5" stroke="#1E293B" strokeWidth="2.6" />
        <rect x="514" y="432" width="160" height="58" rx="6" fill="#1E293B" />
        <rect x="530" y="446" width="54" height="36" rx="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="596" y="450" width="64" height="32" rx="5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="504" y="498" width="38" height="14" rx="3" fill="#DC2626" />
        <rect x="646" y="498" width="38" height="14" rx="3" fill="#DC2626" />
      </g>

      {/* 10. Spare Tire (735,380,130,140) */}
      <g>
        <circle cx="800" cy="450" r="54" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="800" cy="450" r="30" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="800" cy="450" r="10" fill="#64748B" />
        {[0, 72, 144, 216, 288].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={Number((800 + Math.cos(rad) * 19).toFixed(2))}
              cy={Number((450 + Math.sin(rad) * 19).toFixed(2))}
              r="3.5"
              fill="#1E293B"
            />
          );
        })}
      </g>

      {/* 11. Jumper Cables (885,380,130,140) */}
      <g>
        <path d="M908 486 C908 416 992 416 992 486" fill="none" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
        <path d="M922 496 C922 434 978 434 978 496" fill="none" stroke="#1E293B" strokeWidth="8" strokeLinecap="round" />
        <rect x="898" y="482" width="20" height="26" rx="4" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
        <rect x="982" y="482" width="20" height="26" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
      </g>

      {/* 12. Yield Sign (1035,380,110,140) */}
      <g>
        <line x1="1090" y1="472" x2="1090" y2="526" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
        <polygon points="1044,394 1136,394 1090,480" fill="#FFFFFF" stroke="#DC2626" strokeWidth="9" strokeLinejoin="round" />
        <text x="1090" y="426" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">YIELD</text>
      </g>

      {/* Action Vignette Dock (A-D) at y=590 */}
      {[
        { x: 65, accent: '#7C3AED' },
        { x: 340, accent: '#0284C7' },
        { x: 615, accent: '#0D9488' },
        { x: 890, accent: '#D97706' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="590" width="245" height="95" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 12} y="604" width="66" height="66" rx="12" fill="#EDE9FE" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <rect x={c.x + 28} y="616" width="34" height="44" rx="5" fill="#7C3AED" stroke="#1E293B" strokeWidth="2" />}
          {idx === 1 && <path d={`M${c.x + 26} 656 V624 H${c.x + 64} V656`} fill="none" stroke="#1E293B" strokeWidth="3.5" />}
          {idx === 2 && <path d={`M${c.x + 24} 644 L${c.x + 66} 628 L${c.x + 48} 654 Z`} fill="#0D9488" stroke="#1E293B" strokeWidth="2" />}
          {idx === 3 && <circle cx={c.x + 45} cy="637" r="16" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.2" />}
          <rect x={c.x + 92} y="622" width="132" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 92} y="644" width="98" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
