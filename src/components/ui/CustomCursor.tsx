import React, { useEffect, useRef, useState } from 'react';

type CursorMode =
  | 'default'
  | 'link'
  | 'action'
  | 'preview'
  | 'drag'
  | 'close'
  | 'text'
  | 'hidden';

const INTERACTIVE_SELECTOR =
  'a[href], button, [role="button"], [role="tab"], summary, label[for], [data-cursor]';
const NATIVE_INPUT_SELECTOR =
  'input, textarea, select, option, [contenteditable="true"], [contenteditable=""]';
const TEXT_SELECTOR =
  'p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, pre, code';

function resolveCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'default';

  // Let embedded iframes (e.g. Live preview mode) manage their own pointer natively
  if (target.tagName === 'IFRAME') return 'hidden';

  // Preserve native OS I-beam / form controls cleanly
  if (target.closest(NATIVE_INPUT_SELECTOR)) return 'hidden';

  const interactive = target.closest(INTERACTIVE_SELECTOR);
  if (interactive) {
    const customAttr = interactive.getAttribute('data-cursor');
    if (customAttr === 'preview') return 'preview';
    if (customAttr === 'close') return 'close';
    if (customAttr === 'drag') {
      if (target.closest(TEXT_SELECTOR)) return 'text';
      return 'drag';
    }

    // Modal card boundary ('surface') resets cursor resolution back to normal rules
    if (customAttr !== 'surface') {
      if (interactive.matches('a[href], [role="tab"]')) return 'link';
      return 'action';
    }
  }

  if (target.closest(TEXT_SELECTOR)) return 'text';

  return 'default';
}

export const CustomCursor: React.FC = () => {
  const [isEligible, setIsEligible] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerMq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const viewportMq = window.matchMedia('(min-width: 768px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnvironment = () => {
      setIsEligible(pointerMq.matches && viewportMq.matches);
      setPrefersReduced(motionMq.matches);
    };

    syncEnvironment();
    pointerMq.addEventListener('change', syncEnvironment);
    viewportMq.addEventListener('change', syncEnvironment);
    motionMq.addEventListener('change', syncEnvironment);

    return () => {
      pointerMq.removeEventListener('change', syncEnvironment);
      viewportMq.removeEventListener('change', syncEnvironment);
      motionMq.removeEventListener('change', syncEnvironment);
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (!isEligible) {
      html.classList.remove('custom-cursor-active');
      return;
    }

    const root = rootRef.current;
    const core = coreRef.current;
    const follower = followerRef.current;
    if (!root || !core || !follower) return;

    let rafId = 0;
    let hasMoved = false;
    let isVisible = false;
    let lastTarget: EventTarget | null = null;
    let currentMode: CursorMode = 'default';
    let lastFrameTime = performance.now();

    let targetX = -100;
    let targetY = -100;
    let followerX = -100;
    let followerY = -100;

    const setCursorVisible = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      root.dataset.visible = visible ? 'true' : 'false';
      if (visible) {
        html.classList.add('custom-cursor-active');
      } else {
        html.classList.remove('custom-cursor-active');
      }
    };

    const setMode = (nextMode: CursorMode) => {
      if (currentMode === nextMode) return;
      currentMode = nextMode;
      root.dataset.mode = nextMode;
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const applyTransforms = (cx: number, cy: number, fx: number, fy: number) => {
      core.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      follower.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;
    };

    const tick = (now: number) => {
      if (prefersReduced || !isVisible) {
        rafId = 0;
        return;
      }

      const dtFrames = Math.min((now - lastFrameTime) / 16.6667, 2.5);
      lastFrameTime = now;

      const ease = 1 - Math.pow(1 - 0.19, dtFrames);
      followerX += (targetX - followerX) * ease;
      followerY += (targetY - followerY) * ease;

      const settled =
        Math.abs(targetX - followerX) < 0.08 && Math.abs(targetY - followerY) < 0.08;

      if (settled) {
        followerX = targetX;
        followerY = targetY;
        follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
        rafId = 0;
        return;
      }

      follower.style.transform = `translate3d(${followerX.toFixed(2)}px, ${followerY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        stopLoop();
        setCursorVisible(false);
        hasMoved = false;
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved || prefersReduced) {
        hasMoved = true;
        followerX = targetX;
        followerY = targetY;
        applyTransforms(targetX, targetY, followerX, followerY);
      } else {
        core.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        setMode(resolveCursorMode(e.target));
      }

      setCursorVisible(true);

      if (!prefersReduced && !rafId) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        stopLoop();
        setCursorVisible(false);
        return;
      }
      if (e.button === 0) {
        root.dataset.pressed = 'true';
      }
    };

    const onPointerUp = () => {
      root.dataset.pressed = 'false';
    };

    const onMouseLeave = () => {
      stopLoop();
      hasMoved = false;
      lastTarget = null;
      root.dataset.pressed = 'false';
      setCursorVisible(false);
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (e.target instanceof Element && e.target.tagName === 'IFRAME') {
        lastTarget = e.target;
        setMode('hidden');
      }
    };

    const onWindowBlur = () => {
      onMouseLeave();
    };

    root.dataset.mode = 'default';
    root.dataset.pressed = 'false';
    root.dataset.visible = 'false';
    root.dataset.reduced = prefersReduced ? 'true' : 'false';

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onWindowBlur);

    return () => {
      stopLoop();
      html.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointerover', onPointerOver);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [isEligible, prefersReduced]);

  if (!isEligible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-mode="default"
      data-pressed="false"
      data-visible="false"
      data-reduced={prefersReduced ? 'true' : 'false'}
      className="studio-cursor-root fixed top-0 left-0 z-[100] pointer-events-none select-none"
    >
      {/* Subtle Secondary Follower */}
      <div ref={followerRef} className="studio-cursor-follower">
        <div className="studio-cursor-follower-inner">
          <span className="studio-cursor-label-inspect font-mono text-[10px] tracking-[0.04em] leading-none">
            <span>Inspect</span>
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3.5 8.5L8.5 3.5M4.5 3.5H8.5V7.5" />
            </svg>
          </span>

          <span className="studio-cursor-label-drag" aria-hidden="true">
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7.5 2.5L4 6L7.5 9.5" />
            </svg>
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.5 2.5L8 6L4.5 9.5" />
            </svg>
          </span>

          <span className="studio-cursor-label-close" aria-hidden="true">
            <svg
              width="10"
              height="10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" />
            </svg>
          </span>
        </div>
      </div>

      {/* Zero-Lag Primary Precision Pointer */}
      <div ref={coreRef} className="studio-cursor-core">
        <div className="studio-cursor-core-inner" />
      </div>
    </div>
  );
};
