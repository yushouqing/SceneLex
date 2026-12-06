export function ClassroomArtwork() {
  return (
    <g aria-hidden="true">
      {/* Warm sunlit classroom backdrop */}
      <rect x="0" y="0" width="1200" height="760" fill="#F4F7F2" />
      <rect x="0" y="340" width="1200" height="245" fill="#EAEFE6" />
      <rect x="0" y="585" width="1200" height="175" fill="#E3DACB" />
      <line x1="0" y1="340" x2="1200" y2="340" stroke="#C5D3BE" strokeWidth="3" />
      <line x1="0" y1="585" x2="1200" y2="585" stroke="#1E293B" strokeWidth="2.5" />

      {/* 3. Wall Clock (65,75,88,88) */}
      <g>
        <circle cx="109" cy="119" r="42" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="109" cy="119" r="35" fill="#F8FAFC" stroke="#15803D" strokeWidth="1.5" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={Number((109 + Math.cos(rad) * 28).toFixed(2))}
              y1={Number((119 + Math.sin(rad) * 28).toFixed(2))}
              x2={Number((109 + Math.cos(rad) * 33).toFixed(2))}
              y2={Number((119 + Math.sin(rad) * 33).toFixed(2))}
              stroke="#334155"
              strokeWidth={deg % 90 === 0 ? '2.4' : '1.3'}
            />
          );
        })}
        <line x1="109" y1="119" x2="109" y2="96" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="109" y1="119" x2="128" y2="126" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="109" cy="119" r="3.5" fill="#1E293B" />
      </g>

      {/* 6. Calendar (55,190,100,112) */}
      <g>
        <rect x="60" y="194" width="90" height="104" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="60" y="194" width="90" height="26" rx="8" fill="#15803D" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="82" cy="194" r="4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.6" />
        <circle cx="128" cy="194" r="4" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.6" />
        <g stroke="#CBD5E1" strokeWidth="1.2">
          {[236, 254, 272, 288].map((y) => (
            <line key={y} x1="68" y1={y} x2="142" y2={y} />
          ))}
          {[86, 105, 124].map((x) => (
            <line key={x} x1={x} y1="226" x2={x} y2="290" />
          ))}
        </g>
        <circle cx="114" cy="263" r="6" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" />
      </g>

      {/* 1. Whiteboard (175,75,360,185) */}
      <g>
        <rect x="178" y="78" width="354" height="176" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <rect x="188" y="88" width="334" height="148" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        {/* Handwritten lesson lines & diagram */}
        <line x1="208" y1="118" x2="310" y2="118" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="208" y1="142" x2="345" y2="142" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="208" y1="162" x2="318" y2="162" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="208" y1="182" x2="290" y2="182" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
        {/* Venn diagram on right side of whiteboard */}
        <circle cx="428" cy="162" r="32" fill="#DCFCE7" fillOpacity="0.7" stroke="#15803D" strokeWidth="2" />
        <circle cx="468" cy="162" r="32" fill="#DBEAFE" fillOpacity="0.7" stroke="#2563EB" strokeWidth="2" />
        {/* Marker tray */}
        <rect x="174" y="250" width="362" height="12" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        <rect x="215" y="244" width="38" height="7" rx="3" fill="#15803D" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="262" y="244" width="38" height="7" rx="3" fill="#DC2626" stroke="#1E293B" strokeWidth="1.4" />
        <rect x="442" y="240" width="46" height="11" rx="2" fill="#334155" stroke="#1E293B" strokeWidth="1.4" />
      </g>

      {/* 2. Ceiling Projector (560,38,155,72) */}
      <g>
        <line x1="636" y1="0" x2="636" y2="42" stroke="#334155" strokeWidth="6" />
        <rect x="566" y="42" width="142" height="58" rx="12" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="578" y="54" width="66" height="32" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="674" cy="70" r="18" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />
        <circle cx="674" cy="70" r="10" fill="#38BDF8" />
        <circle cx="670" cy="66" r="3.5" fill="#FFFFFF" />
        {/* Subtle light beam cone */}
        <polygon points="566,76 532,126 532,196 566,94" fill="#FEF08A" fillOpacity="0.28" />
      </g>

      {/* 4. World Map (745,80,225,150) */}
      <g>
        <rect x="748" y="84" width="218" height="142" rx="6" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="742" y="78" width="230" height="10" rx="4" fill="#92400E" stroke="#1E293B" strokeWidth="2" />
        <rect x="742" y="222" width="230" height="10" rx="4" fill="#92400E" stroke="#1E293B" strokeWidth="2" />
        {/* Stylized continents */}
        <path d="M768 112 Q790 100 812 118 Q820 142 800 162 Q782 152 770 135 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
        <path d="M804 166 Q822 172 824 200 Q810 212 798 194 Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
        <path d="M848 104 Q892 98 938 118 Q946 146 914 156 Q886 150 864 138 Q845 128 848 104 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.6" />
        <path d="M862 146 Q884 148 886 184 Q870 198 854 176 Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.6" />
        <ellipse cx="928" cy="192" rx="20" ry="13" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
      </g>

      {/* 5. Bulletin Board (995,80,155,165) */}
      <g>
        <rect x="998" y="82" width="148" height="160" rx="6" fill="#D9A36C" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="1008" y="92" width="128" height="140" rx="3" fill="#E6B98A" stroke="#92400E" strokeWidth="1.5" />
        {/* Pinned notes */}
        <rect x="1020" y="106" width="48" height="52" rx="2" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="1044" cy="108" r="4" fill="#DC2626" />
        <rect x="1078" y="114" width="46" height="44" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="1101" cy="116" r="4" fill="#2563EB" />
        <rect x="1032" y="170" width="84" height="48" rx="2" fill="#DCFCE7" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="1074" cy="172" r="4" fill="#15803D" />
        <line x1="1044" y1="188" x2="1102" y2="188" stroke="#334155" strokeWidth="2" />
        <line x1="1044" y1="202" x2="1090" y2="202" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* Student Desk Row Backdrop */}
      <rect x="65" y="425" width="1080" height="145" rx="14" fill="#D4A373" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="78" y="438" width="1054" height="118" rx="8" fill="#E2B88C" />

      {/* 7. Student Desk Front Frame (160,410,295,165) */}
      <g>
        <rect x="165" y="418" width="286" height="150" rx="8" fill="#C68E57" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="182" y="432" width="252" height="122" rx="4" fill="#D8A774" stroke="#92400E" strokeWidth="1.5" />
        {/* Desk legs hint */}
        <rect x="186" y="568" width="14" height="22" fill="#475569" stroke="#1E293B" strokeWidth="2" />
        <rect x="418" y="568" width="14" height="22" fill="#475569" stroke="#1E293B" strokeWidth="2" />
      </g>

      {/* 8. Open Textbook (205,350,110,72) */}
      <g>
        <path d="M210 360 Q235 352 260 362 Q285 352 310 360 L310 416 Q285 408 260 418 Q235 408 210 416 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="260" y1="362" x2="260" y2="418" stroke="#1E293B" strokeWidth="2" />
        <line x1="220" y1="376" x2="250" y2="376" stroke="#15803D" strokeWidth="2.5" />
        <line x1="220" y1="388" x2="248" y2="388" stroke="#94A3B8" strokeWidth="2" />
        <line x1="220" y1="400" x2="246" y2="400" stroke="#94A3B8" strokeWidth="2" />
        <rect x="270" y="372" width="30" height="20" rx="2" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.4" />
        <line x1="270" y1="402" x2="300" y2="402" stroke="#94A3B8" strokeWidth="2" />
      </g>

      {/* 9. Neon Highlighter (345,365,92,48) */}
      <g>
        <g transform="rotate(-14 390 388)">
          <rect x="352" y="376" width="66" height="22" rx="6" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="418,378 434,383 434,393 418,396" fill="#FEF08A" stroke="#1E293B" strokeWidth="2" />
          <rect x="352" y="376" width="16" height="22" rx="4" fill="#1E293B" />
        </g>
      </g>

      {/* 10. 3-Ring Binder (500,410,185,145) */}
      <g>
        <rect x="506" y="416" width="172" height="132" rx="8" fill="#15803D" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="520" y="426" width="66" height="112" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="598" y="426" width="66" height="112" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
        {/* 3 Silver Rings */}
        {[448, 482, 516].map((y) => (
          <ellipse key={y} cx="592" cy={y} rx="12" ry="5" fill="none" stroke="#475569" strokeWidth="3" />
        ))}
        {/* Lined paper */}
        {[444, 462, 480, 498, 516].map((y) => (
          <g key={y}>
            <line x1="528" y1={y} x2="576" y2={y} stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="606" y1={y} x2="654" y2={y} stroke="#CBD5E1" strokeWidth="1.5" />
          </g>
        ))}
      </g>

      {/* 11. Headphones (735,415,135,130) */}
      <g>
        <path d="M754 495 V468 A48 48 0 0 1 850 468 V495" fill="none" stroke="#1E293B" strokeWidth="10" strokeLinecap="round" />
        <path d="M754 495 V468 A48 48 0 0 1 850 468 V495" fill="none" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
        <rect x="742" y="486" width="24" height="48" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="838" y="486" width="24" height="48" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="758" y="492" width="10" height="36" rx="5" fill="#94A3B8" />
        <rect x="836" y="492" width="10" height="36" rx="5" fill="#94A3B8" />
      </g>

      {/* 12. Laptop (915,405,215,150) */}
      <g>
        <rect x="932" y="410" width="180" height="108" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="942" y="420" width="160" height="88" rx="4" fill="#E0F2FE" />
        {/* Screen UI */}
        <rect x="952" y="430" width="68" height="42" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        <rect x="1028" y="430" width="64" height="20" rx="3" fill="#15803D" />
        <rect x="1028" y="456" width="64" height="16" rx="3" fill="#BBF7D0" />
        <rect x="952" y="480" width="140" height="18" rx="3" fill="#FFFFFF" />
        {/* Laptop base */}
        <polygon points="918,518 1126,518 1134,544 910,544" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="994" y="524" width="56" height="12" rx="3" fill="#94A3B8" />
      </g>

      {/* Action Vignette Dock (A-D) at y=615 */}
      {[
        { x: 65, accent: '#D97706', icon: 'hand' },
        { x: 340, accent: '#15803D', icon: 'notes' },
        { x: 615, accent: '#0284C7', icon: 'lookup' },
        { x: 890, accent: '#7C3AED', icon: 'greet' },
      ].map((card) => (
        <g key={card.x}>
          <rect x={card.x} y="615" width="245" height="88" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={card.x + 12} y="627" width="64" height="64" rx="10" fill="#FEF3C7" stroke={card.accent} strokeWidth="2" />
          {card.icon === 'hand' && (
            <path d={`M${card.x + 44} 676 V642 M${card.x + 36} 662 V646 M${card.x + 52} 662 V646 M${card.x + 32} 670 Q${card.x + 44} 682 ${card.x + 56} 670`} stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
          )}
          {card.icon === 'notes' && (
            <g>
              <rect x={card.x + 26} y="640" width="36" height="40" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
              <line x1={card.x + 32} y1="652" x2={card.x + 56} y2="652" stroke="#15803D" strokeWidth="2.5" />
              <line x1={card.x + 32} y1="664" x2={card.x + 52} y2="664" stroke="#64748B" strokeWidth="2" />
            </g>
          )}
          {card.icon === 'lookup' && (
            <g>
              <circle cx={card.x + 40} cy="656" r="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
              <line x1={card.x + 50} y1="666" x2={card.x + 60} y2="676" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          )}
          {card.icon === 'greet' && (
            <g>
              <circle cx={card.x + 36} cy="652" r="9" fill="#FDE68A" stroke="#1E293B" strokeWidth="2" />
              <circle cx={card.x + 54} cy="656" r="9" fill="#BBF7D0" stroke="#1E293B" strokeWidth="2" />
              <path d={`M${card.x + 26} 678 Q${card.x + 36} 666 ${card.x + 46} 678`} fill="none" stroke="#1E293B" strokeWidth="2.2" />
              <path d={`M${card.x + 44} 678 Q${card.x + 54} 668 ${card.x + 64} 678`} fill="none" stroke="#1E293B" strokeWidth="2.2" />
            </g>
          )}
          {/* Action badge rail bars */}
          <rect x={card.x + 92} y="642" width="132" height="10" rx="5" fill="#E2E8F0" />
          <rect x={card.x + 92} y="662" width="96" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
