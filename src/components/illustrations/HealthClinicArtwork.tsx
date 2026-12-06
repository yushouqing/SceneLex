export function HealthClinicArtwork() {
  return (
    <g aria-hidden="true">
      {/* Calm Clinic Backdrop */}
      <rect x="0" y="0" width="1200" height="760" fill="#F1F5F9" />
      <rect x="0" y="0" width="1200" height="310" fill="#EFF6FF" />
      <line x1="0" y1="310" x2="1200" y2="310" stroke="#CBD5E1" strokeWidth="2" />

      {/* 1. Insurance Card */}
      <g>
        <rect x="70" y="80" width="225" height="145" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="70" y="80" width="225" height="38" rx="14" fill="#2563EB" />
        <rect x="70" y="104" width="225" height="14" fill="#2563EB" />
        <text x="90" y="105" fill="#FFFFFF" fontSize="14" fontWeight="700">
          CAREPLUS HEALTH
        </text>
        <text x="90" y="148" fill="#0F172A" fontSize="12" fontFamily="monospace">
          MEMBER ID: 8492-310
        </text>
        <text x="90" y="172" fill="#475569" fontSize="12" fontFamily="monospace">
          CO-PAY: $30 | ER: $150
        </text>
        <rect x="90" y="188" width="110" height="18" rx="4" fill="#DBEAFE" />
        <text x="100" y="201" fill="#1D4ED8" fontSize="11" fontWeight="700">
          SILVER PPO PLAN
        </text>
      </g>

      {/* A. Compare Plans Action */}
      <g>
        <rect x="80" y="255" width="205" height="64" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="182" y="292" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="700">
          Compare Coverage Plans
        </text>
      </g>

      {/* 2. Bronze / Silver / Gold Plan Table (Houses 3. Premium, 4. Deductible, 5. Co-pay) */}
      <g>
        <rect x="340" y="65" width="390" height="215" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        {/* Header Row */}
        <rect x="340" y="65" width="390" height="44" rx="12" fill="#1E293B" />
        <rect x="340" y="95" width="390" height="14" fill="#1E293B" />
        <text x="415" y="92" textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="700">
          FEATURE
        </text>
        <text x="530" y="92" textAnchor="middle" fill="#FDBA74" fontSize="12" fontWeight="700">
          BRONZE
        </text>
        <text x="608" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="700">
          SILVER
        </text>
        <text x="686" y="92" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="700">
          GOLD
        </text>

        {/* Row 3: Monthly Premium */}
        <rect x="352" y="130" width="366" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="425" y="153" fill="#0F172A" fontSize="12" fontWeight="600">
          Monthly Premium
        </text>
        <text x="530" y="153" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $280
        </text>
        <text x="608" y="153" textAnchor="middle" fill="#0D9488" fontSize="12" fontWeight="700" fontFamily="monospace">
          $390
        </text>
        <text x="686" y="153" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $520
        </text>

        {/* Row 4: Deductible */}
        <rect x="352" y="174" width="366" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="425" y="197" fill="#0F172A" fontSize="12" fontWeight="600">
          Deductible
        </text>
        <text x="530" y="197" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $5,000
        </text>
        <text x="608" y="197" textAnchor="middle" fill="#0D9488" fontSize="12" fontWeight="700" fontFamily="monospace">
          $2,500
        </text>
        <text x="686" y="197" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $1,000
        </text>

        {/* Row 5: Co-pay */}
        <rect x="352" y="218" width="366" height="36" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="425" y="241" fill="#0F172A" fontSize="12" fontWeight="600">
          Co-pay
        </text>
        <text x="530" y="241" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $45
        </text>
        <text x="608" y="241" textAnchor="middle" fill="#0D9488" fontSize="12" fontWeight="700" fontFamily="monospace">
          $30
        </text>
        <text x="686" y="241" textAnchor="middle" fill="#475569" fontSize="12" fontFamily="monospace">
          $15
        </text>
      </g>

      {/* 6. In-Network Circle */}
      <g>
        <rect x="780" y="75" width="175" height="195" rx="14" fill="#ECFDF5" stroke="#0D9488" strokeWidth="2.5" />
        <circle cx="868" cy="162" r="46" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
        <circle cx="868" cy="148" r="14" fill="#0D9488" />
        <path d="M844 190 Q868 168 892 190" fill="#0D9488" />
        <text x="868" y="242" textAnchor="middle" fill="#0F766E" fontSize="13" fontWeight="700">
          IN-NETWORK ✓
        </text>
      </g>

      {/* 7. Out-of-Network Card */}
      <g>
        <rect x="975" y="75" width="165" height="195" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" strokeDasharray="6 4" />
        <circle cx="1058" cy="162" r="46" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <circle cx="1058" cy="148" r="14" fill="#94A3B8" />
        <path d="M1034 190 Q1058 168 1082 190" fill="#94A3B8" />
        <text x="1058" y="242" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="700">
          OUT-OF-NETWORK
        </text>
      </g>

      {/* 10. Clinic Reception Desk */}
      <g>
        <rect x="75" y="350" width="270" height="225" rx="14" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="75" y="475" width="270" height="100" rx="8" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="130" y="395" width="90" height="62" rx="6" fill="#1E293B" />
        <rect x="138" y="403" width="74" height="46" rx="3" fill="#38BDF8" />
        <text x="210" y="532" textAnchor="middle" fill="#1E3A8A" fontSize="16" fontWeight="700">
          RECEPTION DESK
        </text>
      </g>

      {/* B. Check in at reception */}
      <g>
        <rect x="90" y="615" width="240" height="75" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="210" y="658" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="700">
          Check In &amp; Pay $30 Co-pay
        </text>
      </g>

      {/* 8. Explanation of Benefits (EOB) Document */}
      <g>
        <rect x="560" y="350" width="390" height="225" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="560" y="350" width="390" height="42" rx="12" fill="#0F172A" />
        <rect x="560" y="380" width="390" height="12" fill="#0F172A" />
        <text x="755" y="377" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
          EXPLANATION OF BENEFITS (EOB) — NOT A BILL
        </text>
        <text x="582" y="425" fill="#475569" fontSize="12" fontFamily="monospace">
          Service: Clinic Office Visit
        </text>
        <line x1="580" y1="440" x2="930" y2="440" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="582" y="468" fill="#0F172A" fontSize="13" fontFamily="monospace">
          Total Billed:       $180.00
        </text>
        <text x="582" y="496" fill="#0D9488" fontSize="13" fontWeight="700" fontFamily="monospace">
          Plan Paid:         -$150.00
        </text>
        <text x="582" y="524" fill="#2563EB" fontSize="13" fontWeight="700" fontFamily="monospace">
          Your Co-pay Paid:   -$30.00
        </text>
        <rect x="580" y="538" width="350" height="24" rx="4" fill="#DCFCE7" />
        <text x="755" y="555" textAnchor="middle" fill="#15803D" fontSize="13" fontWeight="700" fontFamily="monospace">
          REMAINING BALANCE: $0.00
        </text>
      </g>

      {/* C. Submit a Claim */}
      <g>
        <rect x="560" y="615" width="260" height="75" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="690" y="658" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="700">
          Submit Insurance Claim →
        </text>
      </g>

      {/* 9. Prescription Bottle */}
      <g>
        <rect x="1012" y="408" width="102" height="150" rx="14" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="1002" y="376" width="122" height="36" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
        <rect x="1020" y="440" width="86" height="88" rx="4" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.5" />
        <text x="1032" y="468" fill="#1E293B" fontSize="22" fontWeight="800" fontFamily="serif">
          Rx
        </text>
        <line x1="1032" y1="484" x2="1094" y2="484" stroke="#94A3B8" strokeWidth="2" />
        <line x1="1032" y1="500" x2="1084" y2="500" stroke="#94A3B8" strokeWidth="2" />
        <line x1="1032" y1="516" x2="1076" y2="516" stroke="#94A3B8" strokeWidth="2" />
      </g>

      {/* D. Fill a Prescription */}
      <g>
        <rect x="905" y="615" width="230" height="75" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="1020" y="658" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="700">
          Fill Prescription at Pharmacy
        </text>
      </g>
    </g>
  );
}
