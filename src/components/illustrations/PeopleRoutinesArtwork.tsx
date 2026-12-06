export function PeopleRoutinesArtwork() {
  return (
    <g aria-hidden="true">
      {/* Warm home-life gallery backdrop */}
      <rect x="0" y="0" width="1200" height="760" fill="#F5F7F2" />
      {/* Upper shelf band */}
      <rect x="0" y="248" width="1200" height="22" fill="#D4A373" stroke="#1E293B" strokeWidth="2.5" />
      {/* Portrait gallery wall band */}
      <rect x="0" y="270" width="1200" height="290" fill="#ECFDF5" />
      {/* Bottom action studio band */}
      <rect x="0" y="560" width="1200" height="200" fill="#E6E1D6" />
      <line x1="0" y1="560" x2="1200" y2="560" stroke="#1E293B" strokeWidth="2.5" />

      {/* 1. Alarm Clock (65,95,150,125) */}
      <g>
        <circle cx="102" cy="116" r="18" fill="#16A34A" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="178" cy="116" r="18" fill="#16A34A" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="140" cy="162" r="48" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
        <circle cx="140" cy="162" r="39" fill="#F8FAFC" stroke="#16A34A" strokeWidth="1.8" />
        <line x1="140" y1="162" x2="140" y2="136" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="140" y1="162" x2="162" y2="170" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="110" y1="204" x2="100" y2="220" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <line x1="170" y1="204" x2="180" y2="220" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 2. Extended Family Photo Frame (245,75,205,155) */}
      <g>
        <rect x="252" y="80" width="192" height="145" rx="8" fill="#92400E" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="266" y="94" width="164" height="117" rx="3" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.8" />
        {/* 4 smiling family silhouettes */}
        {[
          { cx: 295, cy: 138, r: 15, shirt: '#16A34A' },
          { cx: 332, cy: 132, r: 17, shirt: '#0284C7' },
          { cx: 368, cy: 134, r: 16, shirt: '#EA580C' },
          { cx: 402, cy: 146, r: 13, shirt: '#D97706' },
        ].map((p) => (
          <g key={p.cx}>
            <circle cx={p.cx} cy={p.cy} r={p.r} fill="#FDE68A" stroke="#1E293B" strokeWidth="2" />
            <path d={`M${p.cx - 18} 211 Q${p.cx} ${p.cy + 20} ${p.cx + 18} 211 Z`} fill={p.shirt} stroke="#1E293B" strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* 3. Passport (485,90,130,140) */}
      <g>
        <rect x="498" y="96" width="104" height="130" rx="8" fill="#1E3A8A" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="506" y="104" width="88" height="114" rx="4" fill="none" stroke="#FBBF24" strokeWidth="1.5" />
        <circle cx="550" cy="156" r="22" fill="none" stroke="#FBBF24" strokeWidth="2" />
        <ellipse cx="550" cy="156" rx="10" ry="22" fill="none" stroke="#FBBF24" strokeWidth="1.5" />
        <line x1="528" y1="156" x2="572" y2="156" stroke="#FBBF24" strokeWidth="1.5" />
        <line x1="525" y1="120" x2="575" y2="120" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="532" y1="196" x2="568" y2="196" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 4. Birth Certificate (645,90,175,140) */}
      <g>
        <rect x="650" y="96" width="165" height="128" rx="6" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="660" y="106" width="145" height="108" rx="3" fill="none" stroke="#D97706" strokeWidth="1.6" strokeDasharray="4 2" />
        <line x1="684" y1="126" x2="780" y2="126" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="676" y1="148" x2="764" y2="148" stroke="#94A3B8" strokeWidth="2" />
        <line x1="676" y1="166" x2="746" y2="166" stroke="#94A3B8" strokeWidth="2" />
        {/* Official gold seal & ribbon */}
        <circle cx="778" cy="186" r="16" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        <polygon points="770,198 764,218 776,210" fill="#DC2626" stroke="#1E293B" strokeWidth="1.4" />
        <polygon points="786,198 792,218 780,210" fill="#DC2626" stroke="#1E293B" strokeWidth="1.4" />
      </g>

      {/* 5. Backpack (855,80,145,155) */}
      <g>
        <path d="M905 94 Q928 74 951 94" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <rect x="868" y="96" width="120" height="136" rx="28" fill="#16A34A" stroke="#1E293B" strokeWidth="2.6" />
        <rect x="886" y="156" width="84" height="62" rx="12" fill="#15803D" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="896" y1="170" x2="960" y2="170" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
        <rect x="920" y="114" width="16" height="22" rx="4" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.8" />
      </g>

      {/* 6. Eyeglasses (1020,110,125,95) */}
      <g>
        <rect x="1028" y="138" width="44" height="32" rx="10" fill="#E0F2FE" fillOpacity="0.8" stroke="#1E293B" strokeWidth="3.5" />
        <rect x="1092" y="138" width="44" height="32" rx="10" fill="#E0F2FE" fillOpacity="0.8" stroke="#1E293B" strokeWidth="3.5" />
        <path d="M1072 152 Q1082 144 1092 152" fill="none" stroke="#1E293B" strokeWidth="3.5" />
        <line x1="1028" y1="146" x2="1018" y2="138" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="1136" y1="146" x2="1146" y2="138" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 7-12. Expressive Feelings & Appearance Portrait Cards (y=330, h=175) */}
      {[
        { x: 70, w: 165, bg: '#DCFCE7', shirt: '#16A34A', mood: 'confident' },
        { x: 255, w: 165, bg: '#E2E8F0', shirt: '#64748B', mood: 'exhausted' },
        { x: 440, w: 165, bg: '#E0F2FE', shirt: '#0284C7', mood: 'relieved' },
        { x: 625, w: 165, bg: '#FEF3C7', shirt: '#D97706', mood: 'anxious' },
        { x: 810, w: 165, bg: '#FCE7F3', shirt: '#DB2777', mood: 'proud' },
        { x: 995, w: 145, bg: '#EDE9FE', shirt: '#7C3AED', mood: 'curly' },
      ].map((p) => {
        const cx = p.x + p.w / 2;
        return (
          <g key={p.x}>
            <rect x={p.x} y="330" width={p.w} height="175" rx="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x={p.x + 10} y="340" width={p.w - 20} height="155" rx="10" fill={p.bg} />
            {/* Shoulders */}
            <path d={`M${cx - 42} 495 Q${cx} 448 ${cx + 42} 495 Z`} fill={p.shirt} stroke="#1E293B" strokeWidth="2.2" />
            {/* Curly hair crown for #12 */}
            {p.mood === 'curly' && (
              <g fill="#451A03" stroke="#1E293B" strokeWidth="2">
                <circle cx={cx - 26} cy="402" r="14" />
                <circle cx={cx - 14} cy="386" r="15" />
                <circle cx={cx + 6} cy="384" r="16" />
                <circle cx={cx + 24} cy="396" r="14" />
                <circle cx={cx + 28} cy="416" r="12" />
                <circle cx={cx - 28} cy="418" r="12" />
              </g>
            )}
            {/* Head */}
            <circle cx={cx} cy="422" r="30" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.4" />
            {/* Hair cap for non-curly */}
            {p.mood !== 'curly' && (
              <path d={`M${cx - 30} 418 Q${cx - 26} 386 ${cx} 388 Q${cx + 28} 388 ${cx + 30} 418 Q${cx + 12} 404 ${cx - 30} 418 Z`} fill="#334155" stroke="#1E293B" strokeWidth="2" />
            )}
            {/* Eyes & Expression */}
            {p.mood === 'confident' && (
              <g>
                <circle cx={cx - 10} cy="420" r="3" fill="#1E293B" />
                <circle cx={cx + 10} cy="420" r="3" fill="#1E293B" />
                <path d={`M${cx - 12} 433 Q${cx} 444 ${cx + 12} 433`} fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}
            {p.mood === 'exhausted' && (
              <g>
                <line x1={cx - 15} y1="422" x2={cx - 6} y2="422" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                <line x1={cx + 6} y1="422" x2={cx + 15} y2="422" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                <ellipse cx={cx} cy="436" rx="7" ry="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
                <text x={cx + 26} y="392" fontSize="14" fontWeight="700" fill="#475569">zZ</text>
              </g>
            )}
            {p.mood === 'relieved' && (
              <g>
                <path d={`M${cx - 15} 420 Q${cx - 10} 414 ${cx - 5} 420`} fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
                <path d={`M${cx + 5} 420 Q${cx + 10} 414 ${cx + 15} 420`} fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
                <path d={`M${cx - 10} 434 Q${cx} 441 ${cx + 10} 434`} fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            )}
            {p.mood === 'anxious' && (
              <g>
                <circle cx={cx - 10} cy="420" r="3.2" fill="#1E293B" />
                <circle cx={cx + 10} cy="420" r="3.2" fill="#1E293B" />
                <path d={`M${cx - 12} 436 Q${cx - 6} 432 ${cx} 436 Q${cx + 6} 440 ${cx + 12} 436`} fill="none" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" />
                <path d={`M${cx + 22} 404 Q${cx + 26} 412 ${cx + 22} 416 Q${cx + 18} 412 ${cx + 22} 404 Z`} fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
              </g>
            )}
            {p.mood === 'proud' && (
              <g>
                <circle cx={cx - 10} cy="419" r="3" fill="#1E293B" />
                <circle cx={cx + 10} cy="419" r="3" fill="#1E293B" />
                <path d={`M${cx - 13} 431 Q${cx} 446 ${cx + 13} 431 Z`} fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
                {/* Star sparkle */}
                <polygon points={`${cx + 34},382 ${cx + 37},390 ${cx + 45},390 ${cx + 39},395 ${cx + 41},403 ${cx + 34},398 ${cx + 27},403 ${cx + 29},395 ${cx + 23},390 ${cx + 31},390`} fill="#F59E0B" stroke="#1E293B" strokeWidth="1.2" />
              </g>
            )}
            {p.mood === 'curly' && (
              <g>
                <circle cx={cx - 10} cy="421" r="3" fill="#1E293B" />
                <circle cx={cx + 10} cy="421" r="3" fill="#1E293B" />
                <path d={`M${cx - 10} 433 Q${cx} 441 ${cx + 10} 433`} fill="none" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}

      {/* Action Vignette Dock (A-D) at y=590 */}
      {[
        { x: 65, accent: '#D97706', kind: 'sun' },
        { x: 340, accent: '#16A34A', kind: 'call' },
        { x: 615, accent: '#0284C7', kind: 'breath' },
        { x: 890, accent: '#DB2777', kind: 'party' },
      ].map((c) => (
        <g key={c.x}>
          <rect x={c.x} y="590" width="245" height="95" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 12} y="604" width="66" height="66" rx="12" fill="#FEF3C7" stroke={c.accent} strokeWidth="2" />
          {c.kind === 'sun' && <circle cx={c.x + 45} cy="637" r="16" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />}
          {c.kind === 'call' && (
            <path d={`M${c.x + 32} 624 Q${c.x + 30} 650 ${c.x + 58} 652`} fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          )}
          {c.kind === 'breath' && (
            <g fill="none" stroke="#0284C7" strokeWidth="2.8" strokeLinecap="round">
              <path d={`M${c.x + 26} 632 Q${c.x + 45} 620 ${c.x + 62} 632`} />
              <path d={`M${c.x + 26} 646 Q${c.x + 45} 634 ${c.x + 62} 646`} />
            </g>
          )}
          {c.kind === 'party' && (
            <polygon points={`${c.x + 30},658 ${c.x + 44},622 ${c.x + 60},652`} fill="#F43F5E" stroke="#1E293B" strokeWidth="2" />
          )}
          <rect x={c.x + 92} y="622" width="132" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 92} y="644" width="98" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
