import type { ConcreteObjectKey } from './types';

/**
 * Full-color Editorial Ligne-Claire concrete illustrations (200x160 local stage)
 * for Academic Study, Nature, Animals, Energy, Sports, Music & Celebrations.
 */
export function renderScienceNatureLeisureObject(subject: ConcreteObjectKey, accent: string) {
  switch (subject) {
    case 'graduation-cap':
      return (
        <g>
          <polygon points="100,24 170,56 100,86 30,56" fill="#1E293B" stroke="#0F172A" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M58 70 V106 Q100 128 142 106 V70" fill={accent} stroke="#1E293B" strokeWidth="2.8" />
          <line x1="158" y1="62" x2="158" y2="114" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="158" cy="118" r="7" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'math-board':
      return (
        <g>
          <rect x="26" y="26" width="148" height="106" rx="10" fill="#14532D" stroke="#92400E" strokeWidth="6" />
          {/* Geometric triangle, circle & crisp math symbols */}
          <polygon points="50,104 76,54 102,104" fill="none" stroke="#FDE047" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="136" cy="78" r="22" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
          <line x1="136" y1="78" x2="158" y2="78" stroke="#FB7185" strokeWidth="3" />
        </g>
      );

    case 'bar-line-chart':
      return (
        <g>
          <rect x="26" y="24" width="148" height="112" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="48" y="88" width="22" height="32" rx="4" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          <rect x="82" y="66" width="22" height="54" rx="4" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
          <rect x="116" y="44" width="22" height="76" rx="4" fill={accent} stroke="#1E293B" strokeWidth="2" />
          <polyline points="59,78 93,56 127,36 154,34" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'microscope':
      return (
        <g>
          <rect x="46" y="122" width="108" height="16" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M122 122 C146 92 142 54 114 42" fill="none" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
          <g transform="rotate(24 94 64)">
            <rect x="82" y="24" width="22" height="64" rx="6" fill="#0284C7" stroke="#1E293B" strokeWidth="2.6" />
          </g>
          <rect x="54" y="96" width="58" height="10" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'science-flask':
      return (
        <g>
          <path d="M84 26 H116 V60 L152 126 A10 10 0 0 1 142 138 H58 A10 10 0 0 1 48 126 L84 60 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M64 96 H136 L148 126 A8 8 0 0 1 140 134 H60 A8 8 0 0 1 52 126 Z" fill="#34D399" />
          <circle cx="92" cy="112" r="7" fill="#A7F3D0" />
          <circle cx="114" cy="120" r="5" fill="#FFFFFF" />
          <circle cx="102" cy="46" r="5" fill="#38BDF8" />
        </g>
      );

    case 'world-globe':
      return (
        <g>
          <circle cx="100" cy="70" r="46" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M70 50 Q86 38 102 52 Q112 68 92 78 Q72 74 70 50 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M108 78 Q126 68 136 88 Q124 106 106 96 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M58 104 A58 58 0 0 0 142 104" fill="none" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <rect x="74" y="128" width="52" height="12" rx="5" fill="#78350F" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'museum-vase':
      return (
        <g>
          {/* Painted terracotta museum amphora */}
          <path d="M78 30 H122 L114 54 C144 68 142 114 118 132 H82 C58 114 56 68 86 54 Z" fill="#EA580C" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M74 44 C44 46 44 82 68 86 M126 44 C156 46 156 82 132 86" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M64 84 H136 M68 100 H132" stroke="#FEF08A" strokeWidth="5" />
        </g>
      );

    case 'cloud-browser':
      return (
        <g>
          <rect x="28" y="32" width="144" height="98" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="28" y="32" width="144" height="24" rx="12" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="44" cy="44" r="4" fill="#FCA5A5" />
          <circle cx="58" cy="44" r="4" fill="#FDE047" />
          <circle cx="72" cy="44" r="4" fill="#86EFAC" />
          <path d="M70 110 H130 A16 16 0 0 0 128 78 A22 22 0 0 0 84 74 A16 16 0 0 0 70 110 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'ringed-saturn':
      return (
        <g>
          <ellipse cx="100" cy="82" rx="76" ry="22" transform="rotate(-18 100 82)" fill="none" stroke="#FDE047" strokeWidth="10" />
          <circle cx="100" cy="82" r="36" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M68 74 Q100 66 132 74 M66 90 Q100 82 134 90" fill="none" stroke="#FEF3C7" strokeWidth="4" strokeOpacity="0.7" />
          <path d="M30 105 Q100 100 172 60" fill="none" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'space-rocket':
      return (
        <g>
          <path d="M100 16 C124 44 128 84 122 114 H78 C72 84 76 44 100 16 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M84 42 Q100 32 116 42 L100 16 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="100" cy="68" r="13" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="78,94 52,120 78,116" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="122,94 148,120 122,116" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="88,116 100,146 112,116" fill="#F97316" stroke="#FACC15" strokeWidth="3" />
        </g>
      );

    case 'telescope':
      return (
        <g>
          <g transform="rotate(-24 98 62)">
            <rect x="44" y="48" width="112" height="28" rx="8" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.8" />
            <rect x="136" y="44" width="22" height="36" rx="5" fill="#0284C7" stroke="#1E293B" strokeWidth="2.6" />
          </g>
          <line x1="98" y1="74" x2="66" y2="140" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="98" y1="74" x2="100" y2="142" stroke="#CBD5E1" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="98" y1="74" x2="132" y2="140" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      );

    case 'solar-eclipse':
      return (
        <g>
          <circle cx="100" cy="80" r="46" fill="#FACC15" fillOpacity="0.35" />
          <circle cx="100" cy="80" r="36" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="110" cy="80" r="32" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
        </g>
      );

    case 'glacier-peak':
      return (
        <g>
          <polygon points="22,134 78,34 134,134" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="56,74 78,34 100,74 88,66 78,76 68,66" fill="#FFFFFF" />
          <polygon points="88,134 134,54 178,134" fill="#93C5FD" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="118,82 134,54 150,82 134,76" fill="#FFFFFF" />
          <rect x="20" y="128" width="160" height="14" rx="5" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'desert-cactus':
      return (
        <g>
          <rect x="86" y="34" width="28" height="102" rx="14" fill="#16A34A" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M86 88 H64 A12 12 0 0 1 52 76 V58 A10 10 0 0 1 72 58 V72 H86" fill="#22C55E" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M114 78 H136 A12 12 0 0 0 148 66 V52 A10 10 0 0 0 128 52 V64 H114" fill="#22C55E" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="100" cy="30" r="8" fill="#F43F5E" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'oak-tree':
      return (
        <g>
          <rect x="88" y="88" width="24" height="50" rx="5" fill="#92400E" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="72" cy="70" r="30" fill="#16A34A" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="128" cy="70" r="30" fill="#15803D" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="100" cy="48" r="34" fill="#22C55E" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'autumn-leaf':
      return (
        <g>
          <path d="M44 124 C42 62 90 26 154 32 C158 92 118 134 56 124 Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M36 136 L138 46 M74 102 L72 74 M98 82 L124 84" stroke="#7C2D12" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'red-rose':
      return (
        <g>
          <line x1="100" y1="86" x2="100" y2="142" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M100 116 Q128 102 132 116 Q116 128 100 116 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
          <circle cx="100" cy="58" r="32" fill="#E11D48" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M84 56 A16 16 0 1 1 116 58 A10 10 0 1 1 94 58" fill="none" stroke="#FFE4E6" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'sunflower':
      return (
        <g>
          <line x1="100" y1="92" x2="100" y2="144" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((d) => {
            const r = (d * Math.PI) / 180;
            const px = Number((100 + Math.cos(r) * 32).toFixed(2));
            const py = Number((64 + Math.sin(r) * 32).toFixed(2));
            return (
              <ellipse
                key={d}
                cx={px}
                cy={py}
                rx="13"
                ry="8"
                transform={`rotate(${d} ${px} ${py})`}
                fill="#FACC15"
                stroke="#1E293B"
                strokeWidth="2"
              />
            );
          })}
          <circle cx="100" cy="64" r="22" fill="#78350F" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'tulip-lavender':
      return (
        <g>
          <line x1="100" y1="88" x2="100" y2="142" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M100 128 Q66 112 66 96 Q84 104 100 128 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
          <path d="M68 42 C64 82 82 96 100 96 C118 96 136 82 132 42 L114 60 L100 32 L86 60 Z" fill="#EC4899" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      );

    case 'blue-whale':
      return (
        <g>
          {/* Spouting friendly blue whale */}
          <path d="M102 40 Q98 20 84 22 M106 40 Q112 20 126 22" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 92 C36 52 108 44 134 74 C144 84 156 80 166 64 C172 80 164 96 146 98 C164 104 170 114 160 120 C142 114 132 106 116 114 C80 126 36 118 36 92 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M40 100 Q74 114 114 106" fill="none" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="84" r="4.5" fill="#1E293B" />
        </g>
      );

    case 'orange-octopus':
      return (
        <g>
          <circle cx="100" cy="64" r="34" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          {[56, 76, 96, 116, 136].map((x, i) => (
            <path key={x} d={`M${x} 90 Q${x + (i % 2 === 0 ? -14 : 14)} 118 ${x + (i - 2) * 8} 134`} fill="none" stroke="#F97316" strokeWidth="10" strokeLinecap="round" />
          ))}
          <circle cx="88" cy="64" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <circle cx="112" cy="64" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <circle cx="88" cy="64" r="2.8" fill="#1E293B" />
          <circle cx="112" cy="64" r="2.8" fill="#1E293B" />
        </g>
      );

    case 'sea-turtle':
      return (
        <g>
          <ellipse cx="64" cy="60" rx="22" ry="12" transform="rotate(-26 64 60)" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="136" cy="60" rx="22" ry="12" transform="rotate(26 136 60)" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="68" cy="116" rx="18" ry="10" transform="rotate(26 68 116)" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="132" cy="116" rx="18" ry="10" transform="rotate(-26 132 116)" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="100" cy="36" r="15" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="100" cy="88" rx="34" ry="42" fill="#15803D" stroke="#1E293B" strokeWidth="2.8" />
          <polygon points="100,64 118,78 112,102 88,102 82,78" fill="#86EFAC" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'green-frog':
      return (
        <g>
          <circle cx="76" cy="48" r="16" fill="#22C55E" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="124" cy="48" r="16" fill="#22C55E" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="76" cy="48" r="7" fill="#FFFFFF" />
          <circle cx="124" cy="48" r="7" fill="#FFFFFF" />
          <circle cx="76" cy="48" r="3.5" fill="#1E293B" />
          <circle cx="124" cy="48" r="3.5" fill="#1E293B" />
          <ellipse cx="100" cy="92" rx="52" ry="38" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M74 92 Q100 112 126 92" fill="none" stroke="#14532D" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'golden-eagle':
      return (
        <g>
          <path d="M22 68 C48 40 82 54 100 72 C118 54 152 40 178 68 C154 84 134 94 114 96 L100 124 L86 96 C66 94 46 84 22 68 Z" fill="#92400E" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="100" cy="60" r="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="94,64 106,64 100,76" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'wide-owl':
      return (
        <g>
          <ellipse cx="100" cy="88" rx="44" ry="48" fill="#B45309" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="100" cy="102" rx="28" ry="26" fill="#FEF3C7" />
          <circle cx="82" cy="68" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="118" cy="68" r="15" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="82" cy="68" r="6" fill="#1E293B" />
          <circle cx="118" cy="68" r="6" fill="#1E293B" />
          <polygon points="94,76 106,76 100,88" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'butterfly-bee':
      return (
        <g>
          <ellipse cx="66" cy="66" rx="34" ry="26" transform="rotate(-18 66 66)" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="134" cy="66" rx="34" ry="26" transform="rotate(18 134 66)" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="72" cy="104" rx="24" ry="20" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <ellipse cx="128" cy="104" rx="24" ry="20" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="94" y="42" width="12" height="82" rx="6" fill="#1E293B" />
          <path d="M96 42 Q84 22 76 26 M104 42 Q116 22 124 26" fill="none" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'spider-web':
      return (
        <g>
          <circle cx="100" cy="80" r="52" fill="none" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="100" cy="80" r="32" fill="none" stroke="#94A3B8" strokeWidth="2" />
          {[0, 45, 90, 135].map((d) => {
            const r = (d * Math.PI) / 180;
            return (
              <line
                key={d}
                x1={Number((100 - Math.cos(r) * 56).toFixed(2))}
                y1={Number((80 - Math.sin(r) * 56).toFixed(2))}
                x2={Number((100 + Math.cos(r) * 56).toFixed(2))}
                y2={Number((80 + Math.sin(r) * 56).toFixed(2))}
                stroke="#94A3B8"
                strokeWidth="2"
              />
            );
          })}
          <circle cx="100" cy="82" r="14" fill="#1E293B" />
          <circle cx="100" cy="66" r="9" fill="#334155" />
        </g>
      );

    case 'cute-puppy':
      return (
        <g>
          <ellipse cx="58" cy="76" rx="16" ry="32" transform="rotate(16 58 76)" fill="#92400E" stroke="#1E293B" strokeWidth="2.6" />
          <ellipse cx="142" cy="76" rx="16" ry="32" transform="rotate(-16 142 76)" fill="#92400E" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="100" cy="80" r="38" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="86" cy="74" r="4.5" fill="#1E293B" />
          <circle cx="114" cy="74" r="4.5" fill="#1E293B" />
          <ellipse cx="100" cy="88" rx="9" ry="6" fill="#1E293B" />
          <path d="M90 100 Q100 108 110 100" fill="none" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'farm-sheep':
      return (
        <g>
          <circle cx="84" cy="72" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="116" cy="72" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="100" cy="58" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="100" cy="92" r="26" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="58" cy="80" rx="18" ry="22" fill="#334155" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="54" cy="76" r="3" fill="#FFFFFF" />
          <line x1="84" y1="114" x2="84" y2="138" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <line x1="116" y1="114" x2="116" y2="138" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'gray-elephant':
      return (
        <g>
          <ellipse cx="54" cy="76" rx="28" ry="36" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="146" cy="76" rx="28" ry="36" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="100" cy="74" r="36" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M92 86 V122 A14 14 0 0 0 120 122 V114" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
          <circle cx="86" cy="68" r="4" fill="#1E293B" />
          <circle cx="114" cy="68" r="4" fill="#1E293B" />
        </g>
      );

    case 'lion-bear':
      return (
        <g>
          <circle cx="100" cy="80" r="48" fill="#D97706" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="100" cy="80" r="32" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="88" cy="74" r="4" fill="#1E293B" />
          <circle cx="112" cy="74" r="4" fill="#1E293B" />
          <polygon points="94,84 106,84 100,92" fill="#78350F" />
        </g>
      );

    case 'solar-panel':
      return (
        <g>
          <circle cx="154" cy="36" r="18" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <polygon points="34,114 60,48 156,48 130,114" fill="#1D4ED8" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="47" y1="81" x2="143" y2="81" stroke="#93C5FD" strokeWidth="2.4" />
          <line x1="92" y1="48" x2="66" y2="114" stroke="#93C5FD" strokeWidth="2.4" />
          <line x1="124" y1="48" x2="98" y2="114" stroke="#93C5FD" strokeWidth="2.4" />
          <rect x="86" y="114" width="16" height="24" fill="#64748B" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'wind-turbine':
      return (
        <g>
          <line x1="100" y1="68" x2="100" y2="142" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <polygon points="100,68 92,20 108,20" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="100,68 144,90 136,104" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="100,68 56,90 64,104" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="100" cy="68" r="9" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'park-swing':
      return (
        <g>
          <path d="M36 138 L62 30 H138 L164 138" fill="none" stroke="#B45309" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="82" y1="30" x2="82" y2="104" stroke="#475569" strokeWidth="3" />
          <line x1="118" y1="30" x2="118" y2="104" stroke="#475569" strokeWidth="3" />
          <rect x="74" y="102" width="52" height="12" rx="5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'beach-umbrella':
      return (
        <g>
          <path d="M32 76 A68 52 0 0 1 168 76 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M68 76 A32 48 0 0 1 132 76 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="100" y1="76" x2="100" y2="138" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M38 134 Q100 120 162 134" fill="none" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
        </g>
      );

    case 'camping-tent':
      return (
        <g>
          <polygon points="32,134 100,32 168,134" fill="#CA8A04" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="100,32 142,134 168,134" fill="#EAB308" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="78,134 100,78 122,134" fill="#1E293B" />
        </g>
      );

    case 'campfire':
      return (
        <g>
          <path d="M100 28 C126 56 138 86 122 114 H78 C62 86 74 56 100 28 Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M100 58 C114 78 116 98 106 114 H94 C84 98 86 78 100 58 Z" fill="#FDE047" />
          <rect x="44" y="114" width="112" height="14" rx="6" transform="rotate(-8 100 121)" fill="#78350F" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="44" y="114" width="112" height="14" rx="6" transform="rotate(8 100 121)" fill="#92400E" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'kayak-surf':
      return (
        <g>
          <path d="M24 88 Q100 44 176 88 Q100 126 24 88 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="100" cy="86" rx="28" ry="12" fill="#1E293B" />
          <line x1="48" y1="42" x2="152" y2="128" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="44" cy="39" rx="16" ry="8" transform="rotate(36 44 39)" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="156" cy="131" rx="16" ry="8" transform="rotate(36 156 131)" fill="#0284C7" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'skis-board':
      return (
        <g>
          <g transform="rotate(-20 82 82)">
            <rect x="70" y="20" width="20" height="124" rx="10" fill="#0284C7" stroke="#1E293B" strokeWidth="2.6" />
          </g>
          <g transform="rotate(20 118 82)">
            <rect x="110" y="20" width="20" height="124" rx="10" fill="#EF4444" stroke="#1E293B" strokeWidth="2.6" />
          </g>
        </g>
      );

    case 'soccer-ball':
      return (
        <g>
          <circle cx="100" cy="80" r="48" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <polygon points="100,60 118,72 111,94 89,94 82,72" fill="#1E293B" />
          <line x1="100" y1="60" x2="100" y2="34" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="118" y1="72" x2="144" y2="62" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="82" y1="72" x2="56" y2="62" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="111" y1="94" x2="132" y2="118" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="89" y1="94" x2="68" y2="118" stroke="#1E293B" strokeWidth="2.8" />
        </g>
      );

    case 'basketball-hoop':
      return (
        <g>
          <circle cx="100" cy="80" r="48" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="52" y1="80" x2="148" y2="80" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="100" y1="32" x2="100" y2="128" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M68 44 Q90 80 68 116 M132 44 Q110 80 132 116" fill="none" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'tennis-racket':
      return (
        <g>
          <g transform="rotate(-32 94 78)">
            <ellipse cx="94" cy="58" rx="34" ry="42" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="7" />
            <ellipse cx="94" cy="58" rx="34" ry="42" fill="none" stroke="#1E293B" strokeWidth="2.4" />
            <line x1="76" y1="24" x2="76" y2="92" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="94" y1="18" x2="94" y2="98" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="112" y1="24" x2="112" y2="92" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="62" y1="58" x2="126" y2="58" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="88" y="100" width="12" height="44" rx="4" fill="#1E293B" />
          </g>
          <circle cx="144" cy="64" r="16" fill="#BEF264" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'road-bicycle':
      return (
        <g>
          <circle cx="56" cy="108" r="28" fill="none" stroke="#1E293B" strokeWidth="5.5" />
          <circle cx="144" cy="108" r="28" fill="none" stroke="#1E293B" strokeWidth="5.5" />
          <path d="M56 108 L92 60 H132 L144 108 M92 60 L102 108 H56 M132 60 L102 108" fill="none" stroke="#0284C7" strokeWidth="5" strokeLinejoin="round" />
          <line x1="80" y1="54" x2="104" y2="54" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'dumbbells-mat':
      return (
        <g>
          <rect x="44" y="72" width="112" height="16" rx="6" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="34" y="48" width="22" height="64" rx="7" fill="#334155" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="144" y="48" width="22" height="64" rx="7" fill="#334155" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'mirrorless-camera':
      return (
        <g>
          <rect x="34" y="46" width="132" height="84" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.8" />
          <rect x="68" y="30" width="54" height="20" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="100" cy="88" r="30" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.6" />
          <circle cx="100" cy="88" r="19" fill="#0F172A" />
          <circle cx="100" cy="88" r="9" fill="#0284C7" />
          <circle cx="95" cy="83" r="3.5" fill="#FFFFFF" />
          <circle cx="148" cy="60" r="6" fill="#FACC15" />
        </g>
      );

    case 'headphones-speaker':
      return (
        <g>
          <path d="M46 92 A54 54 0 0 1 154 92" fill="none" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
          <rect x="32" y="80" width="26" height="46" rx="12" fill="#E11D48" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="142" y="80" width="26" height="46" rx="12" fill="#E11D48" stroke="#1E293B" strokeWidth="2.8" />
        </g>
      );

    case 'cinema-theater':
      return (
        <g>
          {/* Film clapperboard */}
          <rect x="36" y="60" width="128" height="74" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
          <g transform="rotate(-12 36 60)">
            <rect x="36" y="34" width="128" height="24" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
            <polygon points="56,34 74,34 62,58 44,58" fill="#1E293B" />
            <polygon points="94,34 112,34 100,58 82,58" fill="#1E293B" />
            <polygon points="132,34 150,34 138,58 120,58" fill="#1E293B" />
          </g>
          <polygon points="90,82 118,98 90,114" fill="#FACC15" />
        </g>
      );

    case 'grand-piano':
      return (
        <g>
          <rect x="30" y="36" width="140" height="92" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          {[58, 86, 114, 142].map((x) => (
            <line key={x} x1={x} y1="36" x2={x} y2="128" stroke="#1E293B" strokeWidth="2.2" />
          ))}
          {[49, 77, 133].map((x) => (
            <rect key={x} x={x} y="36" width="16" height="54" rx="3" fill="#1E293B" />
          ))}
        </g>
      );

    case 'acoustic-guitar':
      return (
        <g>
          <g transform="rotate(18 100 84)">
            <rect x="93" y="18" width="14" height="56" rx="3" fill="#78350F" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="100" cy="84" rx="28" ry="22" fill="#D97706" stroke="#1E293B" strokeWidth="2.6" />
            <ellipse cx="100" cy="116" rx="36" ry="30" fill="#D97706" stroke="#1E293B" strokeWidth="2.6" />
            <circle cx="100" cy="96" r="11" fill="#451A03" stroke="#FEF3C7" strokeWidth="2.2" />
          </g>
        </g>
      );

    case 'violin-drums':
      return (
        <g>
          {/* Snare drum + drumsticks + music note */}
          <ellipse cx="100" cy="70" rx="50" ry="18" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M50 70 V112 A50 18 0 0 0 150 112 V70" fill="#DC2626" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="60" y1="30" x2="108" y2="68" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="30" x2="92" y2="68" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'fireworks-lantern':
      return (
        <g>
          {/* Glowing festive red paper lantern with gold tassel */}
          <rect x="84" y="24" width="32" height="10" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <ellipse cx="100" cy="74" rx="44" ry="42" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="100" cy="74" rx="22" ry="42" fill="none" stroke="#FDE047" strokeWidth="2.6" />
          <rect x="84" y="114" width="32" height="10" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="100" y1="124" x2="100" y2="144" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'birthday-cake':
      return (
        <g>
          {/* Frosted layered birthday cake with 3 glowing candles */}
          {[76, 100, 124].map((x) => (
            <g key={x}>
              <rect x={x - 4} y="34" width="8" height="28" rx="3" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.8" />
              <ellipse cx={x} cy="24" rx="5" ry="9" fill="#FACC15" stroke="#EA580C" strokeWidth="1.6" />
            </g>
          ))}
          <rect x="44" y="62" width="112" height="72" rx="12" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M44 76 Q62 94 80 76 T116 76 T156 76 V62 H44 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="34" y="130" width="132" height="12" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'balloons-gift':
      return (
        <g>
          {/* Floating colorful balloons + wrapped ribbon gift box */}
          <ellipse cx="64" cy="50" rx="22" ry="26" fill="#EC4899" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="102" cy="40" rx="22" ry="26" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="136" cy="54" rx="20" ry="24" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="58" y="84" width="84" height="54" rx="8" fill="#A855F7" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="94" y="84" width="12" height="54" fill="#FDE047" />
          <rect x="58" y="104" width="84" height="12" fill="#FDE047" />
        </g>
      );

    default:
      return null;
  }
}
