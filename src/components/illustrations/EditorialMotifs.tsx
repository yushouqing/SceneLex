import type { VisualMotif } from '@/data/topics/types';

interface MotifProps {
  motif: VisualMotif;
  accent: string;
}

/**
 * Handcrafted Editorial Ligne-Claire SVG illustration glyphs drawn in a
 * normalized 140x108 local frame (centered at 70, 54).
 * Designed with zero English/Chinese text spoilers so Blind Recall stays pure.
 */
export function EditorialMotifGlyph({ motif, accent }: MotifProps) {
  switch (motif) {
    case 'wave-greeting':
    case 'speech-bubbles':
    case 'action-talk':
      return (
        <g>
          <rect x="18" y="16" width="66" height="44" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <polygon points="34,60 28,74 48,60" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="32" y1="33" x2="70" y2="33" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="32" y1="45" x2="58" y2="45" stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="60" y="46" width="62" height="38" rx="11" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="104,84 114,96 92,84" fill={accent} stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="74" y1="61" x2="108" y2="61" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="72" x2="98" y2="72" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'id-form':
    case 'document-seal':
    case 'car-license':
      return (
        <g>
          <rect x="18" y="18" width="104" height="72" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="18" y="18" width="104" height="18" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
          <rect x="28" y="44" width="28" height="34" rx="5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2" />
          <circle cx="42" cy="56" r="6" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M33 76 Q42 66 51 76 Z" fill={accent} />
          <line x1="66" y1="50" x2="110" y2="50" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="62" x2="102" y2="62" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="66" y1="74" x2="94" y2="74" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'school-building':
    case 'apartment-building':
    case 'city-skyline':
      return (
        <g>
          <polygon points="24,44 70,14 116,44" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="30" y="44" width="80" height="52" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="60" y="66" width="20" height="30" rx="3" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
          <rect x="38" y="54" width="14" height="14" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="88" y="54" width="14" height="14" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="70" cy="32" r="6" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'study-books':
    case 'library-books':
      return (
        <g>
          <rect x="24" y="24" width="24" height="68" rx="4" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
          <rect x="52" y="18" width="26" height="74" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
          <g transform="rotate(-12 96 56)">
            <rect x="84" y="24" width="24" height="68" rx="4" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
          </g>
          <line x1="16" y1="92" x2="124" y2="92" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'graduation-cap':
      return (
        <g>
          <polygon points="70,18 122,42 70,64 18,42" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 52 V76 Q70 92 100 76 V52" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
          <line x1="112" y1="46" x2="112" y2="82" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="112" cy="84" r="5" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.6" />
        </g>
      );

    case 'weather-sun':
      return (
        <g>
          <circle cx="56" cy="46" r="20" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={Number((56 + Math.cos(rad) * 25).toFixed(2))}
                y1={Number((46 + Math.sin(rad) * 25).toFixed(2))}
                x2={Number((56 + Math.cos(rad) * 32).toFixed(2))}
                y2={Number((46 + Math.sin(rad) * 32).toFixed(2))}
                stroke="#D97706"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <path d="M58 80 H112 Q122 80 122 70 Q122 60 110 58 Q106 44 90 46 Q78 48 76 58 Q62 58 58 70 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'telephone':
      return (
        <g>
          <rect x="44" y="14" width="52" height="82" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
          <rect x="51" y="24" width="38" height="56" rx="5" fill="#E0F2FE" />
          <circle cx="70" cy="44" r="10" fill={accent} stroke="#1E293B" strokeWidth="2" />
          <rect x="58" y="62" width="24" height="10" rx="5" fill="#16A34A" />
          <circle cx="70" cy="88" r="3" fill="#94A3B8" />
        </g>
      );

    case 'numbers-calc':
    case 'math-formula':
      return (
        <g>
          <rect x="34" y="14" width="72" height="82" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="44" y="24" width="52" height="20" rx="4" fill="#DCFCE7" stroke="#1E293B" strokeWidth="1.8" />
          {[52, 66, 80].map((y) =>
            [46, 63, 80].map((x) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="13"
                height="10"
                rx="3"
                fill={x === 80 && y === 80 ? accent : '#E2E8F0'}
                stroke="#1E293B"
                strokeWidth="1.4"
              />
            ))
          )}
        </g>
      );

    case 'ruler-measure':
      return (
        <g>
          <g transform="rotate(-18 70 54)">
            <rect x="16" y="38" width="108" height="32" rx="5" fill="#FDE047" stroke="#1E293B" strokeWidth="2.5" />
            {[28, 40, 52, 64, 76, 88, 100, 112].map((x, i) => (
              <line key={x} x1={x} y1="38" x2={x} y2={i % 2 === 0 ? '54' : '48'} stroke="#1E293B" strokeWidth="2.2" />
            ))}
          </g>
        </g>
      );

    case 'clock-time':
      return (
        <g>
          <circle cx="70" cy="54" r="36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="70" cy="54" r="29" fill="#F8FAFC" stroke={accent} strokeWidth="2" />
          <line x1="70" y1="54" x2="70" y2="34" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="70" y1="54" x2="88" y2="62" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="70" cy="54" r="3.5" fill="#1E293B" />
        </g>
      );

    case 'calendar-date':
      return (
        <g>
          <rect x="28" y="20" width="84" height="72" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="28" y="20" width="84" height="22" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="48" cy="20" r="4.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="92" cy="20" r="4.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.8" />
          {[54, 68, 80].map((y) => (
            <line key={y} x1="38" y1={y} x2="102" y2={y} stroke="#CBD5E1" strokeWidth="1.8" />
          ))}
          <circle cx="82" cy="68" r="8" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
        </g>
      );

    case 'shapes-colors':
    case 'fabric-pattern':
      return (
        <g>
          <circle cx="48" cy="48" r="24" fill="#EF4444" fillOpacity="0.85" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="64" y="26" width="44" height="44" rx="8" fill="#3B82F6" fillOpacity="0.85" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="70,46 98,90 42,90" fill="#FACC15" fillOpacity="0.92" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'compass-position':
    case 'map-pin':
      return (
        <g>
          <path d="M70 16 C50 16 38 30 38 48 C38 70 70 94 70 94 C70 94 102 70 102 48 C102 30 90 16 70 16 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="70" cy="46" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'money-wallet':
    case 'bank-vault':
      return (
        <g>
          <rect x="20" y="26" width="100" height="58" rx="10" fill="#DCFCE7" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="28" y="34" width="84" height="42" rx="6" fill="none" stroke="#15803D" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="70" cy="55" r="15" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
          <circle cx="104" cy="76" r="12" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'shopping-bag':
    case 'mall-store':
    case 'grocery-cart':
      return (
        <g>
          <path d="M52 34 V24 A18 18 0 0 1 88 24 V34" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 34 H108 L100 92 H40 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="52" y="52" width="36" height="20" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'family-people':
    case 'portrait-face':
    case 'baby-care':
      return (
        <g>
          <circle cx="48" cy="42" r="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M26 88 Q48 60 70 88 Z" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="88" cy="46" r="13" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M68 88 Q88 64 108 88 Z" fill="#0EA5E9" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'heart-emotion':
      return (
        <g>
          <path d="M70 88 C70 88 26 62 26 38 C26 24 38 16 50 16 C59 16 66 22 70 28 C74 22 81 16 90 16 C102 16 114 24 114 38 C114 62 70 88 70 88 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M42 36 Q46 28 54 30" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'house-home':
    case 'garden-yard':
      return (
        <g>
          <polygon points="22,50 70,16 118,50" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="34" y="50" width="72" height="44" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="60" y="64" width="20" height="30" rx="3" fill="#D97706" stroke="#1E293B" strokeWidth="2" />
          <rect x="42" y="60" width="12" height="12" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="86" y="60" width="12" height="12" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'key-lease':
    case 'hotel-key':
      return (
        <g>
          <circle cx="44" cy="54" r="20" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="44" cy="54" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <path d="M64 54 H116 M98 54 V68 M112 54 V72" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'dining-table':
    case 'sofa-living':
    case 'bed-bedroom':
    case 'park-bench':
      return (
        <g>
          <rect x="24" y="34" width="92" height="36" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="16" y="48" width="18" height="32" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="106" y="48" width="18" height="32" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="34" y="56" width="72" height="22" rx="5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="30" y1="80" x2="30" y2="92" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="110" y1="80" x2="110" y2="92" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'bath-tub':
    case 'toothbrush-hygiene':
      return (
        <g>
          <path d="M22 52 H118 V68 Q118 86 96 86 H44 Q22 86 22 68 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M36 52 V28 Q36 18 48 18 Q58 18 58 28" fill="none" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="76" cy="40" r="8" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="94" cy="34" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
          <circle cx="62" cy="44" r="5" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
        </g>
      );

    case 'broom-clean':
    case 'laundry-wash':
      return (
        <g>
          <rect x="34" y="18" width="72" height="76" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="34" y="18" width="72" height="18" rx="10" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="70" cy="64" r="22" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M50 66 Q60 56 70 66 T90 64 A22 22 0 0 1 50 66 Z" fill={accent} fillOpacity="0.6" />
        </g>
      );

    case 'wrench-repair':
    case 'hammer-tool':
    case 'factory-gear':
      return (
        <g>
          <path d="M40 78 L84 34" stroke="#64748B" strokeWidth="12" strokeLinecap="round" />
          <path d="M40 78 L84 34" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="94" cy="28" r="16" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="98" cy="24" r="6" fill="#FFFFFF" />
          <circle cx="36" cy="82" r="10" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'fruit-basket':
    case 'vegetables':
      return (
        <g>
          <circle cx="52" cy="48" r="20" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M52 28 Q58 18 66 22" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="88" cy="54" r="18" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M30 66 H110 L100 90 H40 Z" fill="#D97706" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
        </g>
      );

    case 'meat-protein':
    case 'fish-seafood':
    case 'burger-fastfood':
    case 'restaurant-plate':
      return (
        <g>
          <circle cx="70" cy="56" r="34" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="70" cy="56" r="24" fill="#FEF3C7" stroke="#CBD5E1" strokeWidth="1.8" />
          <ellipse cx="64" cy="54" rx="14" ry="10" fill={accent} stroke="#1E293B" strokeWidth="2" />
          <circle cx="82" cy="60" r="7" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
          <line x1="22" y1="30" x2="22" y2="82" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="118" y1="30" x2="118" y2="82" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'package-jar':
    case 'cooking-pot':
    case 'knife-utensil':
      return (
        <g>
          <rect x="34" y="42" width="72" height="46" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="28" y="34" width="84" height="12" rx="5" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M58 34 V26 H82 V34" fill="none" stroke="#1E293B" strokeWidth="3" />
          <line x1="20" y1="54" x2="34" y2="54" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="106" y1="54" x2="120" y2="54" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'tshirt-casual':
    case 'winter-coat':
    case 'pajamas-sleep':
    case 'hardhat-uniform':
    case 'sewing-needle':
      return (
        <g>
          <path d="M52 22 L32 30 L18 52 L34 60 L42 46 V88 H98 V46 L106 60 L122 52 L108 30 L88 22 Q70 34 52 22 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="70" y1="30" x2="70" y2="88" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="4 4" />
        </g>
      );

    case 'shoes-bag':
      return (
        <g>
          <path d="M24 68 Q34 40 58 42 L84 56 Q108 58 118 72 V84 H24 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="24" y="76" width="94" height="10" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'body-anatomy':
    case 'stethoscope-clinic':
    case 'thermometer-symptom':
      return (
        <g>
          <path d="M44 22 V50 A22 22 0 0 0 88 50 V22" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M66 72 V84 Q66 94 84 94 Q102 94 102 74 V64" fill="none" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="102" cy="58" r="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="102" cy="58" r="4.5" fill={accent} />
        </g>
      );

    case 'pill-pharmacy':
      return (
        <g transform="rotate(-30 70 54)">
          <rect x="30" y="38" width="80" height="32" rx="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M70 38 H94 A16 16 0 0 1 94 70 H70 Z" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'firstaid-cross':
    case 'hospital-bed':
    case 'tooth-dental':
      return (
        <g>
          <rect x="28" y="24" width="84" height="66" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M54 24 V16 H86 V24" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <rect x="62" y="38" width="16" height="38" rx="3" fill="#DC2626" />
          <rect x="51" y="49" width="38" height="16" rx="3" fill="#DC2626" />
        </g>
      );

    case 'traffic-light':
    case 'road-sign':
      return (
        <g>
          <rect x="50" y="14" width="40" height="80" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="70" cy="32" r="9" fill="#EF4444" />
          <circle cx="70" cy="54" r="9" fill="#FACC15" />
          <circle cx="70" cy="76" r="9" fill="#22C55E" />
        </g>
      );

    case 'mail-post':
      return (
        <g>
          <rect x="20" y="26" width="100" height="60" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M22 30 L70 62 L118 30" fill="none" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
          <rect x="92" y="36" width="18" height="16" rx="2" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.6" />
        </g>
      );

    case 'gavel-law':
    case 'shield-safety':
    case 'alert-disaster':
      return (
        <g>
          <path d="M70 16 L110 30 V56 C110 76 92 88 70 94 C48 88 30 76 30 56 V30 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M54 54 L65 65 L88 42" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'bus-transit':
    case 'car-sedan':
    case 'car-engine':
      return (
        <g>
          <path d="M22 64 L34 36 H102 L118 64 V80 H22 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="40,42 96,42 106,60 32,60" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <circle cx="44" cy="80" r="11" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="96" cy="80" r="11" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>
      );

    case 'airplane-travel':
      return (
        <g>
          <path d="M20 58 L114 26 L86 84 L66 64 L46 74 L52 58 Z" fill={accent} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="66" y1="64" x2="114" y2="26" stroke="#FFFFFF" strokeWidth="2.2" />
        </g>
      );

    case 'briefcase-job':
      return (
        <g>
          <path d="M52 34 V22 H88 V34" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <rect x="22" y="34" width="96" height="58" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <line x1="22" y1="58" x2="118" y2="58" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="60" y="52" width="20" height="14" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'laptop-office':
    case 'computer-web':
      return (
        <g>
          <rect x="28" y="20" width="84" height="54" rx="7" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="35" y="27" width="70" height="40" rx="3" fill="#E0F2FE" />
          <rect x="42" y="34" width="28" height="24" rx="3" fill={accent} />
          <line x1="78" y1="40" x2="98" y2="40" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="78" y1="52" x2="94" y2="52" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="20,74 120,74 126,88 14,88" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'plant-farm':
    case 'tree-flower':
    case 'solar-energy':
      return (
        <g>
          <line x1="70" y1="90" x2="70" y2="46" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
          <path d="M70 58 C46 58 34 42 42 26 C58 26 70 38 70 58 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M70 48 C94 48 106 32 98 18 C82 18 70 30 70 48 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="70" cy="90" rx="28" ry="6" fill="#D4A373" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'helmet-construction':
      return (
        <g>
          <path d="M30 68 A40 40 0 0 1 110 68 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="20" y="66" width="100" height="12" rx="6" fill="#EAB308" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="64" y="28" width="12" height="38" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'essay-pen':
    case 'action-write':
      return (
        <g>
          <rect x="26" y="18" width="66" height="76" rx="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="38" y1="36" x2="80" y2="36" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="38" y1="52" x2="78" y2="52" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="38" y1="68" x2="68" y2="68" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="rotate(35 100 58)">
            <rect x="94" y="24" width="14" height="58" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.2" />
            <polygon points="94,82 108,82 101,94" fill="#1E293B" />
          </g>
        </g>
      );

    case 'science-flask':
      return (
        <g>
          <path d="M58 18 H82 V40 L108 82 Q112 90 102 90 H38 Q28 90 32 82 L58 40 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M44 64 H96 L104 82 Q106 86 100 86 H40 Q34 86 36 82 Z" fill={accent} fillOpacity="0.85" />
          <circle cx="64" cy="74" r="4" fill="#FFFFFF" />
          <circle cx="78" cy="70" r="3" fill="#FFFFFF" />
        </g>
      );

    case 'globe-history':
    case 'planet-space':
      return (
        <g>
          <circle cx="70" cy="54" r="34" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.6" />
          <ellipse cx="70" cy="54" rx="16" ry="34" fill="none" stroke={accent} strokeWidth="2.2" />
          <line x1="36" y1="54" x2="104" y2="54" stroke={accent} strokeWidth="2.2" />
          <path d="M48 38 Q62 32 70 46 Q56 54 48 38 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" />
          <path d="M74 58 Q88 56 92 70 Q80 76 74 58 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" />
        </g>
      );

    case 'animal-wildlife':
      return (
        <g>
          <circle cx="44" cy="36" r="10" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="62" cy="26" r="10" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="82" cy="26" r="10" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="98" cy="38" r="10" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          <path d="M48 64 C48 48 92 48 92 64 C96 80 82 90 70 86 C58 90 44 80 48 64 Z" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'beach-wave':
      return (
        <g>
          <circle cx="94" cy="32" r="14" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M18 66 Q38 48 58 66 T98 66 T122 66 V90 H18 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M24 78 Q46 66 68 78 T116 78" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'camp-outdoor':
      return (
        <g>
          <polygon points="24,86 70,22 116,86" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="54,86 70,48 86,86" fill="#1E293B" />
        </g>
      );

    case 'ball-sport':
      return (
        <g>
          <circle cx="70" cy="54" r="32" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M38 54 H102 M70 22 V86 M46 32 Q62 54 46 76 M94 32 Q78 54 94 76" fill="none" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'camera-photo':
      return (
        <g>
          <rect x="24" y="32" width="92" height="58" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="46" y="20" width="38" height="16" rx="5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
          <circle cx="70" cy="61" r="20" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="70" cy="61" r="11" fill={accent} />
          <circle cx="66" cy="57" r="3.5" fill="#FFFFFF" />
        </g>
      );

    case 'music-note':
      return (
        <g>
          <path d="M56 76 V28 L102 20 V68" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="46" cy="78" rx="14" ry="10" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
          <ellipse cx="92" cy="70" rx="14" ry="10" fill={accent} stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'gift-holiday':
      return (
        <g>
          <rect x="28" y="42" width="84" height="50" rx="8" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="22" y="30" width="96" height="18" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="62" y="30" width="16" height="62" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <circle cx="58" cy="24" r="9" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <circle cx="82" cy="24" r="9" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'action-move':
      return (
        <g>
          <circle cx="70" cy="54" r="32" fill="#FEF3C7" stroke={accent} strokeWidth="2.6" />
          <path d="M46 54 H92 M78 40 L94 54 L78 68" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'action-check':
    default:
      return (
        <g>
          <circle cx="70" cy="54" r="32" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.6" />
          <path d="M52 55 L64 67 L88 41" fill="none" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}
