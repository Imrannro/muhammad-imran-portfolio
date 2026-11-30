import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

export const STUDIO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SectionIntroProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export const SectionIntro: React.FC<SectionIntroProps> = ({
  index,
  label,
  title,
  description,
}) => {
  const prefersReduced = useReducedMotion();
  const introRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(introRef, { once: false, amount: 0.2 });

  return (
    <div
      ref={introRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-8 items-end mb-8 sm:mb-12 lg:mb-14"
    >
      <div className="lg:col-span-7 space-y-2 sm:space-y-3">
        <div className="flex items-center gap-2.5 sm:gap-3 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
          <span className="text-[var(--accent-lime)]">{index}</span>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-px w-10 bg-[var(--border-strong)] origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: prefersReduced || isInView ? 'scaleX(1)' : 'scaleX(0.25)',
            }}
          />
        </div>
        <h2 className="font-display text-[1.65rem] sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.06] sm:leading-[1.02] text-[var(--ink-primary)] text-balance">
          {title}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5">
          <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.6] sm:leading-[1.65] max-w-md lg:ml-auto">
            {description}
          </p>
        </div>
      )}
    </div>
  );
};

interface InlineSpecListProps {
  items: string[];
  className?: string;
}

export const InlineSpecList: React.FC<InlineSpecListProps> = ({ items, className = '' }) => (
  <div
    className={`font-mono text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-x-2.5 gap-y-1 ${className}`}
  >
    {items.map((item, idx) => (
      <React.Fragment key={item}>
        <span className="text-[var(--ink-secondary)]">{item}</span>
        {idx < items.length - 1 && (
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            ·
          </span>
        )}
      </React.Fragment>
    ))}
  </div>
);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 8,
}) => {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (prefersReduced || !isDesktop) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.994 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.34, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MaskedLineProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export const MaskedLine: React.FC<MaskedLineProps> = ({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.05 });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (prefersReduced || !isDesktop) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const revealed = immediate || isInView;

  return (
    <span
      ref={wrapperRef}
      className="block overflow-hidden py-[0.07em] -my-[0.07em]"
    >
      <motion.span
        initial={{ y: '100%', opacity: 0 }}
        animate={revealed ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.48, delay, ease: STUDIO_EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface ParallaxNumeralProps {
  numeral: string;
  className?: string;
  range?: [number, number];
}

/**
 * Bidirectional scroll-linked architectural numeral backdrop.
 * Moves smoothly in both scroll directions on desktop while staying completely
 * static under prefers-reduced-motion or on small screens.
 */
export const ParallaxNumeral: React.FC<ParallaxNumeralProps> = ({
  numeral,
  className = '',
  range = [-22, 22],
}) => {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], range);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className={className}
      >
        {numeral}
      </motion.div>
    </div>
  );
};

interface ChapterTransitionProps {
  fromIndex: string;
  toIndex: string;
  leadPhrase: string;
  accentPhrase: string;
  caption?: string;
}

/**
 * Bidirectional editorial chapter bridge between major portfolio sections.
 * Uses reversible viewport presence + scroll-linked horizontal rule & subtle depth
 * so scrolling down and scrolling back up both feel choreographed and immediate.
 */
export const ChapterTransition: React.FC<ChapterTransitionProps> = ({
  fromIndex,
  toIndex,
  leadPhrase,
  accentPhrase,
  caption,
}) => {
  const prefersReduced = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rowRef, { once: false, amount: 0.25 });
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 92%', 'end 15%'],
  });
  const phraseX = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -8]);
  const lineScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.25, 1, 1]);

  return (
    <aside
      aria-hidden="true"
      className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-7 sm:py-11 lg:py-14 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div
        ref={rowRef}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-baseline"
      >
        <div className="lg:col-span-3 flex items-center gap-2.5 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)] tabular-nums">
          <span>{fromIndex}</span>
          <motion.span
            style={prefersReduced ? undefined : { scaleX: lineScale }}
            className="inline-block w-8 h-px bg-[var(--accent-lime)]/70 origin-left"
          />
          <span className="text-[var(--accent-lime)] font-semibold">{toIndex}</span>
          {caption && (
            <>
              <span className="text-[var(--border-strong)]">/</span>
              <span className="truncate">{caption}</span>
            </>
          )}
        </div>

        <motion.div
          style={prefersReduced ? undefined : { x: phraseX }}
          animate={
            prefersReduced
              ? undefined
              : {
                  opacity: isInView ? 1 : 0.68,
                }
          }
          transition={{ duration: 0.28, ease: STUDIO_EASE }}
          className="lg:col-span-9 lg:text-right font-display text-lg sm:text-2xl lg:text-[2rem] leading-[1.15] tracking-[-0.025em]"
        >
          <span className="font-normal text-[var(--ink-muted)]">{leadPhrase} </span>
          <span className="font-bold text-[var(--ink-primary)]">{accentPhrase}</span>
        </motion.div>
      </div>
    </aside>
  );
};
