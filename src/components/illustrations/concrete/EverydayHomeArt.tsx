import type { ConcreteObjectKey } from './types';

/**
 * Full-color Editorial Ligne-Claire concrete illustrations (200x160 local stage,
 * centered at 100, 80) for Everyday Language, People & Housing domains.
 */
export function renderEverydayHomeObject(subject: ConcreteObjectKey, accent: string) {
  switch (subject) {
    case 'handshake':
      return (
        <g>
          {/* Two warm sleeves & clasping hands */}
          <path d="M18 68 L62 56 L78 86 L24 106 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M182 68 L138 56 L122 86 L176 106 Z" fill={accent} stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M58 64 Q86 48 118 62 L134 84 Q112 108 82 104 L58 88 Z" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M84 82 Q100 94 118 82 M88 92 Q104 102 118 92" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
          {/* Friendly sparkle lines above */}
          <path d="M100 22 V36 M74 30 L82 40 M126 30 L118 40" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'speech-chat':
      return (
        <g>
          {/* Two expressive characters chatting with bubbles */}
          <circle cx="52" cy="96" r="20" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M36 90 Q52 72 68 90" fill="#1E293B" />
          <circle cx="46" cy="96" r="2.2" fill="#1E293B" />
          <circle cx="58" cy="96" r="2.2" fill="#1E293B" />
          <path d="M46 104 Q52 110 58 104" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 144 Q52 116 78 144 Z" fill={accent} stroke="#1E293B" strokeWidth="2.5" />

          <circle cx="148" cy="96" r="20" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M130 92 Q148 70 166 92" fill="#78350F" />
          <circle cx="142" cy="96" r="2.2" fill="#1E293B" />
          <circle cx="154" cy="96" r="2.2" fill="#1E293B" />
          <path d="M142 104 Q148 110 154 104" fill="none" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M122 144 Q148 116 174 144 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />

          {/* Colorful chat bubbles */}
          <rect x="44" y="20" width="66" height="36" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="58,56 50,68 70,56" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="66" cy="38" r="4" fill={accent} />
          <circle cx="78" cy="38" r="4" fill={accent} />
          <circle cx="90" cy="38" r="4" fill={accent} />

          <rect x="96" y="42" width="62" height="32" rx="11" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="110" y1="54" x2="144" y2="54" stroke="#D97706" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="110" y1="64" x2="134" y2="64" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );

    case 'id-passport':
      return (
        <g>
          {/* Crisp ID / Passport card with photo + gold emblem */}
          <rect x="26" y="28" width="148" height="104" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="26" y="28" width="148" height="24" rx="12" fill={accent} stroke="#1E293B" strokeWidth="2.5" />
          <rect x="40" y="64" width="42" height="52" rx="6" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="61" cy="82" r="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M46 112 Q61 95 76 112 Z" fill="#2563EB" />
          <line x1="94" y1="74" x2="156" y2="74" stroke="#1E293B" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="94" y1="90" x2="146" y2="90" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="94" y1="106" x2="136" y2="106" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="152" cy="112" r="11" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'school-hall':
      return (
        <g>
          {/* Red-brick school building with clock tower & trees */}
          <polygon points="36,70 100,26 164,70" fill="#DC2626" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="44" y="70" width="112" height="72" fill="#FEF2F2" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="86" y="100" width="28" height="42" rx="4" fill="#B45309" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="56" y="84" width="20" height="20" rx="3" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="124" y="84" width="20" height="20" rx="3" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <circle cx="100" cy="52" r="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <path d="M100 52 V45 M100 52 L106 55" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          {/* Flag on roof */}
          <line x1="100" y1="10" x2="100" y2="28" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="100,10 124,16 100,22" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.6" />
          {/* Shrubs */}
          <circle cx="34" cy="134" r="14" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
          <circle cx="166" cy="134" r="14" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'book-stack':
      return (
        <g>
          {/* Open textbook + colorful stacked volumes + pencil */}
          <rect x="34" y="108" width="132" height="24" rx="5" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="44" y="84" width="112" height="24" rx="5" fill="#16A34A" stroke="#1E293B" strokeWidth="2.5" />
          {/* Open book on top */}
          <path d="M44 40 Q72 30 100 44 Q128 30 156 40 V82 Q128 72 100 84 Q72 72 44 82 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="100" y1="44" x2="100" y2="84" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="56" y1="54" x2="88" y2="54" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="65" x2="84" y2="65" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="54" x2="144" y2="54" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="65" x2="138" y2="65" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          {/* Bookmark ribbon */}
          <polygon points="122,40 132,40 132,76 127,68 122,76" fill="#EF4444" />
        </g>
      );

    case 'backpack':
      return (
        <g>
          <path d="M80 34 Q100 16 120 34" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <rect x="50" y="34" width="100" height="106" rx="28" fill={accent} stroke="#1E293B" strokeWidth="2.8" />
          <path d="M52 68 Q100 84 148 68" fill="none" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="66" y="88" width="68" height="38" rx="10" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="76" y1="98" x2="124" y2="98" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="76" r="5" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'sun-clouds':
      return (
        <g>
          {/* Glowing golden sun + fluffy clouds */}
          <circle cx="76" cy="64" r="30" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
            const rad = (d * Math.PI) / 180;
            return (
              <line
                key={d}
                x1={Number((76 + Math.cos(rad) * 36).toFixed(2))}
                y1={Number((64 + Math.sin(rad) * 36).toFixed(2))}
                x2={Number((76 + Math.cos(rad) * 46).toFixed(2))}
                y2={Number((64 + Math.sin(rad) * 46).toFixed(2))}
                stroke="#EA580C"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            );
          })}
          <path d="M78 122 H158 A18 18 0 0 0 156 86 A26 26 0 0 0 106 80 A18 18 0 0 0 78 122 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
        </g>
      );

    case 'rain-umbrella':
      return (
        <g>
          {/* Open colorful umbrella + raindrops */}
          <path d="M36 78 A64 52 0 0 1 164 78 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M68 78 A32 48 0 0 1 132 78 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M100 78 V128 A12 12 0 0 1 76 128" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="100" y1="20" x2="100" y2="28" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          {[46, 78, 134, 158].map((x, i) => (
            <path key={i} d={`M${x} ${24 + (i % 2) * 10} Q${x + 4} ${36 + (i % 2) * 10} ${x} ${42 + (i % 2) * 10} Q${x - 4} ${36 + (i % 2) * 10} ${x} ${24 + (i % 2) * 10} Z`} fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
          ))}
        </g>
      );

    case 'snow-flake':
      return (
        <g>
          {/* Cheerful snowman + sparkling snowflakes */}
          <circle cx="100" cy="112" r="30" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <circle cx="100" cy="64" r="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="80" y="34" width="40" height="10" rx="3" fill="#1E293B" />
          <rect x="86" y="16" width="28" height="20" rx="3" fill="#1E293B" />
          <circle cx="93" cy="60" r="2.5" fill="#1E293B" />
          <circle cx="107" cy="60" r="2.5" fill="#1E293B" />
          <polygon points="100,64 118,68 100,72" fill="#F97316" stroke="#1E293B" strokeWidth="1.6" />
          {/* Red scarf */}
          <rect x="80" y="80" width="40" height="10" rx="4" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
          <rect x="108" y="88" width="10" height="24" rx="3" fill="#DC2626" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="42" cy="46" r="5" fill="#93C5FD" />
          <circle cx="158" cy="54" r="6" fill="#93C5FD" />
        </g>
      );

    case 'smartphone':
      return (
        <g>
          <rect x="64" y="18" width="72" height="124" rx="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2.6" />
          <rect x="72" y="32" width="56" height="90" rx="6" fill="#E0F2FE" />
          {/* Colorful UI bubbles on screen */}
          <rect x="78" y="42" width="32" height="14" rx="5" fill={accent} />
          <rect x="90" y="64" width="32" height="14" rx="5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="100" cy="102" r="12" fill="#16A34A" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M95 102 Q100 107 105 99" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="132" r="4" fill="#64748B" />
        </g>
      );

    case 'calculator':
      return (
        <g>
          <rect x="52" y="18" width="96" height="124" rx="14" fill="#334155" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="64" y="30" width="72" height="28" rx="6" fill="#BBF7D0" stroke="#1E293B" strokeWidth="2" />
          <line x1="108" y1="44" x2="128" y2="44" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={64 + col * 19}
                y={68 + row * 21}
                width="14"
                height="15"
                rx="4"
                fill={col === 3 ? '#F59E0B' : '#FFFFFF'}
                stroke="#1E293B"
                strokeWidth="1.6"
              />
            ))
          )}
        </g>
      );

    case 'ruler-tape':
      return (
        <g>
          {/* Crisp wooden ruler + yellow tape measure */}
          <g transform="rotate(-18 100 84)">
            <rect x="20" y="62" width="160" height="36" rx="6" fill="#FDE047" stroke="#1E293B" strokeWidth="2.6" />
            {[36, 52, 68, 84, 100, 116, 132, 148, 164].map((x, idx) => (
              <line key={x} x1={x} y1="62" x2={x} y2={idx % 2 === 0 ? 80 : 74} stroke="#1E293B" strokeWidth="2.4" />
            ))}
          </g>
        </g>
      );

    case 'wall-clock':
      return (
        <g>
          <circle cx="100" cy="80" r="56" fill={accent} stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="100" cy="80" r="46" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => {
            const r = (d * Math.PI) / 180;
            return (
              <line
                key={d}
                x1={Number((100 + Math.cos(r) * 35).toFixed(2))}
                y1={Number((80 + Math.sin(r) * 35).toFixed(2))}
                x2={Number((100 + Math.cos(r) * 41).toFixed(2))}
                y2={Number((80 + Math.sin(r) * 41).toFixed(2))}
                stroke="#1E293B"
                strokeWidth={d % 90 === 0 ? 3 : 1.8}
                strokeLinecap="round"
              />
            );
          })}
          <line x1="100" y1="80" x2="100" y2="48" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <line x1="100" y1="80" x2="124" y2="90" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="100" cy="80" r="5" fill="#1E293B" />
        </g>
      );

    case 'wall-calendar':
      return (
        <g>
          <rect x="34" y="28" width="132" height="110" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="34" y="28" width="132" height="32" rx="14" fill="#EF4444" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="64" y="16" width="12" height="24" rx="5" fill="#1E293B" />
          <rect x="124" y="16" width="12" height="24" rx="5" fill="#1E293B" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={48 + c * 22}
                y={72 + r * 20}
                width="14"
                height="14"
                rx="4"
                fill={r === 1 && c === 2 ? '#F59E0B' : '#E2E8F0'}
                stroke={r === 1 && c === 2 ? '#1E293B' : 'none'}
                strokeWidth="1.6"
              />
            ))
          )}
        </g>
      );

    case 'color-palette':
      return (
        <g>
          {/* Artist wood palette with vibrant paint dabs + brush */}
          <path d="M36 88 C32 44 76 24 118 32 C156 38 172 68 158 96 C148 116 122 106 116 118 C110 132 82 140 58 128 C42 120 38 106 36 88 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="66" cy="64" r="11" fill="#EF4444" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="98" cy="52" r="11" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="132" cy="62" r="11" fill="#16A34A" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="138" cy="92" r="11" fill="#2563EB" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="66" cy="98" r="11" fill="#9333EA" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="96" cy="112" r="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'compass-pin':
      return (
        <g>
          {/* Golden compass + bright red location pin */}
          <circle cx="84" cy="86" r="48" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="84" cy="86" r="38" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <polygon points="84,54 94,86 84,118 74,86" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
          <polygon points="84,86 94,86 84,118 74,86" fill="#3B82F6" stroke="#1E293B" strokeWidth="2" />
          <circle cx="84" cy="86" r="5" fill="#1E293B" />
          {/* Map pin right */}
          <path d="M150 96 C150 96 174 68 174 52 A24 24 0 1 0 126 52 C126 68 150 96 150 96 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="150" cy="52" r="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'wallet-cash':
      return (
        <g>
          {/* Crisp green dollar bills peeking from leather wallet + gold coins */}
          <rect x="44" y="28" width="98" height="44" rx="6" fill="#22C55E" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="93" cy="50" r="12" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
          <rect x="30" y="54" width="128" height="80" rx="14" fill="#92400E" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="122" y="80" width="42" height="28" rx="8" fill="#B45309" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="138" cy="94" r="5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="166" cy="126" r="14" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      );

    case 'shopping-bag':
      return (
        <g>
          <path d="M72 52 V38 A28 28 0 0 1 128 38 V52" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="44,52 156,52 146,138 54,138" fill={accent} stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Price tag */}
          <g transform="rotate(14 140 94)">
            <polygon points="124,78 158,78 172,94 158,110 124,110" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="134" cy="94" r="3.5" fill="#1E293B" />
          </g>
        </g>
      );

    case 'family-group':
      return (
        <g>
          {/* Three warm family figures side by side */}
          <circle cx="52" cy="56" r="18" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M26 138 Q52 84 78 138 Z" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="148" cy="58" r="18" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M122 138 Q148 86 174 138 Z" fill="#E11D48" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="100" cy="76" r="16" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M76 140 Q100 98 124 140 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="2.5" />
          {/* Smiling eyes */}
          {[52, 100, 148].map((x, idx) => (
            <g key={x}>
              <circle cx={x - 5} cy={idx === 1 ? 75 : 56} r="2" fill="#1E293B" />
              <circle cx={x + 5} cy={idx === 1 ? 75 : 56} r="2" fill="#1E293B" />
            </g>
          ))}
        </g>
      );

    case 'smiling-face':
      return (
        <g>
          <circle cx="100" cy="76" r="46" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M56 68 Q100 22 144 68 Q120 48 100 50 Q80 48 56 68 Z" fill="#78350F" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="84" cy="76" r="4" fill="#1E293B" />
          <circle cx="116" cy="76" r="4" fill="#1E293B" />
          <circle cx="72" cy="88" r="6" fill="#FB7185" fillOpacity="0.45" />
          <circle cx="128" cy="88" r="6" fill="#FB7185" fillOpacity="0.45" />
          <path d="M84 94 Q100 110 116 94" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    case 'hair-style':
      return (
        <g>
          {/* Portrait showcasing stylized curls + comb & scissors */}
          <circle cx="86" cy="84" r="36" fill="#FED7AA" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M46 84 C42 40 72 24 92 30 C118 24 138 48 128 84 C122 64 106 52 86 54 C66 52 54 66 46 84 Z" fill="#7C2D12" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="76" cy="84" r="3" fill="#1E293B" />
          <circle cx="96" cy="84" r="3" fill="#1E293B" />
          <path d="M78 98 Q86 105 94 98" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Comb */}
          <rect x="144" y="42" width="18" height="82" rx="6" fill="#0284C7" stroke="#1E293B" strokeWidth="2.2" />
          {[54, 66, 78, 90, 102, 114].map((y) => (
            <line key={y} x1="162" y1={y} x2="176" y2={y} stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          ))}
        </g>
      );

    case 'baby-stroller':
      return (
        <g>
          <path d="M52 84 A46 46 0 0 1 116 44 L104 84 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.6" />
          <path d="M48 84 H144 L132 114 H62 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M144 84 L166 54 H176" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="128" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="126" cy="128" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
        </g>
      );

    case 'heart-mood':
      return (
        <g>
          <path d="M100 132 C100 132 34 94 34 56 A32 32 0 0 1 100 44 A32 32 0 0 1 166 56 C166 94 100 132 100 132 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M56 54 A14 14 0 0 1 74 44" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.7" />
        </g>
      );

    case 'house-yard':
      return (
        <g>
          {/* Warm suburban house with chimney, door & green tree */}
          <rect x="130" y="30" width="16" height="32" fill="#9A3412" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="34,74 100,24 166,74" fill="#EA580C" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="48" y="74" width="104" height="66" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="86" y="98" width="28" height="42" rx="4" fill="#0284C7" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="58" y="88" width="20" height="20" rx="3" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <rect x="122" y="88" width="20" height="20" rx="3" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2" />
          <circle cx="30" cy="122" r="18" fill="#16A34A" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="27" y="132" width="6" height="12" fill="#78350F" />
        </g>
      );

    case 'house-keys':
      return (
        <g>
          {/* Shiny brass key & lease tag */}
          <circle cx="62" cy="78" r="28" fill="#FACC15" stroke="#1E293B" strokeWidth="2.8" />
          <circle cx="62" cy="78" r="11" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="88" y="70" width="84" height="16" rx="5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="134" y="86" width="12" height="18" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="154" y="86" width="12" height="14" rx="3" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'apartment-tower':
      return (
        <g>
          <rect x="46" y="20" width="108" height="122" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="46" y="20" width="108" height="14" rx="6" fill={accent} stroke="#1E293B" strokeWidth="2.2" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}-${c}`} x={60 + c * 30} y={44 + r * 26} width="20" height="18" rx="3" fill={r === 1 && c === 1 ? '#FDE047' : '#BAE6FD'} stroke="#1E293B" strokeWidth="1.8" />
            ))
          )}
          <rect x="86" y="120" width="28" height="22" rx="3" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'dining-table':
      return (
        <g>
          {/* Wooden dining table with 2 chairs & flower vase */}
          <rect x="34" y="78" width="132" height="16" rx="5" fill="#B45309" stroke="#1E293B" strokeWidth="2.6" />
          <line x1="52" y1="94" x2="52" y2="140" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <line x1="148" y1="94" x2="148" y2="140" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          {/* Plates & vase */}
          <ellipse cx="64" cy="75" rx="16" ry="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <ellipse cx="136" cy="75" rx="16" ry="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <rect x="92" y="54" width="16" height="24" rx="5" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          <circle cx="100" cy="44" r="9" fill="#F43F5E" stroke="#1E293B" strokeWidth="1.8" />
        </g>
      );

    case 'plush-sofa':
      return (
        <g>
          <rect x="36" y="48" width="128" height="54" rx="16" fill={accent} stroke="#1E293B" strokeWidth="2.8" />
          <rect x="24" y="76" width="24" height="46" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="152" y="76" width="24" height="46" rx="10" fill={accent} stroke="#1E293B" strokeWidth="2.6" />
          <rect x="44" y="90" width="112" height="32" rx="10" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="54" y="64" width="28" height="24" rx="8" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
          <line x1="48" y1="122" x2="48" y2="138" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <line x1="152" y1="122" x2="152" y2="138" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'bathtub-spa':
      return (
        <g>
          {/* White soaking tub + chrome faucet + bubbles */}
          <path d="M150 78 V44 A12 12 0 0 0 126 44" fill="none" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="68" r="12" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="84" cy="62" r="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="106" cy="68" r="11" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.8" />
          <path d="M30 78 H170 L158 124 A18 18 0 0 1 140 136 H60 A18 18 0 0 1 42 124 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.8" />
          <rect x="24" y="72" width="152" height="12" rx="6" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'cozy-bed':
      return (
        <g>
          <rect x="30" y="42" width="140" height="44" rx="12" fill="#92400E" stroke="#1E293B" strokeWidth="2.6" />
          <rect x="42" y="56" width="48" height="24" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="110" y="56" width="48" height="24" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <rect x="26" y="78" width="148" height="46" rx="12" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.8" />
          <path d="M26 98 H174" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.6" />
          <line x1="38" y1="124" x2="38" y2="140" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <line x1="162" y1="124" x2="162" y2="140" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    case 'floor-lamp':
      return (
        <g>
          <polygon points="62,74 78,24 122,24 138,74" fill="#FDE047" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="100" y1="74" x2="100" y2="134" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="100" cy="136" rx="34" ry="8" fill="#64748B" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      );

    case 'broom-vacuum':
      return (
        <g>
          <line x1="126" y1="18" x2="78" y2="104" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
          <polygon points="56,98 96,118 82,144 34,126" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="60" y1="102" x2="90" y2="118" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
          {/* Sparkles */}
          <path d="M138 64 L142 74 L152 78 L142 82 L138 92 L134 82 L124 78 L134 74 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
        </g>
      );

    case 'spray-bucket':
      return (
        <g>
          {/* Spray cleaner bottle + soapy sponge */}
          <path d="M74 44 L96 34 H122 V44 H104 L112 62 H74 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M68 62 H112 L120 136 H60 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="74" y="84" width="32" height="30" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          {/* Yellow sponge */}
          <rect x="128" y="102" width="44" height="30" rx="8" fill="#FDE047" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="142" cy="114" r="3" fill="#CA8A04" />
          <circle cx="158" cy="120" r="3" fill="#CA8A04" />
        </g>
      );

    case 'wrench-hammer':
      return (
        <g>
          {/* Crossed steel wrench & carpenter hammer */}
          <g transform="rotate(-35 100 82)">
            <rect x="92" y="34" width="16" height="96" rx="6" fill="#B45309" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M68 26 H130 L138 42 H68 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <g transform="rotate(35 100 82)">
            <rect x="92" y="36" width="16" height="92" rx="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
            <path d="M78 24 A22 22 0 1 0 122 24 L110 38 H90 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.4" />
          </g>
        </g>
      );

    default:
      return null;
  }
}
