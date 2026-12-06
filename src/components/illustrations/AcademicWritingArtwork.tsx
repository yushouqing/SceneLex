export function AcademicWritingArtwork() {
  return (
    <g aria-hidden="true">
      {/* Warm university library & STEM research desk */}
      <rect x="0" y="0" width="1200" height="760" fill="#FFF7ED" />
      <rect x="0" y="246" width="1200" height="205" fill="#F8FAFC" />
      <rect x="0" y="451" width="1200" height="145" fill="#FFEDD5" fillOpacity="0.65" />
      <rect x="0" y="596" width="1200" height="164" fill="#E2E8F0" />
      <line x1="0" y1="246" x2="1200" y2="246" stroke="#FDBA74" strokeWidth="2.5" />
      <line x1="0" y1="596" x2="1200" y2="596" stroke="#1E293B" strokeWidth="2.5" />

      {/* 1. Thesis Statement Essay Header Card (75,80,280,155) */}
      <g>
        <rect x="80" y="84" width="270" height="146" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="96" y="102" width="150" height="14" rx="4" fill="#1E293B" />
        <rect x="96" y="128" width="236" height="34" rx="6" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.2" />
        <line x1="108" y1="145" x2="318" y2="145" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="96" y1="182" x2="322" y2="182" stroke="#94A3B8" strokeWidth="2.4" />
        <line x1="96" y1="202" x2="288" y2="202" stroke="#94A3B8" strokeWidth="2.4" />
      </g>

      {/* 2. Structured Outline Tree (380,80,225,155) */}
      <g>
        <rect x="386" y="84" width="214" height="146" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <text x="404" y="114" fontSize="14" fontWeight="800" fill="#EA580C">I.</text>
        <line x1="426" y1="109" x2="574" y2="109" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <text x="418" y="142" fontSize="13" fontWeight="700" fill="#64748B">A.</text>
        <line x1="442" y1="137" x2="562" y2="137" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <text x="418" y="168" fontSize="13" fontWeight="700" fill="#64748B">B.</text>
        <line x1="442" y1="163" x2="554" y2="163" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
        <text x="404" y="200" fontSize="14" fontWeight="800" fill="#EA580C">II.</text>
        <line x1="426" y1="195" x2="574" y2="195" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 3. In-Text Citation Card (630,80,245,155) */}
      <g>
        <rect x="636" y="84" width="234" height="146" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <text x="656" y="130" fontSize="34" fontWeight="900" fill="#EA580C">“ ”</text>
        <line x1="712" y1="116" x2="848" y2="116" stroke="#1E293B" strokeWidth="2.8" />
        <line x1="712" y1="138" x2="834" y2="138" stroke="#64748B" strokeWidth="2.4" />
        <rect x="656" y="166" width="194" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="753" y="189" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400E">(Chen, 2025, p. 42)</text>
      </g>

      {/* 4. Bibliography Reference Stack (900,80,235,155) */}
      <g>
        <rect x="906" y="84" width="224" height="146" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="906" y="84" width="224" height="30" rx="10" fill="#EA580C" stroke="#1E293B" strokeWidth="2.4" />
        <text x="1018" y="104" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">REFERENCES</text>
        {[134, 166, 198].map((y) => (
          <g key={y}>
            <line x1="922" y1={y} x2="1110" y2={y} stroke="#1E293B" strokeWidth="2.6" />
            <line x1="938" y1={y + 12} x2="1084" y2={y + 12} stroke="#94A3B8" strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* 5. Primary Source Archive Folio (75,265,215,165) */}
      <g>
        <rect x="84" y="274" width="198" height="148" rx="8" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="96" y="286" width="174" height="124" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
        <path d="M112 318 Q144 304 176 318 T248 314" fill="none" stroke="#92400E" strokeWidth="2.4" />
        <path d="M112 344 Q152 332 192 344 T244 342" fill="none" stroke="#92400E" strokeWidth="2.2" />
        <path d="M112 370 Q148 360 186 370 T232 368" fill="none" stroke="#92400E" strokeWidth="2.2" />
        <circle cx="240" cy="390" r="14" fill="#DC2626" stroke="#1E293B" strokeWidth="1.8" />
      </g>

      {/* 6. Scientific Hypothesis Board (315,265,235,165) */}
      <g>
        <rect x="322" y="274" width="220" height="148" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="340" y="294" width="72" height="34" rx="8" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
        <text x="376" y="316" textAnchor="middle" fontSize="14" fontWeight="800" fill="#EA580C">IF X</text>
        <path d="M418 311 H446" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <rect x="452" y="294" width="74" height="34" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
        <text x="489" y="316" textAnchor="middle" fontSize="14" fontWeight="800" fill="#16A34A">THEN Y</text>
        {/* Flask */}
        <polygon points="432,344 452,396 412,396" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="432" cy="378" r="5" fill="#0284C7" />
      </g>

      {/* 7. Laboratory Microscope (575,255,175,185) */}
      <g>
        <rect x="610" y="408" width="106" height="22" rx="8" fill="#334155" stroke="#1E293B" strokeWidth="2.4" />
        <path d="M686 408 C714 374 712 316 672 296" fill="none" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
        <g transform="rotate(24 656 322)">
          <rect x="642" y="274" width="28" height="84" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="646" y="264" width="20" height="14" rx="3" fill="#EA580C" stroke="#1E293B" strokeWidth="2" />
        </g>
        <rect x="614" y="376" width="70" height="10" rx="3" fill="#1E293B" />
      </g>

      {/* 8. Data Chart Panel (775,265,215,165) */}
      <g>
        <rect x="782" y="274" width="202" height="148" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="806" y1="398" x2="964" y2="398" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="806" y1="296" x2="806" y2="398" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="822" y="354" width="26" height="44" rx="4" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="862" y="328" width="26" height="70" rx="4" fill="#EA580C" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="902" y="306" width="26" height="92" rx="4" fill="#0D9488" stroke="#1E293B" strokeWidth="1.8" />
      </g>

      {/* 9. Academic Database Cylinder Stack (1010,265,128,165) */}
      <g>
        <ellipse cx="1074" cy="306" rx="44" ry="16" fill="#EA580C" stroke="#1E293B" strokeWidth="2.4" />
        <path d="M1030 306 V396 A44 16 0 0 0 1118 396 V306" fill="#FFEDD5" stroke="#1E293B" strokeWidth="2.4" />
        <path d="M1030 338 A44 16 0 0 0 1118 338" fill="none" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M1030 368 A44 16 0 0 0 1118 368" fill="none" stroke="#1E293B" strokeWidth="2.2" />
      </g>

      {/* 10. Rough Draft Marked Page (75,465,325,112) */}
      <g>
        <rect x="84" y="472" width="308" height="98" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="106" y1="500" x2="366" y2="500" stroke="#94A3B8" strokeWidth="2.6" />
        <line x1="106" y1="524" x2="348" y2="524" stroke="#94A3B8" strokeWidth="2.6" />
        <line x1="106" y1="548" x2="296" y2="548" stroke="#94A3B8" strokeWidth="2.6" />
        {/* Red editing marks */}
        <ellipse cx="222" cy="500" rx="34" ry="12" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <line x1="274" y1="524" x2="334" y2="524" stroke="#DC2626" strokeWidth="3" />
      </g>

      {/* 11. Grading Rubric Matrix (430,465,330,112) */}
      <g>
        <rect x="438" y="472" width="314" height="98" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="438" y="472" width="314" height="28" rx="10" fill="#1E293B" />
        {[518, 596, 674].map((x) => (
          <line key={x} x1={x} y1="500" x2={x} y2="570" stroke="#CBD5E1" strokeWidth="1.6" />
        ))}
        <line x1="438" y1="534" x2="752" y2="534" stroke="#CBD5E1" strokeWidth="1.6" />
        <rect x="682" y="506" width="60" height="22" rx="4" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
        <text x="712" y="522" textAnchor="middle" fontSize="13" fontWeight="800" fill="#16A34A">A+</text>
      </g>

      {/* 12. Renewable Energy Solar + Wind Mini-Model (790,465,345,112) */}
      <g>
        <rect x="798" y="472" width="330" height="98" rx="10" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.4" />
        {/* Solar panel */}
        <polygon points="828,554 854,496 958,496 934,554" fill="#1E3A8A" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="842" y1="525" x2="946" y2="525" stroke="#38BDF8" strokeWidth="1.6" />
        <line x1="892" y1="496" x2="868" y2="554" stroke="#38BDF8" strokeWidth="1.6" />
        {/* Wind turbine */}
        <line x1="1044" y1="510" x2="1044" y2="562" stroke="#1E293B" strokeWidth="4" />
        <circle cx="1044" cy="510" r="6" fill="#EA580C" stroke="#1E293B" strokeWidth="2" />
        <line x1="1044" y1="510" x2="1044" y2="480" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="1044" y1="510" x2="1072" y2="524" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="1044" y1="510" x2="1016" y2="524" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Action Vignette Dock (A-D) at y=615 */}
      {[
        { x: 75, accent: '#EA580C' },
        { x: 345, accent: '#0D9488' },
        { x: 615, accent: '#2563EB' },
        { x: 885, accent: '#16A34A' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="615" width={idx === 3 ? 250 : 245} height="105" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 14} y="632" width="70" height="70" rx="12" fill="#FFEDD5" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <text x={c.x + 49} y="678" textAnchor="middle" fontSize="28" fontWeight="900" fill="#EA580C">“”</text>}
          {idx === 1 && <path d={`M${c.x + 30} 662 H${c.x + 68} M${c.x + 56} 652 L${c.x + 68} 662 L${c.x + 56} 672`} fill="none" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />}
          {idx === 2 && <path d={`M${c.x + 28} 682 L${c.x + 44} 662 L${c.x + 54} 672 L${c.x + 70} 648`} fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />}
          {idx === 3 && <path d={`M${c.x + 34} 668 L${c.x + 46} 680 L${c.x + 68} 654`} fill="none" stroke="#16A34A" strokeWidth="3.8" strokeLinecap="round" />}
          <rect x={c.x + 98} y="652" width="128" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 98} y="674" width="94" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
