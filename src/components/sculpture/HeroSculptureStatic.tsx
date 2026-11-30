import React from 'react';

interface HeroSculptureStaticProps {
  className?: string;
  compact?: boolean;
}

/**
 * Lightweight, bespoke architectural SVG rendering of the signature Obsidian
 * twisted ribbon monolith. Serves as:
 * 1. The dedicated zero-WebGL mobile/tablet visual identity (zero Three.js bundle cost).
 * 2. The instant zero-CLS frame while desktop WebGL initializes.
 * 3. The graceful fallback if WebGL is unavailable or context is lost.
 */
export const HeroSculptureStatic: React.FC<HeroSculptureStaticProps> = ({
  className = '',
  compact = false,
}) => {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full max-w-full max-h-full overflow-visible ${
          compact ? '' : 'sculpture-float'
        }`}
        role="presentation"
      >
        <defs>
          {/* Grounding Studio Contact Shadow */}
          <radialGradient id="sculptureContactShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.82" />
            <stop offset="48%" stopColor="#000000" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Subtle Studio Ambient Rim Behind Sculpture */}
          <radialGradient id="sculptureStudioHalo" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#1B211E" stopOpacity="0.52" />
            <stop offset="65%" stopColor="#0C0F0E" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070808" stopOpacity="0" />
          </radialGradient>

          {/* Anisotropic Brushed Obsidian Titanium Gradients */}
          <linearGradient id="obsidianOuterA" x1="65" y1="62" x2="352" y2="336" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#85928B" />
            <stop offset="20%" stopColor="#353E3A" />
            <stop offset="46%" stopColor="#121614" />
            <stop offset="72%" stopColor="#46504B" />
            <stop offset="92%" stopColor="#171C1A" />
            <stop offset="100%" stopColor="#65706A" />
          </linearGradient>

          <linearGradient id="obsidianOuterB" x1="340" y1="90" x2="88" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B211E" />
            <stop offset="28%" stopColor="#58635E" />
            <stop offset="56%" stopColor="#161B19" />
            <stop offset="84%" stopColor="#3A433F" />
            <stop offset="100%" stopColor="#111513" />
          </linearGradient>

          {/* Satin Bead-Blasted Graphite Gimbal */}
          <linearGradient id="graphiteGimbalGrad" x1="120" y1="110" x2="305" y2="305" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6A7570" />
            <stop offset="42%" stopColor="#2F3633" />
            <stop offset="78%" stopColor="#1A201D" />
            <stop offset="100%" stopColor="#4F5954" />
          </linearGradient>

          {/* Faceted Smoked Obsidian Core Prism */}
          <linearGradient id="coreFacetLight" x1="185" y1="126" x2="215" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7A8780" />
            <stop offset="35%" stopColor="#2B322F" />
            <stop offset="100%" stopColor="#0C100E" />
          </linearGradient>
          <linearGradient id="coreFacetMid" x1="210" y1="130" x2="255" y2="265" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3D4641" />
            <stop offset="55%" stopColor="#161B19" />
            <stop offset="100%" stopColor="#090C0B" />
          </linearGradient>
          <linearGradient id="coreFacetDark" x1="170" y1="160" x2="215" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#222825" />
            <stop offset="100%" stopColor="#070908" />
          </linearGradient>

          {/* Precision Electric-Lime Inlay Accent */}
          <linearGradient id="limeInlayGrad" x1="82" y1="110" x2="338" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B9F928" stopOpacity="0.28" />
            <stop offset="28%" stopColor="#B9F928" stopOpacity="1" />
            <stop offset="68%" stopColor="#D7FF6E" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#B9F928" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Subtle Studio Backdrop Depth */}
        <circle cx="210" cy="196" r="176" fill="url(#sculptureStudioHalo)" />

        {/* Grounding Studio Contact Shadow */}
        <ellipse cx="210" cy="368" rx="116" ry="18" fill="url(#sculptureContactShadow)" />

        {/* Outer Calibrated Hairline Meridian Ring */}
        <ellipse
          cx="210"
          cy="202"
          rx="168"
          ry="82"
          transform="rotate(-24 210 202)"
          stroke="#68736D"
          strokeWidth="1.2"
          strokeOpacity="0.62"
        />

        {/* Back Sweep of Twisted Obsidian Ribbon */}
        <path
          d="M 88 226 C 68 156, 128 84, 212 80 C 296 76, 356 142, 336 212 C 324 252, 286 286, 236 298"
          stroke="url(#obsidianOuterB)"
          strokeWidth="30"
          strokeLinecap="round"
        />
        <path
          d="M 88 226 C 68 156, 128 84, 212 80 C 296 76, 356 142, 336 212"
          stroke="#96A39C"
          strokeOpacity="0.48"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Inner Machined Graphite Gimbal Ring (Back Half) */}
        <path
          d="M 132 184 A 84 84 0 0 1 288 184"
          stroke="url(#graphiteGimbalGrad)"
          strokeWidth="11"
          strokeLinecap="round"
          transform="rotate(28 210 202)"
        />

        {/* Structural Brushed-Titanium Caliper Arcs */}
        <path
          d="M 164 148 C 142 178, 142 226, 164 256"
          stroke="#7A8680"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 256 148 C 278 178, 278 226, 256 256"
          stroke="#5D6762"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Central Faceted Smoked Obsidian Monolith Prism */}
        <g>
          {/* Left Upper Facet */}
          <polygon points="210,126 168,194 202,204" fill="url(#coreFacetLight)" />
          {/* Right Upper Facet */}
          <polygon points="210,126 202,204 252,194" fill="url(#coreFacetMid)" />
          {/* Left Lower Facet */}
          <polygon points="168,194 210,278 202,204" fill="url(#coreFacetDark)" />
          {/* Right Lower Facet */}
          <polygon points="252,194 202,204 210,278" fill="url(#coreFacetMid)" />
          {/* Crisp Architectural Ridge Speculars */}
          <polyline
            points="210,126 202,204 210,278"
            stroke="#AAB6AF"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
          <polyline
            points="168,194 202,204 252,194"
            stroke="#8B9891"
            strokeOpacity="0.52"
            strokeWidth="1.4"
          />
          <polygon
            points="210,126 252,194 210,278 168,194"
            stroke="#59645F"
            strokeOpacity="0.78"
            strokeWidth="1.2"
          />
        </g>

        {/* Inner Machined Graphite Gimbal Ring (Front Half) */}
        <path
          d="M 288 184 A 84 84 0 0 1 132 184"
          stroke="url(#graphiteGimbalGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          transform="rotate(28 210 202)"
        />
        <path
          d="M 288 184 A 84 84 0 0 1 132 184"
          stroke="#9BA8A1"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          transform="rotate(28 210 202)"
        />

        {/* Front Sculptural Sweep of Twisted Chamfered Obsidian Ribbon */}
        <path
          d="M 336 212 C 314 294, 224 334, 146 296 C 98 272, 76 232, 92 184 C 106 142, 152 108, 210 104 C 266 100, 316 128, 336 176"
          stroke="url(#obsidianOuterA)"
          strokeWidth="32"
          strokeLinecap="round"
        />
        {/* Chamfered Edge Highlight */}
        <path
          d="M 330 220 C 304 292, 220 324, 150 288 C 106 266, 86 228, 100 186"
          stroke="#A5B2AB"
          strokeOpacity="0.62"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Restrained Precision Electric-Lime Anodized Inlay Filament */}
        <path
          d="M 343 206 C 322 296, 226 341, 142 301 C 94 277, 72 234, 86 184"
          stroke="url(#limeInlayGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Three Calibrated Datum Index Pins */}
        <circle cx="288" cy="144" r="3.4" fill="#B9F928" />
        <circle cx="136" cy="260" r="3" fill="#B9F928" fillOpacity="0.9" />
        <circle cx="242" cy="276" r="2.6" fill="#A2AFA8" />
      </svg>
    </div>
  );
};
