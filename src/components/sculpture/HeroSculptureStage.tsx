import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { HeroSculptureStatic } from './HeroSculptureStatic';

const HeroSculpture3D = lazy(() => import('./HeroSculpture3D'));

interface HeroSculptureStageProps {
  compact?: boolean;
}

/**
 * Adaptive stage for the Hero signature sculptural visual:
 * - Mobile / Tablet (< 1024px): Renders the bespoke architectural SVG sculpture
 *   directly without downloading the Three.js bundle, keeping Slow 4G LCP fast.
 * - Desktop (>= 1024px): Renders the instant zero-CLS SVG frame first, then lazily
 *   mounts the real-time Three.js PBR studio sculpture and cross-fades smoothly.
 * - Reduced motion: Desktop renders a single pristine static 3D studio frame;
 *   mobile renders the static SVG with zero float animation.
 */
export const HeroSculptureStage: React.FC<HeroSculptureStageProps> = ({ compact = false }) => {
  const prefersReduced = useReducedMotion() ?? false;
  const [enable3D, setEnable3D] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    if (compact || typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setEnable3D(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [compact]);

  const show3D = !compact && enable3D && !webglFallback;

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-visible"
      aria-label="Abstract sculpted obsidian ribbon geometry"
      role="img"
    >
      {/* Subtle architectural coordinate crosshairs on desktop stage */}
      {!compact && (
        <div className="hidden lg:block absolute inset-0 pointer-events-none" aria-hidden="true">
          <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[var(--border-strong)]" />
          <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[var(--border-strong)]" />
          <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[var(--border-strong)]" />
          <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[var(--border-strong)]" />
        </div>
      )}

      {/* Bespoke Static Architectural Sculpture (Mobile/Tablet primary + Desktop instant base) */}
      <div
        className={`w-full h-full transition-opacity duration-500 ${
          show3D && webglReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <HeroSculptureStatic compact={compact} />
      </div>

      {/* Desktop Real-Time Three.js PBR Sculpture */}
      {show3D && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Suspense fallback={null}>
            <HeroSculpture3D
              reducedMotion={prefersReduced}
              onReady={() => setWebglReady(true)}
              onFallback={() => setWebglFallback(true)}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
};
