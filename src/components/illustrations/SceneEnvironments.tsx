export type SceneEnvironmentId =
  | 'greeting-plaza'
  | 'school-campus'
  | 'weather-sky'
  | 'study-desk'
  | 'market-stall'
  | 'family-living'
  | 'neighborhood-home'
  | 'dining-room'
  | 'bathroom-spa'
  | 'bedroom-cozy'
  | 'home-workshop'
  | 'culinary-kitchen'
  | 'fast-food-diner'
  | 'fashion-atelier'
  | 'clinic-medical'
  | 'pharmacy-counter'
  | 'downtown-street'
  | 'civic-hall'
  | 'emergency-safety'
  | 'highway-transit'
  | 'auto-garage'
  | 'corporate-office'
  | 'industrial-site'
  | 'farm-orchard'
  | 'hotel-lobby'
  | 'science-lab'
  | 'history-museum'
  | 'cosmos-space'
  | 'ocean-coast'
  | 'forest-wildlife'
  | 'park-meadow'
  | 'sports-arena'
  | 'snow-mountain'
  | 'stage-party';

const CODE_TO_ENV: Record<string, SceneEnvironmentId> = {
  // Unit 1
  '1.1': 'greeting-plaza',
  '1.2': 'civic-hall',
  '1.3': 'school-campus',
  '1.5': 'school-campus',
  '1.6': 'school-campus',
  '1.7': 'school-campus',
  '1.8': 'greeting-plaza',
  '1.9': 'weather-sky',
  '1.10': 'study-desk',
  '1.11': 'study-desk',
  '1.12': 'home-workshop',
  '1.13': 'study-desk',
  '1.14': 'study-desk',
  '1.15': 'stage-party',
  '1.16': 'study-desk',
  '1.17': 'fashion-atelier',
  '1.18': 'family-living',
  '1.19': 'market-stall',
  '1.20': 'market-stall',
  '1.21': 'greeting-plaza',
  // Unit 2
  '2.1': 'park-meadow',
  '2.2': 'family-living',
  '2.3': 'fashion-atelier',
  '2.4': 'family-living',
  '2.5': 'bedroom-cozy',
  '2.7': 'civic-hall',
  '2.8': 'greeting-plaza',
  '2.9': 'park-meadow',
  // Unit 3
  '3.1': 'neighborhood-home',
  '3.2': 'neighborhood-home',
  '3.3': 'downtown-street',
  '3.4': 'neighborhood-home',
  '3.5': 'farm-orchard',
  '3.7': 'dining-room',
  '3.8': 'family-living',
  '3.9': 'bathroom-spa',
  '3.10': 'bedroom-cozy',
  '3.11': 'bedroom-cozy',
  '3.12': 'home-workshop',
  '3.13': 'home-workshop',
  '3.14': 'home-workshop',
  '3.15': 'family-living',
  // Unit 4
  '4.1': 'market-stall',
  '4.2': 'market-stall',
  '4.3': 'farm-orchard',
  '4.4': 'culinary-kitchen',
  '4.5': 'ocean-coast',
  '4.6': 'market-stall',
  '4.7': 'market-stall',
  '4.8': 'culinary-kitchen',
  '4.9': 'culinary-kitchen',
  '4.10': 'culinary-kitchen',
  '4.11': 'fast-food-diner',
  '4.13': 'dining-room',
  '4.14': 'market-stall',
  // Unit 5
  '5.1': 'fashion-atelier',
  '5.3': 'weather-sky',
  '5.4': 'bedroom-cozy',
  '5.5': 'industrial-site',
  '5.6': 'fashion-atelier',
  '5.7': 'fashion-atelier',
  '5.8': 'fashion-atelier',
  '5.9': 'fashion-atelier',
  '5.10': 'bathroom-spa',
  '5.11': 'neighborhood-home',
  // Unit 6
  '6.1': 'clinic-medical',
  '6.2': 'clinic-medical',
  '6.3': 'bathroom-spa',
  '6.4': 'clinic-medical',
  '6.5': 'clinic-medical',
  '6.6': 'clinic-medical',
  '6.7': 'pharmacy-counter',
  '6.8': 'park-meadow',
  '6.9': 'emergency-safety',
  '6.10': 'clinic-medical',
  '6.11': 'clinic-medical',
  '6.13': 'clinic-medical',
  '6.14': 'park-meadow',
  // Unit 7
  '7.1': 'downtown-street',
  '7.2': 'downtown-street',
  '7.3': 'downtown-street',
  '7.4': 'market-stall',
  '7.5': 'civic-hall',
  '7.6': 'civic-hall',
  '7.7': 'civic-hall',
  '7.8': 'civic-hall',
  '7.9': 'civic-hall',
  '7.10': 'greeting-plaza',
  '7.11': 'civic-hall',
  '7.12': 'emergency-safety',
  '7.13': 'emergency-safety',
  '7.15': 'emergency-safety',
  '7.16': 'emergency-safety',
  '7.17': 'park-meadow',
  // Unit 8
  '8.1': 'highway-transit',
  '8.2': 'highway-transit',
  '8.3': 'highway-transit',
  '8.4': 'highway-transit',
  '8.5': 'highway-transit',
  '8.6': 'auto-garage',
  '8.7': 'auto-garage',
  '8.8': 'auto-garage',
  '8.10': 'highway-transit',
  // Unit 9
  '9.1': 'corporate-office',
  '9.2': 'corporate-office',
  '9.3': 'clinic-medical',
  '9.4': 'downtown-street',
  '9.5': 'corporate-office',
  '9.6': 'corporate-office',
  '9.7': 'corporate-office',
  '9.8': 'corporate-office',
  '9.10': 'corporate-office',
  '9.11': 'corporate-office',
  // Unit 10
  '10.1': 'corporate-office',
  '10.2': 'corporate-office',
  '10.3': 'industrial-site',
  '10.4': 'farm-orchard',
  '10.5': 'farm-orchard',
  '10.6': 'corporate-office',
  '10.8': 'hotel-lobby',
  '10.9': 'culinary-kitchen',
  '10.10': 'home-workshop',
  '10.11': 'industrial-site',
  '10.12': 'industrial-site',
  '10.13': 'corporate-office',
  // Unit 11
  '11.1': 'school-campus',
  '11.3': 'science-lab',
  '11.4': 'science-lab',
  '11.5': 'history-museum',
  '11.6': 'history-museum',
  '11.7': 'corporate-office',
  '11.8': 'science-lab',
  '11.9': 'forest-wildlife',
  '11.10': 'cosmos-space',
  '11.11': 'forest-wildlife',
  '11.12': 'farm-orchard',
  '11.13': 'ocean-coast',
  '11.14': 'forest-wildlife',
  '11.15': 'farm-orchard',
  '11.16': 'forest-wildlife',
  '11.17': 'weather-sky',
  '11.18': 'school-campus',
  // Unit 12
  '12.1': 'downtown-street',
  '12.2': 'park-meadow',
  '12.3': 'ocean-coast',
  '12.4': 'forest-wildlife',
  '12.5': 'snow-mountain',
  '12.6': 'sports-arena',
  '12.7': 'sports-arena',
  '12.8': 'sports-arena',
  '12.9': 'sports-arena',
  '12.11': 'stage-party',
  '12.12': 'stage-party',
  '12.13': 'stage-party',
  '12.14': 'stage-party',
  '12.15': 'stage-party',
};

export function resolveTopicEnvironment(code: string): SceneEnvironmentId {
  return CODE_TO_ENV[code] ?? 'greeting-plaza';
}

export function isDarkEnvironment(env: SceneEnvironmentId): boolean {
  return env === 'cosmos-space' || env === 'stage-party';
}

interface BackdropProps {
  env: SceneEnvironmentId;
  accent: string;
}

/**
 * Full-bleed 1200x760 Editorial Ligne-Claire illustrated panoramic environments
 * matching the visual richness of the 12 Flagship Artworks.
 * Upper stage (0..582): immersive living world.
 * Lower band (582..760): tinted action-story dock.
 */
export function SceneEnvironmentBackdrop({ env, accent }: BackdropProps) {
  switch (env) {
    case 'cosmos-space':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="584" fill="#0F172A" />
          {/* Soft nebula clouds */}
          <ellipse cx="260" cy="170" rx="230" ry="110" fill="#312E81" fillOpacity="0.55" />
          <ellipse cx="920" cy="210" rx="250" ry="120" fill="#1E3A8A" fillOpacity="0.5" />
          <ellipse cx="620" cy="390" rx="320" ry="110" fill="#581C87" fillOpacity="0.32" />
          {/* Starfield */}
          {[
            [70, 52, 2.5], [180, 96, 2], [310, 44, 3], [450, 82, 2], [580, 38, 2.8],
            [740, 68, 2], [880, 46, 3], [1040, 90, 2.2], [1140, 52, 2.8],
            [110, 290, 2], [360, 270, 2.5], [640, 250, 2], [990, 310, 2.5], [1130, 260, 2],
            [160, 490, 2], [520, 510, 2.2], [840, 480, 2.5], [1090, 500, 2],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={i % 3 === 0 ? '#FDE047' : '#E0F2FE'} fillOpacity="0.85" />
          ))}
          {/* Distant horizon moon arc */}
          <path d="M0 545 Q600 480 1200 545 L1200 584 L0 584 Z" fill="#1E293B" stroke="#334155" strokeWidth="2" />
          {/* Bottom action dock */}
          <rect x="0" y="584" width="1200" height="176" fill="#1E293B" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#64748B" strokeWidth="2.5" />
        </g>
      );

    case 'ocean-coast':
      return (
        <g>
          {/* Bright coastal sky */}
          <rect x="0" y="0" width="1200" height="230" fill="#BAE6FD" />
          <circle cx="1070" cy="72" r="38" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
          <path d="M120 74 Q148 52 178 68 Q206 56 226 78 Q170 86 120 74 Z" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M510 58 Q544 38 580 56 Q612 46 632 68 Q566 76 510 58 Z" fill="#FFFFFF" fillOpacity="0.8" />
          {/* Deep turquoise sea */}
          <rect x="0" y="210" width="1200" height="240" fill="#38BDF8" />
          <path d="M0 248 Q150 228 300 248 T600 248 T900 248 T1200 248" fill="none" stroke="#E0F2FE" strokeWidth="4" strokeOpacity="0.6" />
          <path d="M0 326 Q180 306 360 326 T720 326 T1080 326 T1200 326" fill="none" stroke="#BAE6FD" strokeWidth="3.5" strokeOpacity="0.5" />
          {/* Golden sandy shoreline */}
          <path d="M0 432 Q320 400 660 426 T1200 416 L1200 584 L0 584 Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <path d="M0 434 Q320 404 660 428 T1200 418" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#E0F2FE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'forest-wildlife':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="250" fill="#D8F3DC" />
          <circle cx="1050" cy="68" r="34" fill="#FEF08A" />
          {/* Layered misty mountains */}
          <polygon points="0,240 210,108 420,240" fill="#95D5B2" />
          <polygon points="290,240 540,94 790,240" fill="#74C69D" />
          <polygon points="690,240 940,118 1200,240" fill="#95D5B2" />
          {/* Rolling emerald meadow */}
          <path d="M0 228 Q320 192 640 226 T1200 214 L1200 584 L0 584 Z" fill="#ECFDF5" />
          <path d="M0 398 Q360 368 720 396 T1200 384 L1200 584 L0 584 Z" fill="#D1FAE5" />
          {/* Background pine tree silhouettes */}
          {[42, 114, 1082, 1152].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${idx % 2 === 0 ? 156 : 174})`}>
              <polygon points="0,78 24,0 48,78" fill="#15803D" fillOpacity="0.45" />
              <rect x="20" y="76" width="8" height="18" fill="#78350F" fillOpacity="0.45" />
            </g>
          ))}
          <rect x="0" y="584" width="1200" height="176" fill="#DCFCE7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'snow-mountain':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="255" fill="#DBEAFE" />
          <circle cx="150" cy="68" r="32" fill="#FEF9C3" />
          {/* Snow-capped peaks */}
          <polygon points="0,260 220,76 460,260" fill="#93C5FD" />
          <polygon points="164,122 220,76 278,122 246,112 220,126 196,112" fill="#FFFFFF" />
          <polygon points="360,260 660,64 960,260" fill="#60A5FA" />
          <polygon points="582,115 660,64 738,115 700,104 660,120 620,104" fill="#FFFFFF" />
          <polygon points="820,260 1040,94 1200,260" fill="#93C5FD" />
          {/* Crisp ski slope + frozen lake */}
          <path d="M0 245 Q420 212 860 242 T1200 230 L1200 584 L0 584 Z" fill="#F0F9FF" />
          <ellipse cx="940" cy="495" rx="220" ry="52" fill="#BAE6FD" fillOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#E0F2FE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'weather-sky':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="340" fill="#E0F2FE" />
          {/* Subtle rainbow arc */}
          <path d="M180 340 A420 260 0 0 1 1020 340" fill="none" stroke="#FCA5A5" strokeWidth="14" strokeOpacity="0.35" />
          <path d="M196 340 A404 246 0 0 1 1004 340" fill="none" stroke="#FDE047" strokeWidth="14" strokeOpacity="0.35" />
          <path d="M212 340 A388 232 0 0 1 988 340" fill="none" stroke="#86EFAC" strokeWidth="14" strokeOpacity="0.35" />
          <path d="M228 340 A372 218 0 0 1 972 340" fill="none" stroke="#93C5FD" strokeWidth="14" strokeOpacity="0.35" />
          {/* Sun & clouds */}
          <circle cx="110" cy="72" r="34" fill="#FDE047" />
          <path d="M920 74 Q950 50 986 68 Q1016 58 1036 80 Q974 88 920 74 Z" fill="#FFFFFF" />
          {/* Rolling sunlit green hills */}
          <path d="M0 326 Q300 278 600 320 T1200 304 L1200 584 L0 584 Z" fill="#DCFCE7" />
          <path d="M0 448 Q400 412 800 446 T1200 434 L1200 584 L0 584 Z" fill="#BBF7D0" fillOpacity="0.6" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF9C3" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'sports-arena':
      return (
        <g>
          {/* Stadium sky & floodlights */}
          <rect x="0" y="0" width="1200" height="175" fill="#DBEAFE" />
          <path d="M0 175 L0 120 Q600 84 1200 120 L1200 175 Z" fill="#94A3B8" fillOpacity="0.35" />
          {/* Vibrant striped stadium turf */}
          <rect x="0" y="175" width="1200" height="409" fill="#DCFCE7" />
          {[0, 240, 480, 720, 960].map((x) => (
            <rect key={x} x={x} y="175" width="120" height="409" fill="#BBF7D0" fillOpacity="0.55" />
          ))}
          {/* White crisp field lines */}
          <line x1="0" y1="210" x2="1200" y2="210" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.85" />
          <circle cx="600" cy="390" r="88" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.8" />
          <line x1="600" y1="210" x2="600" y2="584" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.8" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF3C7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'stage-party':
      return (
        <g>
          {/* Warm evening celebration / concert theater */}
          <rect x="0" y="0" width="1200" height="584" fill="#1E1B4B" />
          {/* Velvet side drapes */}
          <path d="M0 0 H155 Q110 260 155 584 H0 Z" fill="#9F1239" fillOpacity="0.65" />
          <path d="M1200 0 H1045 Q1090 260 1045 584 H1200 Z" fill="#9F1239" fillOpacity="0.65" />
          {/* Warm string light garland across top */}
          <path d="M0 44 Q300 96 600 48 T1200 44" fill="none" stroke="#FDE047" strokeWidth="2.5" strokeOpacity="0.7" />
          {[90, 210, 330, 450, 570, 690, 810, 930, 1050, 1140].map((x, i) => (
            <circle key={i} cx={x} cy={52 + (i % 2 === 0 ? 12 : 2)} r="7" fill={i % 2 === 0 ? '#FDE047' : '#F472B6'} />
          ))}
          {/* Stage spotlight cones */}
          <polygon points="360,0 160,584 560,584" fill="#FDE047" fillOpacity="0.08" />
          <polygon points="840,0 640,584 1040,584" fill="#38BDF8" fillOpacity="0.08" />
          {/* Warm wooden stage floor */}
          <rect x="0" y="476" width="1200" height="108" fill="#4C1D95" fillOpacity="0.55" />
          <rect x="0" y="584" width="1200" height="176" fill="#312E81" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#F59E0B" strokeWidth="2.5" />
        </g>
      );

    case 'market-stall':
      return (
        <g>
          {/* Warm sunlit market wall */}
          <rect x="0" y="0" width="1200" height="420" fill="#FFFBEB" />
          {/* Striped market awning across top */}
          {Array.from({ length: 15 }).map((_, i) => (
            <rect
              key={i}
              x={i * 80}
              y="0"
              width="80"
              height="56"
              fill={i % 2 === 0 ? accent : '#FEF3C7'}
              fillOpacity={i % 2 === 0 ? 0.85 : 1}
            />
          ))}
          <line x1="0" y1="56" x2="1200" y2="56" stroke="#1E293B" strokeWidth="2.2" />
          {/* Wooden display shelf bands */}
          <rect x="0" y="294" width="1200" height="16" fill="#D97706" fillOpacity="0.35" />
          <rect x="0" y="420" width="1200" height="164" fill="#FEF3C7" />
          <line x1="0" y1="420" x2="1200" y2="420" stroke="#D97706" strokeWidth="2" strokeOpacity="0.4" />
          <rect x="0" y="584" width="1200" height="176" fill="#FDE68A" fillOpacity="0.55" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'culinary-kitchen':
      return (
        <g>
          {/* Bright subway-tile kitchen wall */}
          <rect x="0" y="0" width="1200" height="390" fill="#F8FAFC" />
          {[70, 140, 210, 280, 350].map((y) => (
            <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#E2E8F0" strokeWidth="1.5" />
          ))}
          {/* Sunny kitchen window right */}
          <rect x="930" y="24" width="210" height="132" rx="10" fill="#E0F2FE" stroke="#94A3B8" strokeWidth="2.4" />
          <line x1="1035" y1="24" x2="1035" y2="156" stroke="#94A3B8" strokeWidth="2" />
          {/* Warm butcher-block counter */}
          <rect x="0" y="390" width="1200" height="194" fill="#FEF3C7" />
          <rect x="0" y="384" width="1200" height="16" fill="#D97706" fillOpacity="0.45" />
          <rect x="0" y="584" width="1200" height="176" fill="#F1F5F9" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'fast-food-diner':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#FFF7ED" />
          {/* Retro diner checkered accent band */}
          {Array.from({ length: 30 }).map((_, i) => (
            <rect key={i} x={i * 40} y="0" width="40" height="24" fill={i % 2 === 0 ? '#DC2626' : '#FFFFFF'} />
          ))}
          <rect x="0" y="390" width="1200" height="194" fill="#FED7AA" fillOpacity="0.55" />
          <line x1="0" y1="390" x2="1200" y2="390" stroke="#EA580C" strokeWidth="3" strokeOpacity="0.45" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF3C7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'dining-room':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#FEFCE8" />
          {/* Warm pendant glow */}
          <circle cx="400" cy="40" r="65" fill="#FDE047" fillOpacity="0.22" />
          <circle cx="800" cy="40" r="65" fill="#FDE047" fillOpacity="0.22" />
          {/* Wainscoting & oak dining floor */}
          <rect x="0" y="360" width="1200" height="224" fill="#FDE68A" fillOpacity="0.45" />
          <line x1="0" y1="360" x2="1200" y2="360" stroke="#B45309" strokeWidth="2.5" strokeOpacity="0.4" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF3C7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'family-living':
      return (
        <g>
          {/* Warm cream living room wall */}
          <rect x="0" y="0" width="1200" height="396" fill="#FAF7F2" />
          {/* Large sunlit living-room window */}
          <rect x="470" y="22" width="260" height="148" rx="10" fill="#E0F2FE" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="600" y1="22" x2="600" y2="170" stroke="#CBD5E1" strokeWidth="2.2" />
          <rect x="454" y="20" width="28" height="156" rx="6" fill={accent} fillOpacity="0.3" />
          <rect x="718" y="20" width="28" height="156" rx="6" fill={accent} fillOpacity="0.3" />
          {/* Warm wood floor + soft woven rug */}
          <rect x="0" y="396" width="1200" height="188" fill="#F3E8D2" />
          <ellipse cx="600" cy="496" rx="440" ry="64" fill="#FFFFFF" fillOpacity="0.55" stroke={accent} strokeWidth="2" strokeOpacity="0.25" />
          <rect x="0" y="584" width="1200" height="176" fill="#EFEAE0" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'bedroom-cozy':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#EEF2FF" />
          {/* Soft sunrise window */}
          <rect x="80" y="24" width="180" height="126" rx="12" fill="#FEF3C7" stroke="#A5B4FC" strokeWidth="2.4" />
          <rect x="0" y="390" width="1200" height="194" fill="#E0E7FF" fillOpacity="0.7" />
          <ellipse cx="600" cy="492" rx="430" ry="58" fill="#FFFFFF" fillOpacity="0.65" />
          <rect x="0" y="584" width="1200" height="176" fill="#F1F5F9" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'bathroom-spa':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#ECFEFF" />
          {/* Spa ceramic grid */}
          {[90, 180, 270, 360].map((y) => (
            <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#A5F3FC" strokeWidth="1.5" />
          ))}
          <rect x="0" y="390" width="1200" height="194" fill="#CFFAFE" />
          <rect x="0" y="584" width="1200" height="176" fill="#E0F2FE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'neighborhood-home':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="270" fill="#E0F2FE" />
          <circle cx="1090" cy="64" r="32" fill="#FDE047" />
          {/* Distant neighborhood roofs */}
          <polygon points="40,260 120,192 200,260" fill="#CBD5E1" fillOpacity="0.6" />
          <polygon points="980,260 1070,186 1160,260" fill="#CBD5E1" fillOpacity="0.6" />
          {/* Sunny green lawn & walkway */}
          <rect x="0" y="260" width="1200" height="324" fill="#DCFCE7" />
          <polygon points="480,584 550,260 650,260 720,584" fill="#F1F5F9" fillOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF9C3" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'home-workshop':
      return (
        <g>
          {/* Bright workshop pegboard wall */}
          <rect x="0" y="0" width="1200" height="385" fill="#F1F5F9" />
          <g fill="#CBD5E1" fillOpacity="0.7">
            {[60, 120, 180, 240, 300].map((y) =>
              [80, 200, 320, 440, 560, 680, 800, 920, 1040, 1120].map((x) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
              ))
            )}
          </g>
          {/* Solid wooden workbench */}
          <rect x="0" y="385" width="1200" height="199" fill="#FEF3C7" />
          <rect x="0" y="380" width="1200" height="14" fill="#B45309" fillOpacity="0.45" />
          <rect x="0" y="584" width="1200" height="176" fill="#E2E8F0" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'fashion-atelier':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="396" fill="#F0F9FF" />
          {/* Boutique garment rail */}
          <line x1="60" y1="54" x2="1140" y2="54" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          {/* Warm oak boutique floor */}
          <rect x="0" y="396" width="1200" height="188" fill="#FEF3C7" fillOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#E0F2FE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'clinic-medical':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="395" fill="#F0F9FF" />
          <rect x="0" y="0" width="1200" height="16" fill="#2563EB" fillOpacity="0.8" />
          {/* Subtle medical wall band */}
          <rect x="0" y="275" width="1200" height="120" fill="#DBEAFE" fillOpacity="0.55" />
          {/* Crisp clinical floor */}
          <rect x="0" y="395" width="1200" height="189" fill="#FFFFFF" />
          <rect x="0" y="584" width="1200" height="176" fill="#DBEAFE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'pharmacy-counter':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#ECFDF5" />
          <rect x="0" y="0" width="1200" height="18" fill="#10B981" />
          <line x1="0" y1="165" x2="1200" y2="165" stroke="#A7F3D0" strokeWidth="6" />
          <line x1="0" y1="300" x2="1200" y2="300" stroke="#A7F3D0" strokeWidth="6" />
          <rect x="0" y="390" width="1200" height="194" fill="#FFFFFF" />
          <rect x="0" y="584" width="1200" height="176" fill="#D1FAE5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'downtown-street':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="250" fill="#DBEAFE" />
          {/* City skyline silhouette */}
          <rect x="30" y="90" width="110" height="180" fill="#C7D2FE" />
          <rect x="160" y="55" width="95" height="215" fill="#A5B4FC" />
          <rect x="940" y="68" width="115" height="202" fill="#A5B4FC" />
          <rect x="1070" y="102" width="100" height="168" fill="#C7D2FE" />
          {/* Sidewalk & clean asphalt avenue */}
          <rect x="0" y="250" width="1200" height="138" fill="#F1F5F9" />
          <rect x="0" y="388" width="1200" height="196" fill="#E2E8F0" />
          <line x1="0" y1="484" x2="1200" y2="484" stroke="#FACC15" strokeWidth="5" strokeDasharray="34 26" />
          <rect x="0" y="584" width="1200" height="176" fill="#EEF2FF" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'civic-hall':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="395" fill="#F5F3FF" />
          {/* Classical arches & columns */}
          {[140, 440, 740, 1040].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 95} 395 V140 A95 95 0 0 1 ${cx + 95} 140 V395`}
              fill="#FFFFFF"
              fillOpacity="0.65"
              stroke="#C4B5FD"
              strokeWidth="2.5"
            />
          ))}
          <rect x="0" y="395" width="1200" height="189" fill="#EDE9FE" />
          <rect x="0" y="584" width="1200" height="176" fill="#E0E7FF" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'emergency-safety':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="360" fill="#FEF2F2" />
          <rect x="0" y="0" width="1200" height="16" fill="#DC2626" fillOpacity="0.85" />
          <rect x="0" y="360" width="1200" height="224" fill="#F1F5F9" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEE2E2" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'highway-transit':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="240" fill="#E0F2FE" />
          <path d="M0 240 Q280 164 560 226 T1200 210 L1200 310 L0 310 Z" fill="#C4B5FD" fillOpacity="0.45" />
          {/* Scenic highway & transit corridor */}
          <rect x="0" y="295" width="1200" height="289" fill="#E2E8F0" />
          <line x1="0" y1="436" x2="1200" y2="436" stroke="#FFFFFF" strokeWidth="6" strokeDasharray="42 28" />
          <rect x="0" y="584" width="1200" height="176" fill="#F3E8FF" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'auto-garage':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="380" fill="#F8FAFC" />
          <rect x="0" y="0" width="1200" height="16" fill="#7C3AED" />
          <rect x="0" y="380" width="1200" height="204" fill="#E2E8F0" />
          <rect x="0" y="584" width="1200" height="176" fill="#EDE9FE" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'corporate-office':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="392" fill="#F8FAFC" />
          {/* Panoramic glass office window with soft skyline */}
          <rect x="64" y="20" width="1072" height="156" rx="14" fill="#E0F2FE" fillOpacity="0.65" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="130" y="96" width="60" height="80" fill="#BAE6FD" />
          <rect x="210" y="72" width="70" height="104" fill="#93C5FD" fillOpacity="0.6" />
          <rect x="920" y="84" width="80" height="92" fill="#BAE6FD" />
          {/* Warm architectural desk floor */}
          <rect x="0" y="392" width="1200" height="192" fill="#FDF2F8" fillOpacity="0.65" />
          <rect x="0" y="584" width="1200" height="176" fill="#F1F5F9" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'industrial-site':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="360" fill="#FFF7ED" />
          {/* Safety hazard top trim */}
          <rect x="0" y="0" width="1200" height="16" fill="#F59E0B" />
          <rect x="0" y="360" width="1200" height="224" fill="#E2E8F0" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF3C7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'farm-orchard':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="250" fill="#E0F2FE" />
          <circle cx="1060" cy="64" r="34" fill="#FDE047" />
          {/* Sunlit farm hills */}
          <path d="M0 245 Q320 176 680 232 T1200 214 L1200 584 L0 584 Z" fill="#DCFCE7" />
          <path d="M0 404 Q420 374 860 406 T1200 392 L1200 584 L0 584 Z" fill="#BEF264" fillOpacity="0.45" />
          {/* White farm fence rail */}
          <line x1="0" y1="274" x2="1200" y2="274" stroke="#FFFFFF" strokeWidth="5" strokeOpacity="0.8" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF9C3" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'hotel-lobby':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#FFFBEB" />
          <rect x="0" y="0" width="1200" height="14" fill="#D97706" />
          {/* Grand hotel lobby arches */}
          {[220, 600, 980].map((cx) => (
            <path key={cx} d={`M${cx - 110} 390 V130 A110 110 0 0 1 ${cx + 110} 130 V390`} fill="#FEF3C7" fillOpacity="0.65" stroke="#F59E0B" strokeWidth="2" strokeOpacity="0.4" />
          ))}
          <rect x="0" y="390" width="1200" height="194" fill="#FDE68A" fillOpacity="0.4" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF3C7" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'science-lab':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="395" fill="#F0FDF4" />
          {/* Subtle lab grid */}
          {[80, 160, 240, 320].map((y) => (
            <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#BBF7D0" strokeWidth="1.2" />
          ))}
          {[150, 300, 450, 600, 750, 900, 1050].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="395" stroke="#BBF7D0" strokeWidth="1.2" />
          ))}
          {/* Clean slate lab counter */}
          <rect x="0" y="395" width="1200" height="189" fill="#E2E8F0" fillOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#FFEDD5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'history-museum':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="395" fill="#FFF7ED" />
          {[200, 600, 1000].map((cx) => (
            <path key={cx} d={`M${cx - 125} 395 V120 A125 125 0 0 1 ${cx + 125} 120 V395`} fill="#FFEDD5" fillOpacity="0.7" stroke="#FB923C" strokeWidth="2" strokeOpacity="0.4" />
          ))}
          <rect x="0" y="395" width="1200" height="189" fill="#FED7AA" fillOpacity="0.45" />
          <rect x="0" y="584" width="1200" height="176" fill="#FFEDD5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'school-campus':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="260" fill="#E0F2FE" />
          <circle cx="1060" cy="64" r="30" fill="#FDE047" />
          {/* Campus green quad */}
          <path d="M0 246 Q400 218 800 246 T1200 236 L1200 584 L0 584 Z" fill="#DCFCE7" />
          <polygon points="440,584 540,246 660,246 760,584" fill="#FEF3C7" fillOpacity="0.75" />
          <rect x="0" y="584" width="1200" height="176" fill="#ECFDF5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'park-meadow':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="240" fill="#E0F2FE" />
          <circle cx="110" cy="62" r="32" fill="#FDE047" />
          <path d="M0 226 Q340 176 680 222 T1200 206 L1200 584 L0 584 Z" fill="#DCFCE7" />
          <ellipse cx="940" cy="236" rx="180" ry="38" fill="#7DD3FC" fillOpacity="0.7" />
          <rect x="0" y="584" width="1200" height="176" fill="#FEF9C3" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'study-desk':
      return (
        <g>
          <rect x="0" y="0" width="1200" height="390" fill="#F0FDF4" />
          <rect x="80" y="22" width="1040" height="142" rx="16" fill="#FFFFFF" fillOpacity="0.75" stroke="#BBF7D0" strokeWidth="2" />
          <rect x="0" y="390" width="1200" height="194" fill="#FEF3C7" fillOpacity="0.65" />
          <rect x="0" y="584" width="1200" height="176" fill="#ECFDF5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );

    case 'greeting-plaza':
    default:
      return (
        <g>
          <rect x="0" y="0" width="1200" height="250" fill="#E0F2FE" />
          <circle cx="1050" cy="66" r="32" fill="#FDE047" />
          <path d="M0 236 Q320 190 640 232 T1200 218 L1200 370 L0 370 Z" fill="#DCFCE7" />
          <rect x="0" y="365" width="1200" height="219" fill="#FEF9C3" fillOpacity="0.55" />
          <rect x="0" y="584" width="1200" height="176" fill="#ECFDF5" />
          <line x1="0" y1="584" x2="1200" y2="584" stroke="#1E293B" strokeWidth="2.5" />
        </g>
      );
  }
}
