import { ACTION_TILE_SLOTS, OBJECT_TILE_SLOTS, type TopicVisualMetadata } from '@/data/topics/builder';
import { EditorialMotifGlyph } from './EditorialMotifs';

/**
 * Editorial Ligne-Claire Illustrated Picture Dictionary Board rendered for all
 * 156 unit-level topic scenes (`viewBox="0 0 1200 760"`).
 * Zero text spoilers on the cards so Blind Recall (Mode 2) remains authentic!
 */
export function TopicVisualBoardArtwork({ visual }: { visual: TopicVisualMetadata }) {
  const { accentColor, code, objectMotifs, actionMotifs } = visual;

  return (
    <g aria-hidden="true">
      {/* Warm archival paper backdrop */}
      <rect x="0" y="0" width="1200" height="760" fill="#F8F7F2" />

      {/* Architectural top plate bar */}
      <rect x="0" y="0" width="1200" height="102" fill="#FFFFFF" />
      <rect x="0" y="0" width="1200" height="10" fill={accentColor} />
      <line x1="0" y1="102" x2="1200" y2="102" stroke="#1E293B" strokeWidth="2.4" />

      {/* Subtle architectural dot grid in main gallery */}
      <g fill="#CBD5E1" fillOpacity="0.45">
        {[150, 260, 370, 480, 560].map((y) =>
          [40, 322, 600, 878, 1160].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />)
        )}
      </g>

      {/* Topic Plate Badge (non-spoiler code & dual-track legend dots) */}
      <rect x="56" y="30" width="96" height="44" rx="12" fill={accentColor} stroke="#1E293B" strokeWidth="2.4" />
      <text x="104" y="59" textAnchor="middle" fontSize="20" fontWeight="800" fill="#FFFFFF">
        {code}
      </text>

      {/* Decorative editorial rule lines */}
      <rect x="174" y="42" width="260" height="10" rx="5" fill="#E2E8F0" />
      <rect x="174" y="60" width="168" height="8" rx="4" fill="#CBD5E1" />

      {/* Right legend pills (Circle = Objects 1-8, Square = Actions A-D) */}
      <g transform="translate(860, 34)">
        <rect x="0" y="0" width="134" height="36" rx="18" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.6" />
        <circle cx="22" cy="18" r="10" fill={accentColor} />
        <text x="22" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">1</text>
        <text x="42" y="23" fontSize="13" fontWeight="700" fill="#334155">1–8 Objects</text>

        <rect x="148" y="0" width="136" height="36" rx="18" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
        <rect x="160" y="8" width="20" height="20" rx="5" fill="#D97706" />
        <text x="170" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">A</text>
        <text x="188" y="23" fontSize="13" fontWeight="700" fill="#78350F">A–D Actions</text>
      </g>

      {/* 8 Object/Concept Illustrated Vignette Cards (4 x 2 Grid) */}
      {OBJECT_TILE_SLOTS.map((slot, idx) => {
        const motif = objectMotifs[idx] ?? 'study-books';
        const tint = idx % 2 === 0 ? '#FFFFFF' : '#FCFDFB';
        return (
          <g key={idx}>
            {/* Soft drop shadow */}
            <rect x={slot.x + 4} y={slot.y + 5} width={slot.w} height={slot.h} rx="18" fill="#1E293B" fillOpacity="0.08" />
            {/* Main card frame */}
            <rect x={slot.x} y={slot.y} width={slot.w} height={slot.h} rx="18" fill={tint} stroke="#1E293B" strokeWidth="2.4" />
            {/* Inner subtle paper mat */}
            <rect
              x={slot.x + 12}
              y={slot.y + 12}
              width={slot.w - 24}
              height={slot.h - 24}
              rx="12"
              fill={accentColor}
              fillOpacity="0.07"
            />
            {/* Centered Editorial Ligne-Claire Illustration Glyph */}
            <g transform={`translate(${slot.x + 58}, ${slot.y + 48})`}>
              <EditorialMotifGlyph motif={motif} accent={accentColor} />
            </g>
          </g>
        );
      })}

      {/* Bottom Action Studio Dock */}
      <rect x="0" y="582" width="1200" height="178" fill="#ECEAE0" />
      <line x1="0" y1="582" x2="1200" y2="582" stroke="#1E293B" strokeWidth="2.5" />

      {/* 4 Action Vignette Cards (A-D) */}
      {ACTION_TILE_SLOTS.map((slot, idx) => {
        const motif = actionMotifs[idx] ?? 'action-talk';
        return (
          <g key={idx}>
            <rect x={slot.x + 3} y={slot.y + 4} width={slot.w} height={slot.h} rx="16" fill="#1E293B" fillOpacity="0.08" />
            <rect x={slot.x} y={slot.y} width={slot.w} height={slot.h} rx="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
            {/* Scaled action icon inside right vignette box */}
            <rect
              x={slot.x + 132}
              y={slot.y + 16}
              width="108"
              height="86"
              rx="12"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="1.8"
            />
            <g transform={`translate(${slot.x + 138}, ${slot.y + 22}) scale(0.68)`}>
              <EditorialMotifGlyph motif={motif} accent={accentColor} />
            </g>
            {/* Clean decorative action-track progress lines (zero text spoiler) */}
            <rect x={slot.x + 22} y={slot.y + 84} width="92" height="8" rx="4" fill="#E2E8F0" />
            <rect x={slot.x + 22} y={slot.y + 98} width="64" height="6" rx="3" fill="#CBD5E1" />
          </g>
        );
      })}
    </g>
  );
}
