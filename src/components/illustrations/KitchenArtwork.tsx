export function KitchenArtwork() {
  return (
    <g aria-hidden="true">
      {/* Wall & Backsplash */}
      <rect x="0" y="0" width="1200" height="760" fill="#F6F3EC" />
      <rect x="0" y="210" width="1200" height="150" fill="#E6EFEA" />
      {/* Subtle tile grid */}
      <g stroke="#CBD9D2" strokeWidth="1">
        {[240, 270, 300, 330].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} />
        ))}
        {Array.from({ length: 24 }, (_, i) => i * 50).map((x) => (
          <line key={x} x1={x} y1="210" x2={x} y2="360" />
        ))}
      </g>
      {/* Floor & Island Foreground */}
      <rect x="0" y="615" width="1200" height="145" fill="#E9DFCF" />
      <rect x="330" y="620" width="540" height="135" rx="14" fill="#C99665" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="342" y="628" width="516" height="118" rx="10" fill="#D8A97C" />

      {/* 1. Upper Cabinets */}
      <g>
        <rect x="50" y="70" width="240" height="140" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="170" y1="70" x2="170" y2="210" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="64" y="84" width="92" height="112" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="184" y="84" width="92" height="112" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="150" y1="130" x2="150" y2="162" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="190" y1="130" x2="190" y2="162" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Window behind sink */}
      <g>
        <rect x="315" y="70" width="180" height="135" rx="6" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="445" cy="112" r="22" fill="#FDE68A" />
        <path d="M317 185 Q365 145 410 175 T493 165 L493 203 L317 203 Z" fill="#86EFAC" />
        <line x1="405" y1="70" x2="405" y2="205" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="315" y1="138" x2="495" y2="138" stroke="#1E293B" strokeWidth="2.5" />
      </g>

      {/* Left Countertop Base */}
      <rect x="40" y="355" width="470" height="260" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
      <rect x="35" y="348" width="480" height="18" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />

      {/* 2. Sink & Faucet */}
      <g>
        <rect x="115" y="354" width="175" height="62" rx="8" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="128" y="365" width="149" height="40" rx="5" fill="#94A3B8" />
        <path d="M202 354 V302 Q202 276 226 276 Q244 276 244 298" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
        <circle cx="178" cy="346" r="6" fill="#0D9488" stroke="#1E293B" strokeWidth="1.5" />
        <circle cx="226" cy="346" r="6" fill="#DC2626" stroke="#1E293B" strokeWidth="1.5" />
      </g>

      {/* A. Rinse the dishes (water stream & plate) */}
      <g>
        <rect x="52" y="256" width="106" height="82" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <ellipse cx="105" cy="308" rx="28" ry="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
        <path d="M96 272 Q105 290 100 302 M110 272 Q116 288 112 302" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* 3. Dish Rack */}
      <g>
        <rect x="298" y="314" width="108" height="36" rx="4" fill="#F1F5F9" stroke="#1E293B" strokeWidth="2" />
        {[312, 330, 348, 366, 384].map((x) => (
          <ellipse key={x} cx={x} cy="322" rx="8" ry="18" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
        ))}
        <line x1="298" y1="336" x2="406" y2="336" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* 4. Coffee Maker */}
      <g>
        <rect x="424" y="272" width="76" height="76" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <rect x="434" y="302" width="54" height="38" rx="4" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.8" />
        <path d="M438 322 H484 V336 H438 Z" fill="#78350F" />
        <rect x="434" y="280" width="54" height="12" rx="2" fill="#0D9488" />
      </g>

      {/* 5. Under-sink Cabinet Cutaway with Garbage Disposal */}
      <g>
        <rect x="125" y="445" width="130" height="158" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="2" />
        <path d="M190 445 V478" stroke="#94A3B8" strokeWidth="10" />
        <rect x="166" y="478" width="48" height="62" rx="10" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="174" y="492" width="32" height="16" rx="3" fill="#0D9488" />
        <path d="M190 540 V572 H242" fill="none" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* 6. Dishwasher */}
      <g>
        <rect x="272" y="442" width="162" height="168" rx="6" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="284" y="454" width="138" height="22" rx="3" fill="#1E293B" />
        <circle cx="304" cy="465" r="4" fill="#2DD4BF" />
        <circle cx="322" cy="465" r="4" fill="#F59E0B" />
        <rect x="358" y="460" width="52" height="10" rx="2" fill="#94A3B8" />
        <line x1="292" y1="496" x2="414" y2="496" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 9. Toaster & 10. Blender on top of fridge */}
      <g>
        <rect x="530" y="54" width="68" height="52" rx="12" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="542" y="42" width="18" height="16" rx="3" fill="#D97706" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="566" y="42" width="18" height="16" rx="3" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="588" y="68" width="6" height="16" rx="2" fill="#1E293B" />
      </g>
      <g>
        <polygon points="625,36 672,36 664,84 633,84" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.2" />
        <polygon points="628,54 669,54 664,82 633,82" fill="#86EFAC" />
        <rect x="622" y="28" width="53" height="10" rx="3" fill="#0D9488" stroke="#1E293B" strokeWidth="2" />
        <rect x="624" y="84" width="49" height="26" rx="5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
        <circle cx="648" cy="97" r="5" fill="#0D9488" />
      </g>

      {/* 8. Freezer & 7. Refrigerator */}
      <g>
        <rect x="520" y="114" width="170" height="502" rx="10" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="520" y1="252" x2="690" y2="252" stroke="#1E293B" strokeWidth="3" />
        {/* Handles */}
        <rect x="536" y="148" width="8" height="78" rx="4" fill="#64748B" />
        <rect x="536" y="284" width="8" height="145" rx="4" fill="#64748B" />
        {/* Fridge magnets */}
        <rect x="615" y="150" width="44" height="32" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <circle cx="637" cy="148" r="5" fill="#DC2626" />
        <rect x="605" y="295" width="52" height="62" rx="3" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
      </g>

      {/* 11. Microwave */}
      <g>
        <rect x="745" y="115" width="220" height="115" rx="8" fill="#F1F5F9" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="760" y="130" width="140" height="85" rx="4" fill="#1E293B" />
        <rect x="772" y="142" width="116" height="61" rx="2" fill="#334155" />
        <rect x="912" y="132" width="40" height="20" rx="2" fill="#0F172A" />
        <text x="932" y="146" textAnchor="middle" fill="#2DD4BF" fontSize="11" fontFamily="monospace">
          01:30
        </text>
        <rect x="914" y="162" width="36" height="44" rx="3" fill="#CBD5E1" />
      </g>

      {/* 16. Frying Pan on Stove */}
      <g>
        <ellipse cx="808" cy="336" rx="46" ry="13" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
        <ellipse cx="808" cy="333" rx="36" ry="8" fill="#64748B" />
        <line x1="852" y1="334" x2="896" y2="322" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
        <path d="M792 315 Q798 300 792 288 M814 312 Q820 298 814 286" stroke="#94A3B8" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* 12. Stove & 13. Oven */}
      <g>
        <rect x="745" y="352" width="225" height="264" rx="6" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="745" y="352" width="225" height="58" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
        {/* Burners & Knobs */}
        {[782, 825, 890, 933].map((x) => (
          <circle key={x} cx={x} cy="384" r="10" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
        ))}
        {/* Oven door */}
        <rect x="765" y="432" width="185" height="150" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="786" y="468" width="143" height="86" rx="4" fill="#475569" />
        <line x1="785" y1="448" x2="930" y2="448" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* 14. Right Counter + B. Preheat + D. Wipe */}
      <g>
        <rect x="975" y="355" width="185" height="260" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="970" y="348" width="195" height="22" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
        {/* D. Wipe the counter card */}
        <rect x="988" y="246" width="160" height="90" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <rect x="1030" y="280" width="70" height="32" rx="6" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
        <path d="M1010 302 H1125" stroke="#0D9488" strokeWidth="3" strokeDasharray="6 4" />
        {/* B. Preheat the oven indicator */}
        <rect x="988" y="448" width="160" height="90" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="1068" cy="493" r="24" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
        <text x="1068" y="498" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="700" fontFamily="monospace">
          375°F
        </text>
      </g>

      {/* 15. Cutting Board & C. Chop Vegetables on foreground island */}
      <g>
        <rect x="426" y="642" width="178" height="74" rx="10" fill="#F3D5B5" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="445" cy="679" r="7" fill="#C99665" stroke="#1E293B" strokeWidth="1.5" />
        <rect x="485" y="662" width="90" height="12" rx="5" fill="#F97316" />
        <circle cx="505" cy="692" r="9" fill="#22C55E" />
        <circle cx="528" cy="694" r="9" fill="#EF4444" />
      </g>
      <g>
        <rect x="630" y="640" width="166" height="76" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        {/* Chef knife silhouette */}
        <path d="M652 688 L735 660 L745 676 L658 696 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
        <rect x="736" y="660" width="38" height="12" rx="4" fill="#1E293B" transform="rotate(-16 736 660)" />
      </g>
    </g>
  );
}
