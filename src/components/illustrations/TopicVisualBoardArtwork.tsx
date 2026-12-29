import { ACTION_TILE_SLOTS, type TopicVisualMetadata } from '@/data/topics/builder';
import { isDarkEnvironment, SceneEnvironmentBackdrop, type SceneEnvironmentId } from './SceneEnvironments';
import { ClayDioramaStage, getClayObjectFilterUrl } from './ClayStudioDefs';
import { getClayEnvBackdropUrl } from './ClayArtworkMap';
import { withBasePath } from '@/lib/base-path';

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
 * Unified SceneLex 3.0 — 3D Polymer Clay Miniature Diorama rendered for ALL 156 unit-level topics
 * (`viewBox="0 0 1200 760"`).
 *
 * Features:
 * 1. Shared warm archival `#FAF8F4` studio stage & extruded 3D clay diorama plinth (`ClayDioramaStage`).
 * 2. 34 domain environments with subtle ambient motion & 2.5D multi-layer parallax.
 * 3. 8 vivid concrete objects sculpted with the SVG 3D Polymer Clay specular + contact-shadow shader
 *    and full Silhouette Recall support (`data-scene-object`).
 * 4. 4 tactile extruded 3D polymer clay Action Tiles (A–D) with zero text spoilers.
 */
export function TopicVisualBoardArtwork({
  visual,
  parallax = { x: 0, y: 0 },
  revealedIds,
}: TopicArtworkProps) {
  const { accentColor, code, environment, slots } = visual;
  const darkEnv = isDarkEnvironment(environment);
  const codeKey = code.replace(/\./g, '-');
  const stageUid = `topic-${codeKey}`;
  const clayObjFilter = getClayObjectFilterUrl(stageUid);
  const clayEnvUrl = getClayEnvBackdropUrl(environment);
  const aoShadowId = `clay-ao-${stageUid}`;

  const bgShiftX = Number((parallax.x * -5).toFixed(2));
  const bgShiftY = Number((parallax.y * -3).toFixed(2));
  const midShiftX = Number((parallax.x * 4).toFixed(2));
  const midShiftY = Number((parallax.y * 2.5).toFixed(2));
  const frontShiftX = Number((parallax.x * 9).toFixed(2));
  const frontShiftY = Number((parallax.y * 5).toFixed(2));

  return (
    <ClayDioramaStage uid={stageUid} accentColor={accentColor} darkEnv={darkEnv}>
      <defs>
        <radialGradient id={aoShadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={darkEnv ? '#020617' : '#2B1F16'} stopOpacity={darkEnv ? 0.56 : 0.28} />
          <stop offset="58%" stopColor={darkEnv ? '#020617' : '#3B281B'} stopOpacity={darkEnv ? 0.24 : 0.12} />
          <stop offset="100%" stopColor={darkEnv ? '#020617' : '#3B281B'} stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Layer 0: Pixar 3D Clay photographic environment backdrop (or vector fallback) */}
      <g
        style={{
          transform: `translate3d(${bgShiftX}px, ${bgShiftY}px, 0)`,
          transition: 'transform 160ms ease-out',
        }}
      >
        {clayEnvUrl ? (
          <>
            <image
              href={clayEnvUrl}
              x="14"
              y="10"
              width="1172"
              height="726"
              preserveAspectRatio="xMidYMid slice"
            />
            {/* Gentle readability veil preserving crisp 3D clay backdrop richness */}
            <rect
              x="14"
              y="10"
              width="1172"
              height="568"
              fill={darkEnv ? '#0B1120' : '#FAF8F4'}
              fillOpacity={darkEnv ? 0.1 : 0.09}
            />
          </>
        ) : (
          <>
            <SceneEnvironmentBackdrop env={environment} accent={accentColor} />
            <AmbientLivingDetails env={environment} />
          </>
        )}
      </g>

      {/* Soft recessed warm clay shelf strip separating scene from bottom Action Tiles */}
      <rect
        x="14"
        y="578"
        width="1172"
        height="160"
        fill={darkEnv ? '#0F172A' : '#F3ECE0'}
        fillOpacity={darkEnv ? 0.55 : 0.72}
      />
      <line
        x1="28"
        y1="578"
        x2="1172"
        y2="578"
        stroke={darkEnv ? '#FFFFFF' : '#D6CBB8'}
        strokeOpacity={darkEnv ? 0.14 : 0.75}
        strokeWidth="2"
      />

      {/* Layers 1 & 2: 8 Bespoke 1-to-1 Sculpted Concrete Objects with grounded ambient occlusion */}
      {slots.map((slot, idx) => {
        const hotspotId = `t${codeKey}-o${idx + 1}`;
        const isRevealed = revealedIds ? revealedIds.has(hotspotId) : false;
        const cx = Number((slot.x + slot.w / 2).toFixed(2));
        const cy = Number((slot.y + slot.h / 2).toFixed(2));
        const groundY = Number((slot.y + slot.h - 20).toFixed(2));
        const scale = slot.depthScale;
        const drawW = Number((216 * scale).toFixed(2));
        const drawH = Number((172 * scale).toFixed(2));
        const artX = Number((cx - drawW / 2).toFixed(2));
        const artY = Number((cy - drawH / 2 - 2).toFixed(2));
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
            {/* Subtle luminous clay halo on dark cosmic/night environments */}
            {darkEnv && (
              <ellipse
                cx={cx}
                cy={cy}
                rx={Number((92 * scale).toFixed(2))}
                ry={Number((72 * scale).toFixed(2))}
                fill="#FFF8EB"
                fillOpacity="0.13"
              />
            )}

            {/* Soft radial ambient occlusion contact shadow grounding object onto 3D backdrop */}
            <ellipse
              cx={cx}
              cy={Number((groundY + 4).toFixed(2))}
              rx={Number((86 * scale).toFixed(2))}
              ry={Number((17 * scale).toFixed(2))}
              fill={`url(#${aoShadowId})`}
            />

            {/* Bespoke 1-to-1 literal full-color illustration matching the exact vocabulary word */}
            <g
              data-scene-object="true"
              data-revealed={isRevealed ? 'true' : 'false'}
              filter={clayObjFilter}
            >
              <image
                href={withBasePath(`/vocab-art/${hotspotId}.svg`)}
                x={artX}
                y={artY}
                width={drawW}
                height={drawH}
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
          </g>
        );
      })}

      {/* Layer 3: 4 Tactile 3D Extruded Polymer Clay Action Tiles (A–D) */}
      {ACTION_TILE_SLOTS.map((slot, idx) => {
        const hotspotId = `t${codeKey}-a${idx + 1}`;
        const isRevealed = revealedIds ? revealedIds.has(hotspotId) : false;
        return (
          <g key={idx}>
            {/* Soft warm drop shadow on diorama stage */}
            <rect
              x={slot.x + 2}
              y={slot.y + 9}
              width={slot.w}
              height={slot.h - 2}
              rx="22"
              fill="#2B1F16"
              fillOpacity={darkEnv ? 0.42 : 0.13}
            />
            {/* Thick extruded 3D clay tile bottom lip */}
            <rect
              x={slot.x}
              y={slot.y + 5}
              width={slot.w}
              height={slot.h - 2}
              rx="22"
              fill={accentColor}
              fillOpacity={darkEnv ? 0.65 : 0.34}
            />
            {/* Matte warm ivory polymer clay tile surface */}
            <rect
              x={slot.x}
              y={slot.y}
              width={slot.w}
              height={slot.h - 4}
              rx="22"
              fill={darkEnv ? '#F8FAFC' : '#FFFDF9'}
              stroke={darkEnv ? '#E2E8F0' : '#E5DCCB'}
              strokeWidth="2"
            />
            {/* Recessed inner pastel clay medallion */}
            <rect
              x={slot.x + 10}
              y={slot.y + 9}
              width={slot.w - 20}
              height={slot.h - 22}
              rx="15"
              fill={accentColor}
              fillOpacity="0.09"
            />
            {/* Top specular rim bevel */}
            <path
              d={`M ${slot.x + 22} ${slot.y + 3} H ${slot.x + slot.w - 22}`}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <g
              data-scene-object="true"
              data-revealed={isRevealed ? 'true' : 'false'}
              filter={clayObjFilter}
            >
              <image
                href={withBasePath(`/vocab-art/${hotspotId}.svg`)}
                x={slot.x + 15}
                y={slot.y + 10}
                width="236"
                height="110"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
          </g>
        );
      })}
    </ClayDioramaStage>
  );
}
