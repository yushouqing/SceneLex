import { ACTION_TILE_SLOTS, OBJECT_TILE_SLOTS, type TopicVisualMetadata } from '@/data/topics/builder';
import { isDarkEnvironment, SceneEnvironmentBackdrop } from './SceneEnvironments';
import { ConcreteObjectIllustration } from './concrete/ConcreteObjectArt';
import { ActionVignetteIllustration } from './concrete/ActionVignettesArt';

/**
 * Full-bleed Panoramic Illustrated Scene rendered for all 156 unit-level topics
 * (`viewBox="0 0 1200 760"`).
 *
 * Upgraded to match the visual immersion & spatial memory power of the 12
 * Flagship Scenes:
 * 1. Full-bleed domain-specific panoramic environment (sky, horizon, room, stage).
 * 2. 8 large, vivid, full-color concrete objects staged naturally inside the world
 *    with soft elliptical ground shadows (zero rigid boxed grid!).
 * 3. 4 bottom Action Storyboard Mini-Scenes featuring expressive human/motion vignettes.
 * 4. Zero English/Chinese text spoilers so Blind Recall (Mode 2) stays 100% pure!
 */
export function TopicVisualBoardArtwork({ visual }: { visual: TopicVisualMetadata }) {
  const { accentColor, code, environment, objectSubjects, actionSubjects } = visual;
  const darkEnv = isDarkEnvironment(environment);

  return (
    <g aria-hidden="true">
      {/* 1. Full-bleed domain-tailored panoramic environment backdrop */}
      <SceneEnvironmentBackdrop env={environment} accent={accentColor} />

      {/* Subtle corner plate stamp (non-spoiler code only) */}
      <g transform="translate(18, 12)">
        <rect
          x="0"
          y="0"
          width="66"
          height="28"
          rx="9"
          fill={accentColor}
          fillOpacity="0.92"
          stroke={darkEnv ? '#FFFFFF' : '#1E293B'}
          strokeWidth="1.8"
        />
        <text x="33" y="19" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
          {code}
        </text>
      </g>

      {/* 2. 8 Concrete Full-Color Illustrated Objects staged directly in the world */}
      {OBJECT_TILE_SLOTS.map((slot, idx) => {
        const subject = objectSubjects[idx] ?? 'book-stack';
        const cx = slot.x + slot.w / 2;
        const groundY = slot.y + slot.h - 24;
        const artX = slot.x + 22;
        const artY = slot.y + 18;

        return (
          <g key={idx}>
            {/* Soft natural luminous backdrop halo on dark scenes so art pops effortlessly */}
            {darkEnv && (
              <ellipse
                cx={cx}
                cy={slot.y + slot.h / 2 + 4}
                rx="106"
                ry="86"
                fill="#FFFFFF"
                fillOpacity="0.12"
              />
            )}
            {/* Soft grounded elliptical cast shadow under each object */}
            <ellipse
              cx={cx}
              cy={groundY}
              rx="86"
              ry="16"
              fill={darkEnv ? '#020617' : '#0F172A'}
              fillOpacity={darkEnv ? 0.45 : 0.12}
            />
            {/* Generous concrete full-color Ligne-Claire illustration (scaled 1.12x -> ~224x180) */}
            <g transform={`translate(${artX}, ${artY}) scale(1.12)`}>
              <ConcreteObjectIllustration subject={subject} accent={accentColor} />
            </g>
          </g>
        );
      })}

      {/* 3. 4 Bottom Expressive Action Storyboard Vignettes (A–D) */}
      {ACTION_TILE_SLOTS.map((slot, idx) => {
        const action = actionSubjects[idx] ?? 'act-check';
        return (
          <g key={idx}>
            {/* Subtle comic-strip storyboard frame with clean warm mat */}
            <rect
              x={slot.x + 3}
              y={slot.y + 4}
              width={slot.w}
              height={slot.h}
              rx="18"
              fill="#0F172A"
              fillOpacity={darkEnv ? 0.35 : 0.09}
            />
            <rect
              x={slot.x}
              y={slot.y}
              width={slot.w}
              height={slot.h}
              rx="18"
              fill={darkEnv ? '#F8FAFC' : '#FFFFFF'}
              fillOpacity={darkEnv ? 0.96 : 0.94}
              stroke="#1E293B"
              strokeWidth="2.4"
            />
            {/* Warm sunlit mini-stage background inside action storyboard */}
            <rect
              x={slot.x + 12}
              y={slot.y + 12}
              width={slot.w - 24}
              height={slot.h - 24}
              rx="12"
              fill="#FEF9C3"
              fillOpacity="0.6"
            />
            {/* Expressive human/motion mini-scene */}
            <g transform={`translate(${slot.x + 24}, ${slot.y + 16})`}>
              <ActionVignetteIllustration action={action} accent={accentColor} />
            </g>
          </g>
        );
      })}
    </g>
  );
}
