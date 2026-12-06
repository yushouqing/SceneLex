import type { ConcreteActionKey } from './types';

/**
 * Expressive human-character & dynamic motion action mini-scenes (`224x104`
 * storyboard frame) for the 4 bottom Action Tiles (A–D) across all 156 topics.
 * Zero English/Chinese text spoilers so Blind Recall stays pure!
 */
export function ActionVignetteIllustration({
  action,
  accent,
}: {
  action: ConcreteActionKey;
  accent: string;
}) {
  switch (action) {
    case 'act-greet':
      return (
        <g>
          {/* Two cheerful people waving & greeting */}
          <circle cx="76" cy="36" r="14" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M56 90 Q76 54 96 90 Z" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <path d="M88 64 L112 52" stroke="#FDBA74" strokeWidth="7" strokeLinecap="round" />
          <circle cx="150" cy="36" r="14" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M130 90 Q150 54 170 90 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M136 64 L114 52" stroke="#FED7AA" strokeWidth="7" strokeLinecap="round" />
          <path d="M112 22 V32 M100 26 L106 34 M124 26 L118 34" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'act-talk':
      return (
        <g>
          <circle cx="74" cy="46" r="15" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M52 94 Q74 62 96 94 Z" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <rect x="106" y="18" width="90" height="44" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="106,48 94,56 112,56" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <line x1="122" y1="34" x2="180" y2="34" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <line x1="122" y1="48" x2="164" y2="48" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'act-phone':
      return (
        <g>
          <circle cx="82" cy="46" r="15" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M60 94 Q82 62 104 94 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="116" y="22" width="38" height="64" rx="8" fill="#1E293B" />
          <rect x="122" y="30" width="26" height="44" rx="4" fill="#38BDF8" />
          <path d="M164 40 A14 14 0 0 1 164 62 M174 32 A24 24 0 0 1 174 70" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'act-write':
      return (
        <g>
          <rect x="52" y="18" width="84" height="74" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="66" y1="36" x2="120" y2="36" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="66" y1="52" x2="112" y2="52" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="66" y1="68" x2="104" y2="68" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          {/* Tilted bright yellow pencil writing */}
          <g transform="rotate(-38 154 52)">
            <rect x="124" y="44" width="66" height="14" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
            <polygon points="124,44 108,51 124,58" fill="#FED7AA" stroke="#1E293B" strokeWidth="2" />
          </g>
        </g>
      );

    case 'act-read':
      return (
        <g>
          <path d="M56 32 Q86 22 114 36 Q142 22 172 32 V86 Q142 76 114 88 Q86 76 56 86 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="114" y1="36" x2="114" y2="88" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="70" y1="48" x2="102" y2="48" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="70" y1="62" x2="98" y2="62" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="126" y1="48" x2="158" y2="48" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="126" y1="62" x2="154" y2="62" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'act-shop':
      return (
        <g>
          <rect x="44" y="28" width="76" height="50" rx="8" fill="#16A34A" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="44" y="42" width="76" height="12" fill="#1E293B" />
          <rect x="54" y="60" width="22" height="10" rx="3" fill="#FDE047" />
          <path d="M138 36 V26 A14 14 0 0 1 166 26 V36" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <polygon points="128,36 176,36 170,88 134,88" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'act-cook':
      return (
        <g>
          <path d="M88 26 Q92 14 88 8 M112 24 Q116 12 112 6 M136 26 Q140 14 136 8" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 48 H154 L146 86 H70 Z" fill="#DC2626" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="154" y1="56" x2="190" y2="44" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <line x1="78" y1="22" x2="112" y2="54" stroke="#B45309" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      );

    case 'act-eat':
      return (
        <g>
          <circle cx="114" cy="54" r="36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="114" cy="54" r="24" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <line x1="58" y1="24" x2="58" y2="86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="170" y1="24" x2="170" y2="86" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'act-clean':
      return (
        <g>
          <rect x="64" y="42" width="60" height="44" rx="10" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="144" cy="40" r="14" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <circle cx="166" cy="58" r="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <path d="M160 22 L164 30 L172 34 L164 38 L160 46 L156 38 L148 34 L156 30 Z" fill="#FACC15" />
        </g>
      );

    case 'act-repair':
      return (
        <g>
          <g transform="rotate(-24 114 54)">
            <rect x="66" y="44" width="96" height="18" rx="7" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="64" cy="53" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="64" cy="53" r="7" fill="#FFFFFF" />
          </g>
          <path d="M162 24 L176 38 M174 24 L160 38" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'act-dress':
      return (
        <g>
          <path d="M96 20 Q114 10 132 20" fill="none" stroke="#64748B" strokeWidth="3.5" />
          <path d="M84 32 L58 46 L68 68 L80 62 V88 H148 V62 L160 68 L170 46 L144 32 Z" fill={accent} stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'act-wash':
      return (
        <g>
          <rect x="74" y="16" width="80" height="76" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="114" cy="58" r="24" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M94 60 Q104 50 114 60 T134 60" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
        </g>
      );

    case 'act-care':
      return (
        <g>
          <rect x="68" y="24" width="92" height="64" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="108" y="38" width="12" height="36" rx="3" fill="#EF4444" />
          <rect x="96" y="50" width="36" height="12" rx="3" fill="#EF4444" />
          <path d="M44 58 L62 58 M166 58 L184 58" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'act-drive':
      return (
        <g>
          <path d="M62 54 L78 32 H132 L148 54 Z" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="46" y="52" width="122" height="30" rx="10" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="76" cy="84" r="11" fill="#1E293B" />
          <circle cx="140" cy="84" r="11" fill="#1E293B" />
          <path d="M174 60 H196 M180 72 H196" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'act-transit':
      return (
        <g>
          <rect x="52" y="24" width="118" height="58" rx="12" fill="#7C3AED" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="64" y="34" width="28" height="20" rx="4" fill="#BAE6FD" />
          <rect x="100" y="34" width="28" height="20" rx="4" fill="#BAE6FD" />
          <rect x="136" y="34" width="24" height="20" rx="4" fill="#BAE6FD" />
          <circle cx="80" cy="84" r="10" fill="#1E293B" />
          <circle cx="144" cy="84" r="10" fill="#1E293B" />
        </g>
      );

    case 'act-navigate':
      return (
        <g>
          <path d="M46 80 Q96 22 146 66 T186 30" fill="none" stroke="#0284C7" strokeWidth="5" strokeDasharray="10 6" strokeLinecap="round" />
          <polygon points="186,30 168,28 180,44" fill="#0284C7" />
          <circle cx="48" cy="78" r="10" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'act-work':
      return (
        <g>
          <rect x="60" y="22" width="96" height="56" rx="8" fill="#1E293B" />
          <rect x="68" y="30" width="80" height="40" rx="4" fill="#E0F2FE" />
          <polyline points="78,60 96,44 114,52 138,36" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="46" y="80" width="124" height="10" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'act-team':
      return (
        <g>
          {[72, 114, 156].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="36" r="13" fill={i === 1 ? '#FDBA74' : '#FED7AA'} stroke="#1E293B" strokeWidth="2.2" />
              <path d={`M${x - 18} 88 Q${x} 54 ${x + 18} 88 Z`} fill={i === 0 ? '#2563EB' : i === 1 ? accent : '#16A34A'} stroke="#1E293B" strokeWidth="2.2" />
            </g>
          ))}
        </g>
      );

    case 'act-plant':
      return (
        <g>
          <path d="M56 84 Q114 68 172 84 Z" fill="#92400E" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="114" y1="80" x2="114" y2="34" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          <path d="M114 54 Q84 36 82 54 Q98 66 114 54 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
          <path d="M114 46 Q144 28 146 46 Q130 58 114 46 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'act-lab':
      return (
        <g>
          <path d="M98 18 H126 V42 L152 86 H72 L98 42 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M84 66 H140 L150 84 H74 Z" fill="#34D399" />
          <circle cx="108" cy="36" r="5" fill="#38BDF8" />
          <circle cx="122" cy="24" r="4" fill="#FACC15" />
        </g>
      );

    case 'act-space':
      return (
        <g>
          <circle cx="76" cy="54" r="24" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="112" cy="54" rx="68" ry="22" transform="rotate(-14 112 54)" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="7 5" />
          <circle cx="164" cy="38" r="10" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'act-wildlife':
      return (
        <g>
          <path d="M52 64 Q80 34 112 54 Q142 34 172 64 Q142 74 112 66 Q82 74 52 64 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="112" cy="44" r="10" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'act-eco':
      return (
        <g>
          <circle cx="114" cy="54" r="34" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3.5" strokeDasharray="18 8" />
          <path d="M100 68 C100 44 118 34 132 36 C132 58 118 70 100 68 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'act-run-sport':
      return (
        <g>
          {/* Energetic runner / athlete in motion + ball */}
          <circle cx="96" cy="26" r="11" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M94 38 L86 62 L64 84 M86 62 L114 78 M92 46 L120 40 M92 46 L72 56" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="154" cy="68" r="16" fill="#F97316" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M44 46 H66 M40 60 H60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'act-water-snow':
      return (
        <g>
          <path d="M36 72 Q68 50 100 72 T164 72 T196 72" fill="none" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" />
          <path d="M78 58 Q112 34 148 56 Q114 68 78 58 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="112" cy="36" r="9" fill="#FDBA74" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'act-photo-music':
      return (
        <g>
          <rect x="46" y="34" width="66" height="48" rx="8" fill="#1E293B" />
          <circle cx="79" cy="58" r="15" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="146" cy="70" r="10" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <path d="M156 70 V26 L184 20 V64" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="174" cy="64" r="10" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'act-celebrate':
      return (
        <g>
          {/* Two clinking celebration glasses + confetti stars */}
          <polygon points="74,34 100,34 94,64 80,64" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="87" y1="64" x2="87" y2="86" stroke="#1E293B" strokeWidth="3" />
          <polygon points="124,34 150,34 144,64 130,64" fill="#FB7185" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="137" y1="64" x2="137" y2="86" stroke="#1E293B" strokeWidth="3" />
          <path d="M112 16 V28 M98 22 L106 30 M126 22 L118 30" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'act-check':
    default:
      return (
        <g>
          <circle cx="114" cy="54" r="34" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
          <polyline points="96,54 110,68 136,38" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}
