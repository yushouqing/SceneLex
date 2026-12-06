export function CommunityCyberArtwork() {
  return (
    <g aria-hidden="true">
      {/* Upper civic streetscape + lower digital safety studio */}
      <rect x="0" y="0" width="1200" height="305" fill="#EEF2FF" />
      <rect x="0" y="305" width="1200" height="260" fill="#F8FAFC" />
      <rect x="0" y="565" width="1200" height="195" fill="#E2E8F0" />
      <line x1="0" y1="305" x2="1200" y2="305" stroke="#1E293B" strokeWidth="2.6" />
      <line x1="0" y1="565" x2="1200" y2="565" stroke="#1E293B" strokeWidth="2.6" />

      {/* 1. ATM Cash Machine (60,80,165,195) */}
      <g>
        <rect x="74" y="84" width="138" height="188" rx="10" fill="#4F46E5" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="88" y="98" width="110" height="68" rx="6" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2" />
        <rect x="96" y="108" width="52" height="12" rx="3" fill="#4F46E5" />
        <rect x="96" y="128" width="72" height="8" rx="2" fill="#94A3B8" />
        <rect x="88" y="180" width="64" height="44" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="160" y="182" width="38" height="12" rx="3" fill="#1E293B" />
        <rect x="164" y="204" width="30" height="20" rx="2" fill="#22C55E" stroke="#1E293B" strokeWidth="1.6" />
      </g>

      {/* 2. Library Card (250,85,175,115) */}
      <g>
        <rect x="256" y="92" width="164" height="102" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="256" y="92" width="164" height="28" rx="10" fill="#0D9488" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="272" y="132" width="36" height="42" rx="4" fill="#CCFBF1" stroke="#1E293B" strokeWidth="1.6" />
        {/* Barcode bars */}
        {[322, 330, 336, 344, 354, 360, 370, 378, 386, 396].map((x, i) => (
          <line key={x} x1={x} y1="154" x2={x} y2="178" stroke="#1E293B" strokeWidth={i % 2 === 0 ? '3' : '1.5'} />
        ))}
        <line x1="322" y1="140" x2="394" y2="140" stroke="#64748B" strokeWidth="2.5" />
      </g>

      {/* 3. Parcel Tracking Number Slip (455,80,175,145) */}
      <g>
        <rect x="462" y="88" width="160" height="128" rx="8" fill="#D4A373" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="478" y="106" width="128" height="92" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="488" y="116" width="54" height="14" rx="2" fill="#4F46E5" />
        <line x1="488" y1="144" x2="594" y2="144" stroke="#1E293B" strokeWidth="2.2" />
        {[492, 500, 506, 514, 522, 532, 540, 548, 558, 566, 574, 586].map((x, i) => (
          <line key={x} x1={x} y1="158" x2={x} y2="186" stroke="#1E293B" strokeWidth={i % 3 === 0 ? '3' : '1.6'} />
        ))}
      </g>

      {/* 4. Driver's License / DMV Card (660,85,205,125) */}
      <g>
        <rect x="666" y="92" width="194" height="112" rx="10" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="666" y="92" width="194" height="26" rx="10" fill="#2563EB" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="680" y="130" width="44" height="54" rx="5" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="702" cy="148" r="10" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.6" />
        <path d="M688 182 Q702 166 716 182 Z" fill="#1E3A8A" />
        <line x1="738" y1="140" x2="840" y2="140" stroke="#1E293B" strokeWidth="2.6" />
        <line x1="738" y1="158" x2="824" y2="158" stroke="#64748B" strokeWidth="2" />
        <line x1="738" y1="176" x2="808" y2="176" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* 5. City Hall Building (895,70,245,185) */}
      <g>
        <polygon points="910,140 1018,80 1126,140" fill="#C7D2FE" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="918" y="140" width="200" height="108" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        {[942, 982, 1022, 1062, 1094].map((x) => (
          <rect key={x} x={x} y="146" width="14" height="92" rx="2" fill="#E0E7FF" stroke="#1E293B" strokeWidth="1.8" />
        ))}
        <rect x="904" y="238" width="228" height="14" rx="3" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        <circle cx="1018" cy="116" r="10" fill="#4F46E5" stroke="#1E293B" strokeWidth="1.6" />
      </g>

      {/* 6. Crosswalk (250,220,380,68) */}
      <g>
        <rect x="254" y="226" width="372" height="56" rx="8" fill="#334155" stroke="#1E293B" strokeWidth="2.4" />
        {[274, 326, 378, 430, 482, 534, 580].map((x) => (
          <rect key={x} x={x} y="236" width="32" height="36" rx="3" fill="#FFFFFF" />
        ))}
      </g>

      {/* 12. Parcel Locker (660,222,205,66) */}
      <g>
        <rect x="666" y="224" width="194" height="62" rx="6" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.4" />
        {[676, 718, 760, 802].map((x) => (
          <rect key={x} x={x} y="232" width="34" height="46" rx="3" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.6" />
        ))}
        <rect x="842" y="236" width="12" height="38" rx="2" fill="#1E293B" />
      </g>

      {/* 7. Phishing Email Alert Card (65,335,255,205) */}
      <g>
        <rect x="70" y="340" width="245" height="195" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="70" y="340" width="245" height="36" rx="12" fill="#FEE2E2" stroke="#1E293B" strokeWidth="2.2" />
        <polygon points="104,352 114,368 94,368" fill="#DC2626" stroke="#1E293B" strokeWidth="1.5" />
        <rect x="92" y="394" width="200" height="118" rx="6" fill="#FFF1F2" stroke="#FCA5A5" strokeWidth="1.8" />
        <path d="M96 400 L192 456 L288 400" fill="none" stroke="#DC2626" strokeWidth="2.5" />
        {/* Fishing hook motif */}
        <path d="M242 396 V446 Q242 464 228 464 Q218 464 218 452" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* 8. Strong Password Vault (345,335,245,205) */}
      <g>
        <rect x="350" y="340" width="235" height="195" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="372" y="388" width="192" height="46" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
        {[394, 418, 442, 466, 490, 514, 538].map((x) => (
          <circle key={x} cx={x} cy="411" r="6" fill="#4F46E5" />
        ))}
        {/* Strength green bar */}
        <rect x="372" y="454" width="192" height="14" rx="7" fill="#E2E8F0" />
        <rect x="372" y="454" width="166" height="14" rx="7" fill="#16A34A" />
        {/* Key icon */}
        <circle cx="468" cy="498" r="14" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="482" y1="498" x2="518" y2="498" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* 9. Encrypted HTTPS Browser Shield (615,335,230,205) */}
      <g>
        <rect x="620" y="340" width="220" height="195" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="634" y="356" width="192" height="30" rx="8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
        {/* Padlock */}
        <path d="M708 446 V428 A22 22 0 0 1 752 428 V446" fill="none" stroke="#1E293B" strokeWidth="6" />
        <rect x="696" y="444" width="68" height="56" rx="10" fill="#16A34A" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="730" cy="468" r="7" fill="#FFFFFF" />
        <rect x="727" y="472" width="6" height="14" rx="2" fill="#FFFFFF" />
      </g>

      {/* 10. Two-Factor Auth Phone (870,335,135,205) */}
      <g>
        <rect x="886" y="346" width="104" height="182" rx="16" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="896" y="362" width="84" height="148" rx="8" fill="#EEF2FF" />
        <rect x="906" y="396" width="64" height="44" rx="6" fill="#4F46E5" />
        <text x="938" y="424" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">482 910</text>
        <circle cx="938" cy="476" r="14" fill="#16A34A" />
        <path d="M931 476 L936 481 L946 470" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* 11. Emergency Kit (1025,335,120,205) */}
      <g>
        <path d="M1066 378 V364 H1104 V378" fill="none" stroke="#1E293B" strokeWidth="4" />
        <rect x="1032" y="378" width="106" height="144" rx="12" fill="#DC2626" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="1085" cy="450" r="28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        <rect x="1079" y="432" width="12" height="36" rx="2" fill="#DC2626" />
        <rect x="1067" y="444" width="36" height="12" rx="2" fill="#DC2626" />
      </g>

      {/* Action Vignette Dock (A-D) at y=590 */}
      {[
        { x: 65, accent: '#DC2626' },
        { x: 340, accent: '#4F46E5' },
        { x: 615, accent: '#D97706' },
        { x: 890, accent: '#0D9488' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="590" width="245" height="95" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 12} y="604" width="66" height="66" rx="12" fill="#EEF2FF" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <circle cx={c.x + 45} cy="637" r="15" fill="none" stroke="#DC2626" strokeWidth="3" />}
          {idx === 1 && <path d={`M${c.x + 45} 618 L${c.x + 62} 628 V644 Q${c.x + 45} 658 ${c.x + 28} 644 V628 Z`} fill="#4F46E5" stroke="#1E293B" strokeWidth="2" />}
          {idx === 2 && <rect x={c.x + 26} y="622" width="38" height="30" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />}
          {idx === 3 && <rect x={c.x + 24} y="624" width="42" height="26" rx="4" fill="#14B8A6" stroke="#1E293B" strokeWidth="2" />}
          <rect x={c.x + 92} y="622" width="132" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 92} y="644" width="98" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
