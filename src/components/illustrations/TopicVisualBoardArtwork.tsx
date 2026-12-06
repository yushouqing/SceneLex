import { ACTION_TILE_SLOTS, type TopicVisualMetadata } from '@/data/topics/builder';
import { isDarkEnvironment, SceneEnvironmentBackdrop, type SceneEnvironmentId } from './SceneEnvironments';
import { ConcreteObjectIllustration } from './concrete/ConcreteObjectArt';
import { ActionVignetteIllustration } from './concrete/ActionVignettesArt';

export interface TopicArtworkProps {
  visual: TopicVisualMetadata;
  /** Optional 2.5D pointer parallax offset (-1..+1) */
  parallax?: { x: number; y: number };
  /** Revealed hotspot IDs when Silhouette Recall is active */
  revealedIds?: Set<string>;
}

function AmbientLivingDetails({ env }: { env: SceneEnvironmentId }) {
  switch (env) {
    case 'culinary-kitchen':
    case 'fast-food-diner':
    case 'dining-room':
      return (
        <g className="pointer-events-none" opacity="0.55">
          {[190, 560, 960].map((x, idx) => (
            <path
              key={x}
              d={`M${x} 370 Q${x - 10} 340 ${x + 6} 312 T${x - 4} 266`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              className="ambient-steam"
              style={{ animationDelay: `${idx * 0.9}s` }}
            />
          ))}
        </g>
      );

    case 'cosmos-space':
      return (
        <g className="pointer-events-none">
          {[
            [140, 120], [420, 62], [790, 118], [1060, 146], [280, 440], [920, 456],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx % 2 === 0 ? 4.5 : 3.2}
              fill="#FEF08A"
              className="ambient-twinkle"
              style={{ animationDelay: `${idx * 0.45}s` }}
            />
          ))}
        </g>
      );

    case 'ocean-coast':
      return (
        <g className="pointer-events-none">
          <path
            d="M40 264 Q140 248 240 264 T440 264 T640 264 T840 264 T1040 264"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeOpacity="0.55"
            className="ambient-wave"
          />
          <circle cx="960" cy="74" r="46" fill="#FDE047" fillOpacity="0.18" className="ambient-flicker" />
        </g>
      );

    case 'stage-party':
      return (
        <g className="pointer-events-none">
          {[150, 390, 630, 870, 1080].map((cx, idx) => (
            <circle
              key={cx}
              cx={cx}
              cy={56 + (idx % 2) * 10}
              r="14"
              fill={idx % 2 === 0 ? '#FDE047' : '#F472B6'}
              fillOpacity="0.28"
              className="ambient-flicker"
              style={{ animationDelay: `${idx * 0.35}s` }}
            />
          ))}
        </g>
      );

    case 'weather-sky':
    case 'park-meadow':
    case 'forest-wildlife':
    case 'farm-orchard':
    case 'neighborhood-home':
    case 'school-campus':
      return (
        <g className="pointer-events-none" opacity="0.72">
          <path
            d="M210 64 Q236 44 264 58 Q290 48 308 68 Q258 76 210 64 Z"
            fill="#FFFFFF"
            className="ambient-float"
          />
          <path
            d="M730 54 Q762 34 794 50 Q822 40 842 62 Q782 70 730 54 Z"
            fill="#FFFFFF"
            className="ambient-float"
            style={{ animationDelay: '1.8s' }}
          />
        </g>
      );

    default:
      return null;
  }
}

/**
 * Full-bleed Panoramic Illustrated Scene rendered for all 156 unit-level topics
 * (`viewBox="0 0 1200 760"`).
 *
 * SceneLex 2.0 Architecture:
 * 1. Full-bleed domain panoramic environment with subtle atmospheric lighting & ambient motion.
 * 2. 6 spatial perspective layouts (interior-room, street-perspective, market-shelf,
 *    sky-land-water, orbital-focus, stage-showcase) with 2.5D multi-layer parallax.
 * 3. 8 large, vivid, full-color concrete objects (0 duplicates inside any scene) supporting
 *    Brain-Science Silhouette Recall (`data-scene-object`).
 * 4. 4 bottom Expressive Action Storyboard Vignettes (A–D).
 * 5. Zero English/Chinese text spoilers so Blind Recall remains 100% pure!
 */
export function TopicVisualBoardArtwork({
  visual,
  parallax = { x: 0, y: 0 },
  revealedIds,
}: TopicArtworkProps) {
  const { accentColor, code, environment, slots, objectSubjects, actionSubjects } = visual;
  const darkEnv = isDarkEnvironment(environment);
  const codeKey = code.replace(/\./g, '-');

  const bgShiftX = parallax.x * -5;
  const bgShiftY = parallax.y * -3;
  const midShiftX = parallax.x * 4;
  const midShiftY = parallax.y * 2.5;
  const frontShiftX = parallax.x * 9;
  const frontShiftY = parallax.y * 5;

  const gradId = `scene-light-${codeKey}`;

  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="18%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={darkEnv ? 0.08 : 0.32} />
          <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity={darkEnv ? 0.25 : 0.09} />
        </radialGradient>
      </defs>

      {/* Layer 0: Full-bleed panoramic environment with subtle far-depth parallax */}
      <g
        style={{
          transform: `translate3d(${bgShiftX}px, ${bgShiftY}px, 0)`,
          transition: 'transform 160ms ease-out',
        }}
      >
        <SceneEnvironmentBackdrop env={environment} accent={accentColor} />
        <AmbientLivingDetails env={environment} />
      </g>

      {/* Atmospheric top-light & warm depth wash */}
      <rect x="0" y="0" width="1200" height="584" fill={`url(#${gradId})`} className="pointer-events-none" />

      {/* Subtle corner plate stamp (non-spoiler code only) */}
      <g transform="translate(16, 12)">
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

      {/* Layers 1 & 2: 8 Concrete Full-Color Objects with depth-scaled perspective & 2.5D parallax */}
      {slots.map((slot, idx) => {
        const subject = objectSubjects[idx] ?? 'book-stack';
        const hotspotId = `t${codeKey}-o${idx + 1}`;
        const isRevealed = revealedIds ? revealedIds.has(hotspotId) : false;
        const cx = slot.x + slot.w / 2;
        const cy = slot.y + slot.h / 2;
        const groundY = slot.y + slot.h - 20;
        const scale = slot.depthScale;
        const drawW = 200 * scale;
        const drawH = 160 * scale;
        const artX = cx - drawW / 2;
        const artY = cy - drawH / 2 - 4;
        const sx = slot.layer === 'front' ? frontShiftX : midShiftX;
        const sy = slot.layer === 'front' ? frontShiftY : midShiftY;

        return (
          <g
            key={idx}
            style={{
              transform: `translate3d(${sx}px, ${sy}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            {darkEnv && (
              <ellipse
                cx={cx}
                cy={cy}
                rx={94 * scale}
                ry={74 * scale}
                fill="#FFFFFF"
                fillOpacity="0.11"
              />
            )}
            {/* Soft grounded ambient-occlusion cast shadow */}
            <ellipse
              cx={cx}
              cy={groundY}
              rx={76 * scale}
              ry={14 * scale}
              fill={darkEnv ? '#020617' : '#0F172A'}
              fillOpacity={darkEnv ? 0.45 : 0.13}
            />
            {/* Concrete full-color illustration tagged for Silhouette Recall */}
            <g
              data-scene-object="true"
              data-revealed={isRevealed ? 'true' : 'false'}
              transform={`translate(${artX}, ${artY}) scale(${scale})`}
            >
              <ConcreteObjectIllustration subject={subject} accent={accentColor} />
            </g>
          </g>
        );
      })}

      {/* Layer 3: 4 Bottom Expressive Action Storyboard Vignettes (A–D) */}
      {ACTION_TILE_SLOTS.map((slot, idx) => {
        const action = actionSubjects[idx] ?? 'act-check';
        const hotspotId = `t${codeKey}-a${idx + 1}`;
        const isRevealed = revealedIds ? revealedIds.has(hotspotId) : false;
        return (
          <g key={idx}>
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
            <rect
              x={slot.x + 12}
              y={slot.y + 12}
              width={slot.w - 24}
              height={slot.h - 24}
              rx="12"
              fill="#FEF9C3"
              fillOpacity="0.6"
            />
            <g
              data-scene-object="true"
              data-revealed={isRevealed ? 'true' : 'false'}
              transform={`translate(${slot.x + 24}, ${slot.y + 16})`}
            >
              <ActionVignetteIllustration action={action} accent={accentColor} />
            </g>
          </g>
        );
      })}
    </g>
  );
}
