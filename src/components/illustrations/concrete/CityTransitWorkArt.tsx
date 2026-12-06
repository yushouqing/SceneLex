import type { ConcreteObjectKey } from './types';

/**
 * Full-color Editorial Ligne-Claire concrete illustrations (200x160 local stage)
 * for Community, Transportation, Job Search & Workplace domains.
 */
export function renderCityTransitWorkObject(subject: ConcreteObjectKey, accent: string) {
  switch (subject) {
    case 'city-buildings':
      return (
        <g>
          <rect x="26" y="64" width="44" height="76" rx="4" fill="#818CF8" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="74" y="24" width="52" height="116" rx="4" fill="#4F46E5" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="130" y="50" width="44" height="90" rx="4" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" />
          {[42, 66, 90, 114].map((y) => (
            <g key={y}>
              <rect x="86" y={y} width="11" height="12" rx="2" fill="#FEF08A" />
              <rect x="103" y={y} width="11" height="12" rx="2" fill="#E0F2FE" />
            </g>
          ))}
        </g>
      );

    case 'crosswalk-street':
      return (
        <g>
          <polygon points="24,136 74,40 126,40 176,136" fill="#475569" stroke="#1E293B" strokeWidth="2.6" />
          {[56, 78, 100, 122, 144].map((x) => (
            <rect key={x} x={x - 7} y="92" width="14" height="32" rx="3" fill="#FFFFFF" />
          ))}
          <line x1="100" y1="48" x2="100" y2="82" stroke="#FACC15" strokeWidth="4" strokeDasharray="8 6" />
        </g>
      );

    case 'traffic-light':
      return (
        <g>
          <rect x="72" y="16" width="56" height="126" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
          <circle cx="100" cy="44" r="14" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
          <circle cx="100" cy="79" r="14" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
          <circle cx="100" cy="114" r="14" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
        </g>
      );

    case 'stop-sign':
      return (
        <g>
          <line x1="100" y1="116" x2="100" y2="146" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
          <polygon points="78,24 122,24 152,54 152,96 122,126 78,126 48,96 48,54" fill="#DC2626" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="82,32 118,32 144,58 144,92 118,118 82,118 56,92 56,58" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
          {/* Hand palm stop icon (no text spoiler!) */}
          <path d="M90 92 V64 M98 92 V58 M106 92 V62 M114 92 V68" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="86" y="78" width="30" height="22" rx="8" fill="#FFFFFF" />
        </g>
      );

    case 'mall-storefront':
      return (
        <g>
          <rect x="30" y="54" width="140" height="84" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          {[30, 58, 86, 114, 142].map((x, i) => (
            <rect key={x} x={x} y="30" width="28" height="28" rx="4" fill={i % 2 === 0 ? accent : '#FEF3C7'} stroke="#1E293B" strokeWidth="2" />
          ))}
          <rect x="44" y="72" width="60" height="46" rx="6" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="116" y="72" width="40" height="66" rx="5" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'bank-atm':
      return (
        <g>
          <polygon points="28,58 100,20 172,58" fill="#4F46E5" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="34" y="58" width="132" height="72" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          {[52, 84, 116, 148].map((x) => (
            <rect key={x} x={x - 7} y="66" width="14" height="58" rx="2" fill="#E0E7FF" stroke="#1E293B" strokeWidth="2" />
          ))}
          <rect x="26" y="128" width="148" height="12" rx="4" fill="#6366F1" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'library-shelf':
      return (
        <g>
          <rect x="34" y="24" width="132" height="114" rx="8" fill="#92400E" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="44" y="34" width="112" height="42" fill="#FEF3C7" />
          <rect x="44" y="86" width="112" height="42" fill="#FEF3C7" />
          {/* Colorful book spines */}
          {[[48, '#DC2626'], [66, '#2563EB'], [84, '#16A34A'], [104, '#F59E0B'], [124, '#9333EA']].map(([x, c]) => (
            <rect key={String(x)} x={Number(x)} y="40" width="14" height="36" rx="2" fill={String(c)} stroke="#1E293B" strokeWidth="1.6" />
          ))}
          {[[50, '#0D9488'], [70, '#E11D48'], [92, '#4F46E5'], [114, '#CA8A04'], [134, '#0284C7']].map(([x, c]) => (
            <rect key={String(x)} x={Number(x)} y="92" width="16" height="36" rx="2" fill={String(c)} stroke="#1E293B" strokeWidth="1.6" />
          ))}
        </g>
      );

    case 'mailbox-letter':
      return (
        <g>
          <rect x="92" y="96" width="16" height="44" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M40 96 V66 A28 28 0 0 1 68 38 H140 A28 28 0 0 1 168 66 V96 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.8" />
          {/* Red mail flag */}
          <path d="M132 64 V34 H156 V48 H132" fill="#EF4444" stroke="#1E293B" strokeWidth="2.2" />
          {/* White envelope sticking out */}
          <rect x="24" y="64" width="52" height="32" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M24 64 L50 82 L76 64" fill="none" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'judge-gavel':
      return (
        <g>
          <g transform="rotate(-32 100 72)">
            <rect x="64" y="34" width="68" height="32" rx="8" fill="#92400E" stroke="#1E293B" strokeWidth="2.8" />
            <rect x="92" y="66" width="14" height="62" rx="5" fill="#B45309" stroke="#1E293B" strokeWidth="2.4" />
          </g>
          <rect x="44" y="122" width="112" height="18" rx="6" fill="#78350F" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'shield-badge':
      return (
        <g>
          <path d="M100 20 L156 40 V82 C156 116 128 134 100 144 C72 134 44 116 44 82 V40 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M100 32 L144 48 V80 C144 106 122 122 100 130 C78 122 56 106 56 80 V48 Z" fill="#3B82F6" />
          <polygon points="100,52 108,72 130,72 112,84 118,104 100,92 82,104 88,84 70,72 92,72" fill="#FDE047" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
        </g>
      );

    case 'warning-alert':
      return (
        <g>
          <polygon points="100,24 168,134 32,134" fill="#FACC15" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="94" y="62" width="12" height="38" rx="5" fill="#1E293B" />
          <circle cx="100" cy="116" r="7" fill="#1E293B" />
        </g>
      );

    case 'city-bus':
      return (
        <g>
          <rect x="26" y="40" width="148" height="76" rx="14" fill="#0284C7" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="38" y="52" width="32" height="28" rx="5" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="78" y="52" width="34" height="28" rx="5" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="120" y="52" width="42" height="28" rx="5" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="26" y="90" width="148" height="10" fill="#FACC15" />
          <circle cx="62" cy="120" r="15" fill="#1E293B" />
          <circle cx="62" cy="120" r="6" fill="#CBD5E1" />
          <circle cx="140" cy="120" r="15" fill="#1E293B" />
          <circle cx="140" cy="120" r="6" fill="#CBD5E1" />
        </g>
      );

    case 'subway-train':
      return (
        <g>
          <path d="M56 26 H144 A16 16 0 0 1 160 42 V106 A14 14 0 0 1 146 120 H54 A14 14 0 0 1 40 106 V42 A16 16 0 0 1 56 26 Z" fill="#7C3AED" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="52" y="42" width="96" height="40" rx="8" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="66" cy="100" r="8" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
          <circle cx="134" cy="100" r="8" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
          <line x1="68" y1="120" x2="54" y2="142" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <line x1="132" y1="120" x2="146" y2="142" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'sedan-car':
      return (
        <g>
          <path d="M48 80 L68 48 H130 L152 80 Z" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="24" y="76" width="152" height="40" rx="14" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="164" cy="92" r="7" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="62" cy="118" r="16" fill="#1E293B" />
          <circle cx="62" cy="118" r="7" fill="#E2E8F0" />
          <circle cx="138" cy="118" r="16" fill="#1E293B" />
          <circle cx="138" cy="118" r="7" fill="#E2E8F0" />
        </g>
      );

    case 'delivery-truck':
      return (
        <g>
          <rect x="24" y="44" width="94" height="72" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="34" y="58" width="74" height="18" rx="4" fill={accent} />
          <path d="M118 62 H152 L174 84 V116 H118 Z" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="128,70 150,70 162,84 128,84" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <circle cx="60" cy="120" r="15" fill="#1E293B" />
          <circle cx="144" cy="120" r="15" fill="#1E293B" />
        </g>
      );

    case 'car-tire-engine':
      return (
        <g>
          {/* Rubber wheel with alloy spokes + steering wheel */}
          <circle cx="100" cy="80" r="52" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="100" cy="80" r="30" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((d) => {
            const r = (d * Math.PI) / 180;
            return (
              <line
                key={d}
                x1="100"
                y1="80"
                x2={Number((100 + Math.cos(r) * 28).toFixed(2))}
                y2={Number((80 + Math.sin(r) * 28).toFixed(2))}
                stroke="#475569"
                strokeWidth="4"
              />
            );
          })}
          <circle cx="100" cy="80" r="10" fill={accent} stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'gas-pump':
      return (
        <g>
          <rect x="52" y="26" width="72" height="110" rx="10" fill="#DC2626" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="64" y="40" width="48" height="32" rx="6" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M124 66 H142 A12 12 0 0 1 154 78 V112 A10 10 0 0 1 134 112 V88" fill="none" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="44" y="132" width="88" height="10" rx="4" fill="#1E293B" />
        </g>
      );

    case 'road-map':
      return (
        <g>
          {/* Folded 3-panel trail/road map with green route & red pin */}
          <polygon points="30,42 78,28 78,122 30,136" fill="#DCFCE7" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="78,28 126,42 126,136 78,122" fill="#FEF9C3" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="126,42 172,28 172,122 126,136" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M46 112 Q84 74 106 94 T154 62" fill="none" stroke="#EF4444" strokeWidth="4.5" strokeDasharray="8 5" strokeLinecap="round" />
          <circle cx="154" cy="60" r="8" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'airplane-jet':
      return (
        <g>
          <g transform="rotate(-18 100 82)">
            <path d="M26 84 L82 72 L126 30 L144 36 L112 76 L166 76 L178 62 L186 68 L174 90 L114 92 L144 128 L126 134 L82 94 L26 94 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
            <rect x="64" y="80" width="44" height="6" rx="3" fill="#0284C7" />
          </g>
        </g>
      );

    case 'briefcase-resume':
      return (
        <g>
          <path d="M78 48 V34 H122 V48" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <rect x="30" y="48" width="140" height="88" rx="14" fill="#92400E" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M30 84 H170" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="88" y="74" width="24" height="20" rx="5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'office-laptop':
      return (
        <g>
          <rect x="40" y="30" width="120" height="82" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
          <rect x="48" y="38" width="104" height="66" rx="4" fill="#E0F2FE" />
          <rect x="58" y="50" width="38" height="42" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="104" y="50" width="38" height="18" rx="4" fill={accent} />
          <rect x="104" y="74" width="38" height="18" rx="4" fill="#F59E0B" />
          <path d="M22 114 H178 L168 128 H32 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      );

    case 'office-headset':
      return (
        <g>
          <path d="M50 86 A50 50 0 0 1 150 86" fill="none" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" />
          <rect x="36" y="74" width="22" height="40" rx="9" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="142" y="74" width="22" height="40" rx="9" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <path d="M150 110 Q144 132 108 130" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="104" cy="130" r="7" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'factory-robot':
      return (
        <g>
          {/* Precision industrial gear + conveyor box */}
          <circle cx="80" cy="78" r="38" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.8" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
            const r = (d * Math.PI) / 180;
            return (
              <circle
                key={d}
                cx={Number((80 + Math.cos(r) * 40).toFixed(2))}
                cy={Number((78 + Math.sin(r) * 40).toFixed(2))}
                r="7"
                fill="#94A3B8"
                stroke="#1E293B"
                strokeWidth="2.2"
              />
            );
          })}
          <circle cx="80" cy="78" r="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="122" y="78" width="48" height="46" rx="6" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="122" y1="96" x2="170" y2="96" stroke="#78350F" strokeWidth="2.2" />
        </g>
      );

    case 'farm-tractor':
      return (
        <g>
          <rect x="52" y="42" width="44" height="40" rx="6" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="44" y="74" width="110" height="36" rx="8" fill="#16A34A" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="134" y="48" width="10" height="28" rx="3" fill="#334155" stroke="#1E293B" strokeWidth="2" />
          <circle cx="68" cy="112" r="24" fill="#1E293B" />
          <circle cx="68" cy="112" r="11" fill="#FACC15" />
          <circle cx="138" cy="118" r="16" fill="#1E293B" />
          <circle cx="138" cy="118" r="7" fill="#FACC15" />
        </g>
      );

    case 'hotel-bell':
      return (
        <g>
          <path d="M44 110 A56 52 0 0 1 156 110 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="88" y="44" width="24" height="14" rx="5" fill="#D97706" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="30" y="110" width="140" height="16" rx="6" fill="#78350F" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M74 78 Q86 64 106 66" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.7" />
        </g>
      );

    case 'chef-tray':
      return (
        <g>
          {/* Puffy white chef toque hat */}
          <path d="M58 84 C36 74 40 42 66 42 C72 22 128 22 134 42 C160 42 164 74 142 84 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="60" y="84" width="80" height="36" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="60" y1="106" x2="140" y2="106" stroke="#DC2626" strokeWidth="5" />
        </g>
      );

    case 'crane-beam':
      return (
        <g>
          {/* Yellow construction crane & steel beam */}
          <rect x="44" y="34" width="18" height="106" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="30" y="34" width="142" height="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="142" y1="52" x2="142" y2="92" stroke="#1E293B" strokeWidth="3.2" />
          <rect x="116" y="92" width="52" height="24" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'hard-hat':
      return (
        <g>
          <path d="M40 102 A60 56 0 0 1 160 102 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="86" y="42" width="28" height="58" rx="8" fill="#EAB308" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="26" y="98" width="148" height="16" rx="8" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.8" />
        </g>
      );

    case 'fire-extinguisher':
      return (
        <g>
          <rect x="68" y="46" width="60" height="88" rx="18" fill="#DC2626" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="84" y="28" width="28" height="18" rx="4" fill="#1E293B" />
          <path d="M112 34 L144 26 M112 44 Q146 52 146 92" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <rect x="78" y="76" width="40" height="26" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'trophy-chart':
      return (
        <g>
          <path d="M58 32 H142 V64 A42 42 0 0 1 58 64 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M58 44 H38 A14 14 0 0 0 38 72 H58 M142 44 H162 A14 14 0 0 1 162 72 H142" fill="none" stroke="#D97706" strokeWidth="5" />
          <rect x="92" y="102" width="16" height="22" fill="#D97706" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="66" y="122" width="68" height="16" rx="5" fill="#78350F" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    default:
      return null;
  }
}
