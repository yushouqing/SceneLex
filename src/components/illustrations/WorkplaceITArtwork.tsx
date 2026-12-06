export function WorkplaceITArtwork() {
  return (
    <g aria-hidden="true">
      {/* Crisp tech office studio wall & oak standing desk */}
      <rect x="0" y="0" width="1200" height="760" fill="#FFF1F2" />
      <rect x="0" y="0" width="1200" height="360" fill="#F8FAFC" />
      {/* Desk surface */}
      <rect x="42" y="346" width="1116" height="244" rx="14" fill="#E6CCB2" stroke="#1E293B" strokeWidth="2.6" />
      <rect x="56" y="360" width="1088" height="216" rx="8" fill="#F0DCC6" />
      {/* Floor action band */}
      <rect x="0" y="596" width="1200" height="164" fill="#E2E8F0" />
      <line x1="0" y1="596" x2="1200" y2="596" stroke="#1E293B" strokeWidth="2.6" />

      {/* 7. Kanban Project Board on Left Wall (70,75,245,155) */}
      <g>
        <rect x="74" y="80" width="238" height="148" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        {[88, 162, 236].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="94" width="64" height="120" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x={x + 6} y="102" width="52" height="24" rx="4" fill={idx === 0 ? '#FECDD3' : idx === 1 ? '#FEF08A' : '#BBF7D0'} stroke="#1E293B" strokeWidth="1.4" />
            <rect x={x + 6} y="134" width="52" height="24" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            {idx === 2 && <rect x={x + 6} y="166" width="52" height="24" rx="4" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1.4" />}
          </g>
        ))}
      </g>

      {/* 2. Webcam perched on monitor (455,72,90,55) */}
      <g>
        <rect x="466" y="80" width="68" height="36" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        <circle cx="500" cy="98" r="12" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
        <circle cx="500" cy="98" r="5" fill="#38BDF8" />
        <circle cx="522" cy="90" r="3" fill="#22C55E" />
      </g>

      {/* 1. Wide Computer Monitor (345,120,295,210) */}
      <g>
        <rect x="352" y="122" width="282" height="178" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.8" />
        <rect x="366" y="136" width="254" height="150" rx="6" fill="#0F172A" />
        {/* Code & dashboard panes */}
        <rect x="378" y="148" width="110" height="124" rx="5" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
        <line x1="390" y1="168" x2="462" y2="168" stroke="#FB7185" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="390" y1="188" x2="474" y2="188" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <line x1="390" y1="208" x2="448" y2="208" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        <line x1="390" y1="228" x2="466" y2="228" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        <rect x="500" y="148" width="108" height="60" rx="5" fill="#E11D48" fillOpacity="0.2" stroke="#FB7185" strokeWidth="1.6" />
        <path d="M512 194 L536 174 L562 184 L596 158" fill="none" stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
        <rect x="500" y="218" width="108" height="54" rx="5" fill="#14B8A6" fillOpacity="0.2" stroke="#2DD4BF" strokeWidth="1.6" />
        {/* Stand */}
        <rect x="478" y="300" width="30" height="32" fill="#64748B" stroke="#1E293B" strokeWidth="2.2" />
        <rect x="438" y="328" width="110" height="12" rx="5" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.2" />
      </g>

      {/* 6. Shared Spreadsheet Screen on Right Wall (860,85,265,150) */}
      <g>
        <rect x="866" y="88" width="254" height="142" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="866" y="88" width="254" height="28" rx="10" fill="#16A34A" stroke="#1E293B" strokeWidth="2.4" />
        {[140, 166, 192, 214].map((y) => (
          <line key={y} x1="876" y1={y} x2="1110" y2={y} stroke="#CBD5E1" strokeWidth="1.5" />
        ))}
        {[934, 996, 1054].map((x) => (
          <line key={x} x1={x} y1="118" x2={x} y2="222" stroke="#CBD5E1" strokeWidth="1.5" />
        ))}
        <rect x="938" y="144" width="54" height="18" rx="2" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      </g>

      {/* 3. USB-C Docking Station (110,255,200,110) */}
      <g>
        <rect x="122" y="282" width="176" height="62" rx="10" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="138" y="304" width="26" height="14" rx="3" fill="#0F172A" />
        <rect x="174" y="304" width="26" height="14" rx="3" fill="#0F172A" />
        <rect x="210" y="304" width="38" height="14" rx="3" fill="#E11D48" />
        <circle cx="272" cy="311" r="5" fill="#22C55E" />
        <path d="M298 312 Q328 312 346 276" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 5. Noise-Canceling Headset on Stand (665,235,165,155) */}
      <g>
        <path d="M694 334 V296 A54 54 0 0 1 802 296 V334" fill="none" stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
        <path d="M694 334 V296 A54 54 0 0 1 802 296 V334" fill="none" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
        <rect x="680" y="324" width="26" height="54" rx="12" fill="#1E293B" />
        <rect x="790" y="324" width="26" height="54" rx="12" fill="#1E293B" />
        {/* Boom mic */}
        <path d="M700 364 Q726 382 756 374" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="758" cy="374" r="5" fill="#E11D48" />
      </g>

      {/* 4. Mechanical Keyboard (345,375,265,95) */}
      <g>
        <rect x="352" y="382" width="252" height="82" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        {[394, 414, 434].map((y) => (
          <g key={y}>
            {[364, 392, 420, 448, 476, 504, 532, 560].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="22" height="14" rx="3" fill={x === 560 && y === 434 ? '#E11D48' : '#E2E8F0'} />
            ))}
          </g>
        ))}
        <rect x="424" y="450" width="108" height="10" rx="3" fill="#CBD5E1" />
      </g>

      {/* 8. Server Rack Tower (865,260,135,225) */}
      <g>
        <rect x="876" y="268" width="114" height="210" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
        {[284, 326, 368, 410].map((y) => (
          <g key={y}>
            <rect x="888" y={y} width="90" height="30" rx="4" fill="#334155" stroke="#475569" strokeWidth="1.5" />
            <circle cx="904" cy={y + 15} r="4" fill="#22C55E" />
            <circle cx="918" cy={y + 15} r="4" fill="#38BDF8" />
            <line x1="936" y1={y + 15} x2="968" y2={y + 15} stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* 9. IT Support Ticket Card (1018,260,122,225) */}
      <g>
        <rect x="1024" y="274" width="110" height="198" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="1024" y="274" width="110" height="32" rx="10" fill="#E11D48" stroke="#1E293B" strokeWidth="2.2" />
        <text x="1079" y="296" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">IT #409</text>
        <circle cx="1079" cy="346" r="22" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
        <path d="M1070 356 L1088 336" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        <line x1="1040" y1="392" x2="1118" y2="392" stroke="#1E293B" strokeWidth="2.6" />
        <line x1="1040" y1="414" x2="1106" y2="414" stroke="#94A3B8" strokeWidth="2.2" />
        <rect x="1044" y="436" width="70" height="22" rx="11" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.6" />
      </g>

      {/* 10. Access Keycard (75,410,185,130) */}
      <g>
        <rect x="86" y="424" width="164" height="104" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="86" y="424" width="164" height="26" rx="12" fill="#1E293B" />
        <rect x="104" y="464" width="38" height="32" rx="6" fill="#FBBF24" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M164 472 Q178 480 164 488 M174 466 Q192 480 174 494" fill="none" stroke="#E11D48" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="104" y1="510" x2="226" y2="510" stroke="#94A3B8" strokeWidth="2.5" />
      </g>

      {/* 11. Deadline Desk Calendar (645,415,195,125) */}
      <g>
        <rect x="656" y="422" width="174" height="112" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="656" y="422" width="174" height="30" rx="10" fill="#E11D48" stroke="#1E293B" strokeWidth="2.4" />
        <text x="743" y="443" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">DUE FRI</text>
        <text x="743" y="502" textAnchor="middle" fontSize="34" fontWeight="900" fill="#1E293B">15</text>
        <circle cx="798" cy="488" r="14" fill="none" stroke="#E11D48" strokeWidth="3" />
      </g>

      {/* 12. Ergonomic Chair Cushion Top Bar (280,490,330,85) */}
      <g>
        <rect x="298" y="498" width="294" height="72" rx="22" fill="#334155" stroke="#1E293B" strokeWidth="2.6" />
        <rect x="334" y="510" width="222" height="48" rx="14" fill="#475569" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="364" y1="534" x2="526" y2="534" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Action Vignette Dock (A-D) at y=615 */}
      {[
        { x: 75, accent: '#E11D48' },
        { x: 345, accent: '#0284C7' },
        { x: 615, accent: '#D97706' },
        { x: 885, accent: '#16A34A' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="615" width={idx === 3 ? 250 : 245} height="105" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 14} y="632" width="70" height="70" rx="12" fill="#FFE4E6" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <rect x={c.x + 28} y="648" width="42" height="30" rx="4" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2.5" />}
          {idx === 1 && <circle cx={c.x + 49} cy="667" r="16" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 4" />}
          {idx === 2 && <rect x={c.x + 30} y="648" width="38" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />}
          {idx === 3 && <path d={`M${c.x + 30} 676 Q${c.x + 30} 656 ${c.x + 46} 656 Q${c.x + 56} 646 ${c.x + 68} 658 Q${c.x + 76} 662 ${c.x + 70} 676 Z`} fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />}
          <rect x={c.x + 98} y="652" width="128" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 98} y="674" width="94" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
