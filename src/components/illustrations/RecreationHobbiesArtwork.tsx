export function RecreationHobbiesArtwork() {
  return (
    <g aria-hidden="true">
      {/* Sunlit lakeside park, meadow, and creative hobby pavilion */}
      <rect x="0" y="0" width="1200" height="255" fill="#E0F2FE" />
      <circle cx="96" cy="54" r="30" fill="#FDE047" />
      {/* Rolling green park meadow */}
      <path d="M0 195 Q280 145 580 188 T1200 175 L1200 596 L0 596 Z" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="2" />
      {/* Calm lake strip right upper */}
      <ellipse cx="760" cy="186" rx="190" ry="44" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
      {/* Bottom action band */}
      <rect x="0" y="596" width="1200" height="164" fill="#FEF9C3" />
      <line x1="0" y1="596" x2="1200" y2="596" stroke="#1E293B" strokeWidth="2.5" />

      {/* 1. Camping Tent (75,120,255,195) */}
      <g>
        <polygon points="92,302 202,136 312,302" fill="#CA8A04" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
        <polygon points="164,302 202,202 240,302" fill="#1E293B" />
        <polygon points="202,136 270,302 312,302" fill="#EAB308" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="202" y1="126" x2="202" y2="138" stroke="#1E293B" strokeWidth="3" />
      </g>

      {/* 2. Winding Hiking Trail & Signpost (355,80,245,175) */}
      <g>
        <path d="M370 248 Q450 218 444 176 Q438 134 554 114" fill="none" stroke="#D4A373" strokeWidth="26" strokeLinecap="round" />
        <path d="M370 248 Q450 218 444 176 Q438 134 554 114" fill="none" stroke="#92400E" strokeWidth="2" strokeDasharray="8 6" />
        {/* Pine trees */}
        <polygon points="396,154 416,102 436,154" fill="#15803D" stroke="#1E293B" strokeWidth="2" />
        <polygon points="536,196 558,136 580,196" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
        {/* Wooden trail sign */}
        <line x1="510" y1="100" x2="510" y2="162" stroke="#78350F" strokeWidth="5" />
        <polygon points="484,106 544,106 554,118 544,130 484,130" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2" />
      </g>

      {/* 3. Kayak & Double Paddle on Lake (625,90,265,155) */}
      <g>
        <path d="M648 182 Q758 144 868 182 Q758 214 648 182 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
        <ellipse cx="758" cy="180" rx="34" ry="12" fill="#1E293B" />
        <line x1="696" y1="138" x2="820" y2="220" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="692" cy="135" rx="16" ry="8" transform="rotate(34 692 135)" fill="#0284C7" stroke="#1E293B" strokeWidth="1.8" />
        <ellipse cx="824" cy="222" rx="16" ry="8" transform="rotate(34 824 222)" fill="#0284C7" stroke="#1E293B" strokeWidth="1.8" />
      </g>

      {/* 4. Tennis Racket & Ball (915,85,220,175) */}
      <g>
        <g transform="rotate(-32 1025 165)">
          <ellipse cx="1025" cy="138" rx="42" ry="54" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="7" />
          <ellipse cx="1025" cy="138" rx="42" ry="54" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="998" y1="100" x2="998" y2="176" stroke="#CBD5E1" strokeWidth="1.6" />
          <line x1="1025" y1="86" x2="1025" y2="190" stroke="#CBD5E1" strokeWidth="1.6" />
          <line x1="1052" y1="100" x2="1052" y2="176" stroke="#CBD5E1" strokeWidth="1.6" />
          <line x1="986" y1="138" x2="1064" y2="138" stroke="#CBD5E1" strokeWidth="1.6" />
          <rect x="1018" y="192" width="14" height="58" rx="5" fill="#1E293B" />
        </g>
        <circle cx="1090" cy="144" r="18" fill="#BEF264" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M1076 136 Q1090 144 1076 152 M1104 136 Q1090 144 1104 152" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      </g>

      {/* 5. Road Bicycle (75,350,245,190) */}
      <g>
        <circle cx="136" cy="488" r="42" fill="none" stroke="#1E293B" strokeWidth="6" />
        <circle cx="264" cy="488" r="42" fill="none" stroke="#1E293B" strokeWidth="6" />
        <path d="M136 488 L190 420 H248 L264 488 M190 420 L204 488 H136 M248 420 L204 488" fill="none" stroke="#CA8A04" strokeWidth="5.5" strokeLinejoin="round" />
        <line x1="176" y1="414" x2="206" y2="414" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        <path d="M242 404 H268 Q276 404 274 416" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 6. Camera & Lens (345,285,190,145) */}
      <g>
        <rect x="364" y="314" width="152" height="102" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="404" y="294" width="66" height="24" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="440" cy="365" r="36" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="440" cy="365" r="24" fill="#0F172A" />
        <circle cx="440" cy="365" r="12" fill="#0284C7" />
        <circle cx="434" cy="359" r="4" fill="#FFFFFF" />
        <circle cx="496" cy="332" r="6" fill="#CA8A04" />
      </g>

      {/* 7. Carbon Tripod (555,280,120,170) */}
      <g>
        <rect x="598" y="290" width="34" height="22" rx="5" fill="#1E293B" />
        <line x1="615" y1="312" x2="572" y2="442" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
        <line x1="615" y1="312" x2="615" y2="446" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <line x1="615" y1="312" x2="658" y2="442" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* 8. Acoustic Guitar (700,270,165,210) */}
      <g>
        <g transform="rotate(14 782 375)">
          <rect x="774" y="274" width="16" height="92" rx="3" fill="#78350F" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="782" cy="382" rx="34" ry="28" fill="#D97706" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="782" cy="426" rx="44" ry="38" fill="#D97706" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="782" cy="396" r="14" fill="#451A03" stroke="#FEF3C7" strokeWidth="2.5" />
          <rect x="764" y="428" width="36" height="8" rx="2" fill="#1E293B" />
        </g>
      </g>

      {/* 9. Strategy Board Game (895,285,240,145) */}
      <g>
        <rect x="904" y="296" width="222" height="126" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((c) =>
          [0, 1, 2].map((r) => (
            <rect
              key={`${c}-${r}`}
              x={920 + c * 48}
              y={312 + r * 32}
              width="44"
              height="28"
              rx="4"
              fill={(c + r) % 2 === 0 ? '#FEF08A' : '#DCFCE7'}
              stroke="#1E293B"
              strokeWidth="1.4"
            />
          ))
        )}
        {/* Game tokens & die */}
        <circle cx="942" cy="326" r="9" fill="#DC2626" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="1038" cy="358" r="9" fill="#2563EB" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="1080" y="376" width="28" height="28" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        <circle cx="1089" cy="385" r="2.5" fill="#1E293B" />
        <circle cx="1099" cy="395" r="2.5" fill="#1E293B" />
      </g>

      {/* 10. Watercolor Sketchbook (345,458,195,120) */}
      <g>
        <rect x="354" y="468" width="178" height="102" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="443" y1="468" x2="443" y2="570" stroke="#1E293B" strokeWidth="2" />
        <circle cx="398" cy="512" r="24" fill="#86EFAC" />
        <circle cx="412" cy="524" r="18" fill="#FDE047" fillOpacity="0.8" />
        <path d="M460 544 Q482 492 518 544 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.8" />
      </g>

      {/* 11. Sports Scoreboard (565,468,145,110) */}
      <g>
        <rect x="572" y="476" width="132" height="94" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="584" y="490" width="46" height="58" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="1.6" />
        <rect x="646" y="490" width="46" height="58" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="1.6" />
        <text x="607" y="530" textAnchor="middle" fontSize="26" fontWeight="900" fill="#FDE047">6</text>
        <text x="669" y="530" textAnchor="middle" fontSize="26" fontWeight="900" fill="#4ADE80">4</text>
      </g>

      {/* 12. Woven Picnic Basket (895,455,240,122) */}
      <g>
        <path d="M960 492 Q1015 442 1070 492" fill="none" stroke="#78350F" strokeWidth="7" strokeLinecap="round" />
        <rect x="920" y="492" width="190" height="78" rx="12" fill="#D97706" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="912" y="484" width="206" height="20" rx="6" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.4" />
        {/* Checkered cloth peeking out */}
        <path d="M936 504 L958 532 L980 504" fill="#EF4444" stroke="#1E293B" strokeWidth="1.6" />
        <line x1="920" y1="532" x2="1110" y2="532" stroke="#92400E" strokeWidth="2" />
        {[955, 995, 1035, 1075].map((x) => (
          <line key={x} x1={x} y1="504" x2={x} y2="570" stroke="#92400E" strokeWidth="2" />
        ))}
      </g>

      {/* Action Vignette Dock (A-D) at y=615 */}
      {[
        { x: 75, accent: '#16A34A' },
        { x: 345, accent: '#CA8A04' },
        { x: 615, accent: '#0D9488' },
        { x: 885, accent: '#0284C7' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="615" width={idx === 3 ? 250 : 245} height="105" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 14} y="632" width="70" height="70" rx="12" fill="#FEF9C3" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <polygon points={`${c.x + 24},686 ${c.x + 49},646 ${c.x + 74},686`} fill="#16A34A" stroke="#1E293B" strokeWidth="2" />}
          {idx === 1 && <circle cx={c.x + 49} cy="667" r="16" fill="#BEF264" stroke="#1E293B" strokeWidth="2.4" />}
          {idx === 2 && <circle cx={c.x + 49} cy="656" r="10" fill="#14B8A6" stroke="#1E293B" strokeWidth="2" />}
          {idx === 3 && <rect x={c.x + 30} y="652" width="38" height="28" rx="6" fill="#1E293B" />}
          <rect x={c.x + 98} y="652" width="128" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 98} y="674" width="94" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
