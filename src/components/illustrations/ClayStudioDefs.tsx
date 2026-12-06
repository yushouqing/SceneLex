import type { ReactNode } from 'react';

export interface ClayDioramaStageProps {
  /** Deterministic unique ID prefix (e.g. sceneId or topic code) to prevent SVG defs collisions */
  uid: string;
  accentColor: string;
  darkEnv?: boolean;
  /** Optional subtle 3D clay sculpt filter applied to full-scene children */
  sculptWholeScene?: boolean;
  children: ReactNode;
}

/**
 * Shared 3D Polymer Clay Studio Shader & Isometric Diorama Stage Engine.
 *
 * Wraps any SVG scene or miniature object set in the exact same warm archival ivory
 * tabletop studio (`#FAF8F4`), extruded 3D clay diorama plinth, overhead softbox lighting,
 * and specular polymer clay sculpt filter as our Pixar-grade 3D Clay WebP dioramas —
 * unifying all 168 scenes into one cohesive tactile miniature world.
 */
export function ClayDioramaStage({
  uid,
  accentColor,
  darkEnv = false,
  sculptWholeScene = false,
  children,
}: ClayDioramaStageProps) {
  const safeId = uid.replace(/[^a-zA-Z0-9_-]/g, '-');
  const clipId = `clay-clip-${safeId}`;
  const studioBgId = `clay-studio-bg-${safeId}`;
  const keyLightId = `clay-keylight-${safeId}`;
  const objFilterId = `clay-obj-${safeId}`;
  const sceneFilterId = `clay-scene-${safeId}`;
  const stageShadowId = `clay-stage-shadow-${safeId}`;

  return (
    <g aria-hidden="true" className="clay-diorama-art">
      <defs>
        {/* Warm Archival Ivory Studio Backdrop Gradient */}
        <linearGradient id={studioBgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDFBF7" />
          <stop offset="55%" stopColor="#FAF8F4" />
          <stop offset="100%" stopColor="#F0E9DC" />
        </linearGradient>

        {/* Overhead Pixar Softbox Key Light + Warm Vignette */}
        <radialGradient id={keyLightId} cx="34%" cy="14%" r="76%">
          <stop offset="0%" stopColor="#FFFDF8" stopOpacity={darkEnv ? 0.1 : 0.34} />
          <stop offset="55%" stopColor="#FFF8EB" stopOpacity={darkEnv ? 0.03 : 0.07} />
          <stop offset="100%" stopColor="#261A10" stopOpacity={darkEnv ? 0.28 : 0.11} />
        </radialGradient>

        {/* Soft Tabletop Shadow under the 3D Clay Diorama Slab */}
        <filter id={stageShadowId} x="-4%" y="-4%" width="108%" height="112%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#2B1F16" floodOpacity="0.16" />
        </filter>

        {/* 3D Sculpted Polymer Clay Lighting Filter for Miniature Objects & Action Vignettes */}
        <filter id={objFilterId} x="-14%" y="-14%" width="128%" height="134%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="alphaBlur" />
          <feSpecularLighting
            in="alphaBlur"
            surfaceScale="3.2"
            specularConstant="0.42"
            specularExponent="18"
            lightingColor="#FFF7E8"
            result="specRaw"
          >
            <fePointLight x="-180" y="-260" z="220" />
          </feSpecularLighting>
          <feComposite in="specRaw" in2="SourceAlpha" operator="in" result="specClipped" />
          <feBlend in="SourceGraphic" in2="specClipped" mode="screen" result="clayLit" />
          <feDropShadow
            in="clayLit"
            dx="0"
            dy="5"
            stdDeviation="3.8"
            floodColor="#2B1F16"
            floodOpacity="0.22"
          />
        </filter>

        {/* Gentle Studio Matte Clay Relief Filter for Full-Room Flagship Scenes */}
        <filter id={sceneFilterId} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1.02 0.01 0    0 0.008
                    0.01 1.01 0    0 0.005
                    0    0    0.97 0 0
                    0    0    0    1 0"
          />
        </filter>

        {/* Rounded Diorama Stage Clip */}
        <clipPath id={clipId}>
          <rect x="14" y="10" width="1172" height="726" rx="28" />
        </clipPath>
      </defs>

      {/* Studio Tabletop Background */}
      <rect x="0" y="0" width="1200" height="760" fill={`url(#${studioBgId})`} />

      {/* Extruded 3D Clay Diorama Base Plinth (thick physical bottom lip + tabletop cast shadow) */}
      <g filter={`url(#${stageShadowId})`}>
        <rect
          x="14"
          y="22"
          width="1172"
          height="724"
          rx="30"
          fill={darkEnv ? '#1E293B' : '#DDD2C0'}
        />
        {/* Accent-tinted polymer clay bevel strip along lower rim */}
        <rect
          x="14"
          y="18"
          width="1172"
          height="722"
          rx="29"
          fill={accentColor}
          fillOpacity={darkEnv ? 0.42 : 0.24}
        />
        {/* Clean warm clay inner shell */}
        <rect
          x="14"
          y="10"
          width="1172"
          height="726"
          rx="28"
          fill={darkEnv ? '#0F172A' : '#FAF6EE'}
        />
      </g>

      {/* Clipped 3D Diorama Scene Content */}
      <g
        clipPath={`url(#${clipId})`}
        filter={sculptWholeScene ? `url(#${sceneFilterId})` : undefined}
      >
        {children}

        {/* Unified Overhead Studio Key Light + Warm Depth Wash */}
        <rect
          x="14"
          y="10"
          width="1172"
          height="726"
          fill={`url(#${keyLightId})`}
          className="pointer-events-none"
        />
      </g>

      {/* Subtle Glossy Top Rim Highlight + Soft Museum Frame Edge */}
      <rect
        x="15"
        y="11"
        width="1170"
        height="724"
        rx="27"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={darkEnv ? 0.22 : 0.72}
        strokeWidth="2.5"
        className="pointer-events-none"
      />
      <rect
        x="14"
        y="10"
        width="1172"
        height="726"
        rx="28"
        fill="none"
        stroke="#C9BFA9"
        strokeOpacity={darkEnv ? 0.35 : 0.65}
        strokeWidth="1.5"
        className="pointer-events-none"
      />
    </g>
  );
}

export function getClayObjectFilterUrl(uid: string): string {
  const safeId = uid.replace(/[^a-zA-Z0-9_-]/g, '-');
  return `url(#clay-obj-${safeId})`;
}
