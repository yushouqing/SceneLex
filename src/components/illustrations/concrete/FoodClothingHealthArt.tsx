import type { ConcreteObjectKey } from './types';

/**
 * Full-color Editorial Ligne-Claire concrete illustrations (200x160 local stage)
 * for Food, Cooking, Clothing & Health domains.
 */
export function renderFoodClothingHealthObject(subject: ConcreteObjectKey, accent: string) {
  switch (subject) {
    case 'red-apple':
      return (
        <g>
          <path d="M100 50 C70 36 44 64 50 100 C54 128 76 142 96 134 C100 132 100 132 104 134 C124 142 146 128 150 100 C156 64 130 36 100 50 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M70 68 Q64 82 70 96" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.6" />
          <path d="M100 50 Q102 30 112 22" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M102 38 Q128 24 138 42 Q120 52 102 38 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'yellow-banana':
      return (
        <g>
          <path d="M44 106 C64 134 128 136 156 84 C162 72 156 54 146 46 C138 78 96 104 52 94 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M56 86 C86 108 132 96 146 46 C140 36 128 36 124 44 C112 72 80 86 56 86 Z" fill="#FDE047" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="136" y="34" width="12" height="14" rx="3" fill="#78350F" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'strawberry':
      return (
        <g>
          <path d="M62 56 C56 96 82 138 100 140 C118 138 144 96 138 56 C122 44 78 44 62 56 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.8" />
          {/* Crown leaves */}
          <path d="M66 54 L84 42 L100 54 L116 42 L134 54 L116 62 L100 56 L84 62 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Golden seeds */}
          {[[82, 78], [100, 74], [118, 78], [90, 98], [110, 98], [100, 118]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.5" ry="4" fill="#FEF08A" />
          ))}
        </g>
      );

    case 'watermelon':
      return (
        <g>
          <path d="M32 68 A68 68 0 0 0 168 68 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M42 68 A58 58 0 0 0 158 68 Z" fill="#FFFFFF" />
          <path d="M48 68 A52 52 0 0 0 152 68 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
          {[[76, 86], [100, 96], [124, 86], [90, 78], [112, 78]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="3" ry="5" fill="#1E293B" />
          ))}
        </g>
      );

    case 'grapes-citrus':
      return (
        <g>
          {/* Purple grape cluster + orange slice */}
          <path d="M84 36 Q94 22 106 24" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          {[[72, 56], [94, 56], [116, 56], [82, 76], [104, 76], [93, 96], [93, 116]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="13" fill="#9333EA" stroke="#1E293B" strokeWidth="2.2" />
          ))}
          <circle cx="144" cy="108" r="28" fill="#F97316" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="144" cy="108" r="21" fill="#FED7AA" />
        </g>
      );

    case 'carrot-broccoli':
      return (
        <g>
          {/* Bright orange carrot + leafy green broccoli */}
          <polygon points="34,126 98,52 116,70" fill="#F97316" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M104 54 L120 30 M110 60 L132 46" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
          {/* Broccoli floret */}
          <rect x="132" y="102" width="18" height="36" rx="6" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="126" cy="90" r="18" fill="#16A34A" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="152" cy="88" r="18" fill="#15803D" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="140" cy="74" r="17" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'tomato-corn':
      return (
        <g>
          {/* Glossy red tomato + golden corn cob */}
          <circle cx="72" cy="96" r="36" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M56 64 L72 56 L88 64 L76 70 L72 64 L68 70 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="144" cy="84" rx="20" ry="44" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M122 92 Q132 134 144 134 Q156 134 166 92 Q154 114 144 114 Q134 114 122 92 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'steak-poultry':
      return (
        <g>
          {/* Plated roast chicken drumstick & herbs */}
          <ellipse cx="100" cy="108" rx="68" ry="30" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M54 90 C54 64 106 58 126 84 C132 94 122 112 96 112 C68 112 54 104 54 90 Z" fill="#D97706" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="122" y="86" width="30" height="12" rx="5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="152" cy="88" r="7" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2" />
          <circle cx="152" cy="97" r="7" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'salmon-shrimp':
      return (
        <g>
          {/* Vivid pink salmon fillet with white marbling + lemon slice */}
          <path d="M36 96 Q74 44 156 62 L166 108 Q100 124 36 96 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M64 78 Q88 90 102 104 M94 70 Q118 82 134 100 M124 66 Q142 78 154 96" fill="none" stroke="#FFE4E6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="54" cy="116" r="18" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'grocery-cart':
      return (
        <g>
          <path d="M28 42 H48 L64 108 H150 L166 56 H54" fill="#E0F2FE" fillOpacity="0.65" stroke="#1E293B" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="84" cy="64" r="12" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
          <rect x="104" y="46" width="22" height="32" rx="4" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
          <circle cx="78" cy="128" r="11" fill="#1E293B" />
          <circle cx="140" cy="128" r="11" fill="#1E293B" />
        </g>
      );

    case 'milk-jar':
      return (
        <g>
          {/* Milk carton + glass honey jar */}
          <polygon points="48,54 68,28 96,28 106,54" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="48" y="54" width="58" height="80" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="48" y="76" width="58" height="28" fill="#0284C7" />
          {/* Amber jar right */}
          <rect x="122" y="56" width="40" height="12" rx="4" fill="#DC2626" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="116" y="68" width="52" height="66" rx="14" fill="#FDE047" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'kitchen-scale':
      return (
        <g>
          <path d="M56 44 H144 L132 62 H68 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="92" y="62" width="16" height="18" fill="#64748B" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="48" y="78" width="104" height="60" rx="14" fill={accent} stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="100" cy="108" r="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="100" y1="108" x2="114" y2="96" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'cooking-pot':
      return (
        <g>
          <path d="M74 36 Q78 22 74 14 M100 34 Q104 20 100 12 M126 36 Q130 22 126 14" fill="none" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M44 64 H156 L148 130 A14 14 0 0 1 134 140 H66 A14 14 0 0 1 52 130 Z" fill="#DC2626" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="100" cy="60" rx="60" ry="12" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="90" y="42" width="20" height="10" rx="4" fill="#1E293B" />
          <rect x="26" y="72" width="18" height="12" rx="5" fill="#1E293B" />
          <rect x="156" y="72" width="18" height="12" rx="5" fill="#1E293B" />
        </g>
      );

    case 'chef-knife':
      return (
        <g>
          {/* Wooden cutting board + steel chef knife */}
          <rect x="30" y="54" width="140" height="84" rx="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="48" cy="72" r="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <g transform="rotate(-14 104 88)">
            <path d="M44 82 L122 68 V96 Q82 104 44 82 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.6" />
            <rect x="122" y="74" width="44" height="16" rx="6" fill="#1E293B" />
          </g>
        </g>
      );

    case 'burger-fries':
      return (
        <g>
          {/* Juicy burger + fries */}
          <path d="M36 74 A46 34 0 0 1 128 74 Z" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M32 82 Q48 92 64 82 T96 82 T132 82" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <rect x="34" y="88" width="96" height="16" rx="7" fill="#78350F" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="38" y="104" width="88" height="18" rx="8" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.5" />
          {/* Red fries box */}
          <rect x="142" y="42" width="8" height="36" rx="3" fill="#FDE047" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="152" y="34" width="8" height="44" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="162" y="44" width="8" height="34" rx="3" fill="#FDE047" stroke="#1E293B" strokeWidth="1.6" />
          <polygon points="136,74 176,74 170,126 142,126" fill="#DC2626" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'pizza-slice':
      return (
        <g>
          <polygon points="100,22 162,130 38,130" fill="#FDE047" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 126 Q100 144 168 126" fill="none" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
          <circle cx="96" cy="74" r="11" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
          <circle cx="118" cy="102" r="11" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
          <circle cx="78" cy="106" r="10" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="104" cy="90" rx="7" ry="4" fill="#16A34A" />
        </g>
      );

    case 'restaurant-dish':
      return (
        <g>
          {/* Covered silver cloche & cutlery */}
          <path d="M44 104 A56 54 0 0 1 156 104 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="100" cy="44" r="9" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="28" y="104" width="144" height="14" rx="7" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M68 78 Q82 62 104 64" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'tshirt-casual':
      return (
        <g>
          <path d="M70 28 L30 50 L44 82 L64 72 V136 H136 V72 L156 82 L170 50 L130 28 Q100 44 70 28 Z" fill={accent} stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M76 30 Q100 46 124 30" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="108" y="64" width="18" height="20" rx="3" fill="#FFFFFF" fillOpacity="0.35" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'winter-coat':
      return (
        <g>
          <path d="M68 24 L30 48 L42 120 L60 116 V140 H140 V116 L158 120 L170 48 L132 24 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M76 24 L100 62 L124 24" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="100" y1="62" x2="100" y2="140" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="90" cy="84" r="4" fill="#FACC15" />
          <circle cx="90" cy="108" r="4" fill="#FACC15" />
        </g>
      );

    case 'suit-dress':
      return (
        <g>
          {/* Tailored blazer & tie */}
          <path d="M64 26 L36 48 L48 134 H152 L164 48 L136 26 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="78,26 100,82 122,26" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <polygon points="94,32 106,32 103,78 100,88 97,78" fill="#DC2626" />
        </g>
      );

    case 'pajamas-robe':
      return (
        <g>
          <path d="M66 28 L34 52 L48 84 L64 76 V136 H136 V76 L152 84 L166 52 L134 28 Z" fill="#A5B4FC" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="82" cy="70" r="6" fill="#FDE047" />
          <circle cx="116" cy="96" r="6" fill="#FDE047" />
          <circle cx="84" cy="116" r="6" fill="#FDE047" />
        </g>
      );

    case 'safety-vest':
      return (
        <g>
          <path d="M66 26 H86 L100 54 L114 26 H134 L152 54 V136 H48 V54 Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="48" y="84" width="104" height="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="48" y="108" width="104" height="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.6" />
        </g>
      );

    case 'sneakers-shoes':
      return (
        <g>
          <path d="M30 108 C30 78 58 60 76 50 L96 76 C118 76 144 82 164 98 C172 106 172 118 164 124 H36 C30 124 30 116 30 108 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="28" y="114" width="144" height="16" rx="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M84 74 L98 66 M94 84 L108 76" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'handbag-hat':
      return (
        <g>
          {/* Structured leather handbag + sunglasses */}
          <path d="M74 58 V40 A26 26 0 0 1 126 40 V58" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <rect x="42" y="56" width="116" height="80" rx="16" fill="#D97706" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M42 84 H158" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="92" y="76" width="16" height="18" rx="4" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'fabric-swatch':
      return (
        <g>
          {/* Plaid & polka-dot folded fabric swatches */}
          <rect x="34" y="34" width="84" height="92" rx="10" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="62" y1="34" x2="62" y2="126" stroke="#0284C7" strokeWidth="6" strokeOpacity="0.6" />
          <line x1="34" y1="74" x2="118" y2="74" stroke="#0284C7" strokeWidth="6" strokeOpacity="0.6" />
          <rect x="86" y="48" width="80" height="86" rx="10" fill="#FDA4AF" stroke="#1E293B" strokeWidth="2.6" />
          {[[106, 70], [142, 70], [124, 92], [106, 114], [142, 114]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="6" fill="#FFFFFF" />
          ))}
        </g>
      );

    case 'sewing-spool':
      return (
        <g>
          <rect x="52" y="32" width="60" height="14" rx="5" fill="#D97706" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="60" y="46" width="44" height="72" fill="#E11D48" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="52" y="118" width="60" height="14" rx="5" fill="#D97706" stroke="#1E293B" strokeWidth="2.4" />
          {/* Sewing needle + flowing thread */}
          <line x1="146" y1="26" x2="126" y2="128" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M104 94 C132 104 166 86 154 58" fill="none" stroke="#E11D48" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'washing-machine':
      return (
        <g>
          <rect x="44" y="20" width="112" height="122" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <line x1="44" y1="48" x2="156" y2="48" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="136" cy="34" r="6" fill={accent} stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="100" cy="96" r="34" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
          <path d="M72 100 Q86 88 100 100 T128 100 A28 28 0 0 1 72 100 Z" fill="#0284C7" />
        </g>
      );

    case 'body-silhouette':
      return (
        <g>
          {/* Friendly anatomy figure */}
          <circle cx="100" cy="38" r="18" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M76 62 H124 L138 102 L124 106 L118 82 V140 H104 V108 H96 V140 H82 V82 L76 106 L62 102 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="100" cy="78" r="6" fill="#EF4444" />
        </g>
      );

    case 'toothbrush-soap':
      return (
        <g>
          {/* Toothbrush with mint paste + soap bar */}
          <g transform="rotate(-18 100 84)">
            <rect x="26" y="76" width="144" height="14" rx="7" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="130" y="56" width="34" height="20" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <path d="M132 54 Q146 42 162 54 Z" fill="#34D399" stroke="#1E293B" strokeWidth="1.8" />
          </g>
          <circle cx="52" cy="48" r="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="72" cy="36" r="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
        </g>
      );

    case 'thermometer':
      return (
        <g>
          <g transform="rotate(35 100 82)">
            <rect x="88" y="20" width="24" height="106" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
            <circle cx="100" cy="122" r="20" fill="#EF4444" stroke="#1E293B" strokeWidth="2.8" />
            <rect x="95" y="46" width="10" height="72" rx="5" fill="#EF4444" />
          </g>
        </g>
      );

    case 'stethoscope':
      return (
        <g>
          <path d="M56 30 V72 A38 38 0 0 0 132 72 V30" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M94 110 V126 A22 22 0 0 0 144 120 V94" fill="none" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="144" cy="86" r="16" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="144" cy="86" r="8" fill="#2563EB" />
        </g>
      );

    case 'medicine-pills':
      return (
        <g>
          {/* Prescription amber bottle + two-tone capsule */}
          <rect x="46" y="34" width="58" height="14" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="42" y="48" width="66" height="86" rx="10" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="52" y="68" width="46" height="44" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M75 78 V102 M63 90 H87" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          {/* Two-tone capsule */}
          <g transform="rotate(-28 144 106)">
            <rect x="118" y="92" width="52" height="24" rx="12" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
            <path d="M144 92 H158 A12 12 0 0 1 158 116 H144 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          </g>
        </g>
      );

    case 'firstaid-kit':
      return (
        <g>
          <path d="M78 46 V32 H122 V46" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
          <rect x="34" y="46" width="132" height="90" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="88" y="64" width="24" height="54" rx="4" fill="#DC2626" />
          <rect x="73" y="79" width="54" height="24" rx="4" fill="#DC2626" />
        </g>
      );

    case 'dental-tooth':
      return (
        <g>
          <path d="M62 36 C46 50 48 86 64 104 L74 138 C82 142 90 120 100 112 C110 120 118 142 126 138 L136 104 C152 86 154 50 138 36 C122 24 108 38 100 38 C92 38 78 24 62 36 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M144 36 L148 46 L158 50 L148 54 L144 64 L140 54 L130 50 L140 46 Z" fill="#38BDF8" />
        </g>
      );

    case 'ambulance':
      return (
        <g>
          <rect x="82" y="32" width="24" height="12" rx="5" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
          <path d="M26 44 H122 L152 72 L172 78 V116 H26 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="122,52 146,74 122,74" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="66" y="60" width="14" height="36" rx="2" fill="#DC2626" />
          <rect x="55" y="71" width="36" height="14" rx="2" fill="#DC2626" />
          <circle cx="62" cy="118" r="15" fill="#1E293B" />
          <circle cx="62" cy="118" r="6" fill="#CBD5E1" />
          <circle cx="144" cy="118" r="15" fill="#1E293B" />
          <circle cx="144" cy="118" r="6" fill="#CBD5E1" />
        </g>
      );

    case 'hospital-bed':
      return (
        <g>
          <rect x="30" y="54" width="12" height="84" rx="5" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="158" y="76" width="12" height="62" rx="5" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="42" y="88" width="116" height="28" rx="8" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="46" y="70" width="34" height="18" rx="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          {/* IV stand */}
          <line x1="146" y1="24" x2="146" y2="88" stroke="#475569" strokeWidth="3.5" />
          <rect x="136" y="34" width="18" height="26" rx="5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    default:
      return null;
  }
}
