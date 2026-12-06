export function CoffeeShopArtwork() {
  return (
    <g aria-hidden="true">
      {/* Warm Cafe Wall & Wood Wainscoting */}
      <rect x="0" y="0" width="1200" height="760" fill="#FBF8F3" />
      <rect x="0" y="395" width="1200" height="365" fill="#EFE4D4" />
      <rect x="35" y="385" width="1130" height="24" rx="6" fill="#9A6B42" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="45" y="409" width="1110" height="118" fill="#B88454" stroke="#1E293B" strokeWidth="2.5" />

      {/* 2. Chalkboard Menu Board */}
      <g>
        <rect x="345" y="45" width="440" height="165" rx="8" fill="#1E293B" stroke="#78350F" strokeWidth="6" />
        <text x="565" y="84" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="700" fontFamily="serif">
          DAILY COFFEE &amp; BREAKFAST
        </text>
        <line x1="380" y1="98" x2="750" y2="98" stroke="#475569" strokeWidth="1.5" />
        <text x="385" y="132" fill="#F8FAFC" fontSize="15" fontFamily="monospace">
          DRIP COFFEE ...... $3.50
        </text>
        <text x="385" y="160" fill="#F8FAFC" fontSize="15" fontFamily="monospace">
          ICED LATTE ....... $5.25
        </text>
        <text x="385" y="188" fill="#2DD4BF" fontSize="15" fontFamily="monospace">
          OAT MILK / DECAF   +$0.75
        </text>
      </g>

      {/* B. Customize a Drink Callout */}
      <g>
        <rect x="110" y="70" width="185" height="100" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="202" y="112" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700">
          Oat Milk · Half Sweet
        </text>
        <text x="202" y="138" textAnchor="middle" fill="#B45309" fontSize="12">
          Less Ice · Decaf
        </text>
      </g>

      {/* A. Place an Order Sign */}
      <g>
        <rect x="845" y="65" width="150" height="95" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <rect x="875" y="96" width="90" height="34" rx="6" fill="#0D9488" />
        <text x="920" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
          ORDER HERE
        </text>
      </g>

      {/* 1. Espresso Machine */}
      <g>
        <rect x="84" y="242" width="188" height="143" rx="10" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="102" y="256" width="152" height="36" rx="4" fill="#334155" />
        <circle cx="136" cy="274" r="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
        <circle cx="176" cy="274" r="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
        <rect x="115" y="330" width="38" height="36" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        <rect x="195" y="330" width="38" height="36" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        <rect x="96" y="368" width="164" height="12" rx="2" fill="#475569" />
      </g>

      {/* 4. Drip Coffee Carafe */}
      <g>
        <path d="M312 292 H374 L382 378 H304 Z" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M310 330 H376 L380 376 H306 Z" fill="#5C3A21" />
        <rect x="316" y="276" width="54" height="16" rx="4" fill="#1E293B" />
      </g>

      {/* 5. Iced Latte */}
      <g>
        <polygon points="440,305 504,305 495,384 449,384" fill="#E6C39E" stroke="#1E293B" strokeWidth="2.5" />
        <polygon points="444,330 500,330 495,382 449,382" fill="#C68E58" />
        <rect x="452" y="314" width="16" height="14" rx="2" fill="#FFFFFF" opacity="0.8" />
        <rect x="475" y="318" width="16" height="14" rx="2" fill="#FFFFFF" opacity="0.8" />
        <line x1="472" y1="268" x2="472" y2="372" stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* 6. To-Go Cup */}
      <g>
        <polygon points="555,306 615,306 606,384 564,384" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <polygon points="559,330 611,330 608,360 562,360" fill="#D97706" />
        <rect x="550" y="294" width="70" height="12" rx="4" fill="#1E293B" />
      </g>

      {/* 12. Tip Jar */}
      <g>
        <rect x="652" y="324" width="64" height="60" rx="8" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="664" y="336" width="16" height="36" rx="2" fill="#22C55E" transform="rotate(-10 664 336)" />
        <rect x="684" y="340" width="16" height="34" rx="2" fill="#16A34A" transform="rotate(8 684 340)" />
        <text x="684" y="374" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
          TIPS
        </text>
      </g>

      {/* C. Pay by Tap Terminal */}
      <g>
        <rect x="628" y="432" width="150" height="80" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <rect x="676" y="446" width="54" height="52" rx="6" fill="#1E293B" />
        <rect x="684" y="454" width="38" height="24" rx="3" fill="#2DD4BF" />
      </g>

      {/* 3. Glass Pastry Case */}
      <g>
        <rect x="748" y="256" width="240" height="129" rx="8" fill="#E0F2FE" fillOpacity="0.65" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="748" y1="322" x2="988" y2="322" stroke="#1E293B" strokeWidth="2" />
        {/* Croissants & Muffins */}
        <ellipse cx="805" cy="306" rx="26" ry="12" fill="#D97706" stroke="#1E293B" strokeWidth="1.8" />
        <ellipse cx="870" cy="306" rx="26" ry="12" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.8" />
        <ellipse cx="935" cy="306" rx="26" ry="12" fill="#D97706" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="815" cy="360" r="18" fill="#92400E" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="875" cy="360" r="18" fill="#B45309" stroke="#1E293B" strokeWidth="1.8" />
        <circle cx="935" cy="360" r="18" fill="#78350F" stroke="#1E293B" strokeWidth="1.8" />
      </g>

      {/* 7. Napkin Dispenser */}
      <g>
        <rect x="1024" y="302" width="80" height="83" rx="6" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="1040" y="320" width="48" height="44" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
      </g>

      {/* Breakfast Plates Showcase Table (Bottom) */}
      <rect x="70" y="540" width="1060" height="170" rx="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />

      {/* 8. Scrambled Eggs */}
      <g>
        <ellipse cx="215" cy="622" rx="74" ry="44" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M168 622 Q185 592 215 602 Q245 590 260 622 Q245 645 210 642 Q175 644 168 622 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        <circle cx="195" cy="616" r="6" fill="#FEF08A" />
        <circle cx="232" cy="625" r="7" fill="#FEF08A" />
      </g>

      {/* 9. Poached Eggs */}
      <g>
        <ellipse cx="432" cy="622" rx="74" ry="44" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
        <rect x="382" y="604" width="100" height="42" rx="10" fill="#D4A373" stroke="#78350F" strokeWidth="2" />
        <ellipse cx="410" cy="616" rx="22" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <ellipse cx="454" cy="616" rx="22" ry="15" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="410" cy="616" r="7" fill="#F59E0B" />
        <circle cx="454" cy="616" r="7" fill="#F59E0B" />
      </g>

      {/* 10. Eggs Sunny-Side Up */}
      <g>
        <ellipse cx="645" cy="622" rx="74" ry="44" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M590 624 Q605 592 645 598 Q690 594 700 626 Q682 652 640 648 Q595 650 590 624 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        <circle cx="626" cy="622" r="14" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
        <circle cx="666" cy="622" r="14" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
      </g>

      {/* 11. Bagel */}
      <g>
        <ellipse cx="860" cy="622" rx="64" ry="42" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="860" cy="622" r="34" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
        <circle cx="860" cy="622" r="11" fill="#F8FAFC" stroke="#78350F" strokeWidth="2" />
      </g>

      {/* D. Pickup Bar Zone */}
      <g>
        <rect x="970" y="566" width="144" height="106" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="1042" y="612" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="700">
          PICKUP BAR
        </text>
        <text x="1042" y="636" textAnchor="middle" fill="#B45309" fontSize="12">
          Order #42 Ready!
        </text>
      </g>
    </g>
  );
}
