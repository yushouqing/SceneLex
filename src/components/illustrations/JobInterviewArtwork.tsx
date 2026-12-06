export function JobInterviewArtwork() {
  return (
    <g aria-hidden="true">
      {/* Bright studio interview room & career desk */}
      <rect x="0" y="0" width="1200" height="760" fill="#FDF4FF" />
      <rect x="0" y="232" width="1200" height="225" fill="#F8FAFC" />
      <rect x="0" y="457" width="1200" height="140" fill="#F5D0FE" fillOpacity="0.35" />
      <rect x="0" y="597" width="1200" height="163" fill="#E2E8F0" />
      <line x1="0" y1="232" x2="1200" y2="232" stroke="#E9D5FF" strokeWidth="2.5" />
      <line x1="0" y1="597" x2="1200" y2="597" stroke="#1E293B" strokeWidth="2.5" />

      {/* 5. Job Posting Board (75,70,235,160) */}
      <g>
        <rect x="82" y="76" width="222" height="148" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="82" y="76" width="222" height="32" rx="10" fill="#C026D3" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="102" cy="92" r="5" fill="#FFFFFF" />
        <circle cx="120" cy="92" r="5" fill="#FDE047" />
        <rect x="100" y="122" width="120" height="14" rx="4" fill="#1E293B" />
        <rect x="100" y="146" width="180" height="10" rx="3" fill="#CBD5E1" />
        <rect x="100" y="166" width="154" height="10" rx="3" fill="#CBD5E1" />
        <rect x="100" y="188" width="84" height="22" rx="11" fill="#F5D0FE" stroke="#C026D3" strokeWidth="1.8" />
      </g>

      {/* 6. Qualifications Checklist (345,70,215,145) */}
      <g>
        <rect x="352" y="76" width="200" height="136" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        {[104, 138, 172].map((y) => (
          <g key={y}>
            <rect x="372" y={y} width="20" height="20" rx="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
            <path d={`M376 ${y + 10} L381 ${y + 15} L389 ${y + 5}`} fill="none" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="406" y1={y + 10} x2="530" y2={y + 10} stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* 7. References Contact Card (590,70,120,145) */}
      <g>
        <rect x="596" y="76" width="108" height="136" rx="10" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.4" />
        {[106, 144, 182].map((y, idx) => (
          <g key={y}>
            <circle cx="622" cy={y} r="11" fill={idx === 1 ? '#0EA5E9' : '#C026D3'} stroke="#1E293B" strokeWidth="1.8" />
            <line x1="642" y1={y - 4} x2="690" y2={y - 4} stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="642" y1={y + 6} x2="678" y2={y + 6} stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* 4. Hiring Manager at Interview Table (725,120,215,270) */}
      <g>
        <rect x="734" y="128" width="198" height="256" rx="16" fill="#FAF5FF" stroke="#1E293B" strokeWidth="2.5" />
        {/* Warm blazer portrait */}
        <path d="M770 384 Q833 306 896 384 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.4" />
        <polygon points="818,334 833,372 848,334" fill="#FFFFFF" />
        <circle cx="833" cy="272" r="40" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M793 268 Q798 226 833 226 Q868 226 873 268 Q850 248 793 268 Z" fill="#334155" stroke="#1E293B" strokeWidth="2" />
        <circle cx="819" cy="272" r="3.5" fill="#1E293B" />
        <circle cx="847" cy="272" r="3.5" fill="#1E293B" />
        <path d="M820 288 Q833 298 846 288" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Speech bubble */}
        <rect x="752" y="144" width="162" height="58" rx="12" fill="#FFFFFF" stroke="#C026D3" strokeWidth="2.2" />
        <line x1="772" y1="166" x2="894" y2="166" stroke="#C026D3" strokeWidth="3" strokeLinecap="round" />
        <line x1="772" y1="184" x2="862" y2="184" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 8. Visitor Badge with Lanyard (965,75,170,145) */}
      <g>
        <path d="M1018 75 L1050 112 L1082 75" fill="none" stroke="#C026D3" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="986" y="112" width="128" height="102" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="986" y="112" width="128" height="28" rx="10" fill="#C026D3" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="1020" cy="172" r="18" fill="#F5D0FE" stroke="#1E293B" strokeWidth="2" />
        <line x1="1048" y1="164" x2="1098" y2="164" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="1048" y1="182" x2="1088" y2="182" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* 9. Salary Range Bar Chart Card (965,250,170,155) */}
      <g>
        <rect x="972" y="256" width="156" height="144" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="994" y="346" width="24" height="36" rx="4" fill="#E9D5FF" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="1036" y="316" width="24" height="66" rx="4" fill="#C026D3" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="1078" y="294" width="24" height="88" rx="4" fill="#16A34A" stroke="#1E293B" strokeWidth="1.8" />
        <text x="1050" y="282" textAnchor="middle" fontSize="16" fontWeight="800" fill="#16A34A">$$$</text>
      </g>

      {/* 1. Resume Sheet (75,265,175,175) */}
      <g>
        <rect x="86" y="270" width="152" height="165" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <circle cx="120" cy="306" r="16" fill="#F5D0FE" stroke="#1E293B" strokeWidth="2" />
        <line x1="146" y1="298" x2="218" y2="298" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="146" y1="314" x2="202" y2="314" stroke="#C026D3" strokeWidth="2.5" strokeLinecap="round" />
        {[344, 364, 384, 404, 420].map((y) => (
          <line key={y} x1="104" y1={y} x2="218" y2={y} stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        ))}
      </g>

      {/* 2. Cover Letter Envelope + Sheet (268,265,170,175) */}
      <g>
        <rect x="280" y="274" width="144" height="104" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="298" y1="298" x2="366" y2="298" stroke="#C026D3" strokeWidth="3" strokeLinecap="round" />
        <line x1="298" y1="318" x2="404" y2="318" stroke="#94A3B8" strokeWidth="2.2" />
        <line x1="298" y1="336" x2="394" y2="336" stroke="#94A3B8" strokeWidth="2.2" />
        <rect x="274" y="346" width="156" height="88" rx="8" fill="#FAE8FF" stroke="#1E293B" strokeWidth="2.4" />
        <path d="M276 350 L352 396 L428 350" fill="none" stroke="#1E293B" strokeWidth="2.2" />
      </g>

      {/* 3. Digital Portfolio Tablet (465,245,225,195) */}
      <g>
        <rect x="476" y="254" width="204" height="178" rx="16" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="490" y="268" width="176" height="150" rx="8" fill="#FFFFFF" />
        <rect x="502" y="280" width="72" height="58" rx="6" fill="#F5D0FE" stroke="#C026D3" strokeWidth="1.8" />
        <rect x="584" y="280" width="70" height="58" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <rect x="502" y="348" width="152" height="58" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.8" />
      </g>

      {/* 10. Benefits Package Card (75,470,225,110) */}
      <g>
        <rect x="80" y="476" width="215" height="98" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <circle cx="122" cy="525" r="24" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />
        <rect x="118" y="513" width="8" height="24" rx="2" fill="#16A34A" />
        <rect x="110" y="521" width="24" height="8" rx="2" fill="#16A34A" />
        <line x1="160" y1="512" x2="274" y2="512" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="160" y1="534" x2="252" y2="534" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 11. Offer Letter + Gold Seal (325,470,220,110) */}
      <g>
        <rect x="330" y="476" width="210" height="98" rx="12" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.4" />
        <line x1="352" y1="504" x2="466" y2="504" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        <line x1="352" y1="526" x2="452" y2="526" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M352 552 Q378 538 402 552 T442 548" fill="none" stroke="#C026D3" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="500" cy="528" r="22" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M491 528 L497 534 L509 522" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 12. Onboarding First-Week Schedule (575,470,220,110) */}
      <g>
        <rect x="580" y="476" width="210" height="98" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
        <rect x="596" y="492" width="52" height="66" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
        <text x="622" y="532" textAnchor="middle" fontSize="20" fontWeight="800" fill="#0284C7">D1</text>
        <rect x="662" y="496" width="112" height="16" rx="4" fill="#C026D3" />
        <rect x="662" y="520" width="96" height="14" rx="4" fill="#CBD5E1" />
        <rect x="662" y="542" width="84" height="14" rx="4" fill="#DCFCE7" />
      </g>

      {/* Action Vignette Dock (A-D) at y=615 */}
      {[
        { x: 75, accent: '#C026D3' },
        { x: 345, accent: '#D97706' },
        { x: 615, accent: '#16A34A' },
        { x: 885, accent: '#0284C7' },
      ].map((c, idx) => (
        <g key={c.x}>
          <rect x={c.x} y="615" width={idx === 3 ? 250 : 245} height="105" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <rect x={c.x + 14} y="632" width="70" height="70" rx="12" fill="#FAE8FF" stroke={c.accent} strokeWidth="2" />
          {idx === 0 && <ellipse cx={c.x + 49} cy="667" rx="20" ry="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />}
          {idx === 1 && <polygon points={`${c.x + 49},646 ${c.x + 54},660 ${c.x + 69},660 ${c.x + 57},669 ${c.x + 61},683 ${c.x + 49},674 ${c.x + 37},683 ${c.x + 41},669 ${c.x + 29},660 ${c.x + 44},660`} fill="#F59E0B" stroke="#1E293B" strokeWidth="1.8" />}
          {idx === 2 && <circle cx={c.x + 49} cy="667" r="18" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.5" />}
          {idx === 3 && <path d={`M${c.x + 28} 654 H${c.x + 70} V682 H${c.x + 28} Z M${c.x + 28} 654 L${c.x + 49} 670 L${c.x + 70} 654`} fill="none" stroke="#0284C7" strokeWidth="2.4" />}
          <rect x={c.x + 98} y="652" width="128" height="10" rx="5" fill="#E2E8F0" />
          <rect x={c.x + 98} y="674" width="94" height="8" rx="4" fill="#CBD5E1" />
        </g>
      ))}
    </g>
  );
}
