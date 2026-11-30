import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Lock,
  Github,
} from 'lucide-react';
import { caseStudiesData } from '../data/portfolioData';
import { CaseStudy, ProjectDomain } from '../types';
import {
  InlineSpecList,
  MaskedLine,
  ParallaxNumeral,
  STUDIO_EASE,
} from './ui/DesignPrimitives';
import { ProjectPreview } from './ProjectPreview';

interface SelectedWorkProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

type FilterOption = 'All' | ProjectDomain;
type ViewMode = 'spreads' | 'horizontal';

const FILTER_ORDER: Record<FilterOption, number> = {
  All: 0,
  'Business & Enterprise': 1,
  'Editorial & Interactive': 2,
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectCaseStudy }) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [filterDirection, setFilterDirection] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('spreads');
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerDragRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const filterOptions: FilterOption[] = [
    'All',
    'Business & Enterprise',
    'Editorial & Interactive',
  ];

  const visibleStudies =
    filter === 'All'
      ? caseStudiesData
      : caseStudiesData.filter((item) => item.domain === filter);

  const safeSlideIdx = Math.min(activeSlideIdx, Math.max(0, visibleStudies.length - 1));
  const currentSlide = visibleStudies[safeSlideIdx];

  const handleFilterChange = (option: FilterOption) => {
    if (option === filter) return;
    setFilterDirection(FILTER_ORDER[option] >= FILTER_ORDER[filter] ? 1 : -1);
    setFilter(option);
    setActiveSlideIdx(0);
    setSlideDirection(1);
  };

  const goToSlide = (nextIdx: number) => {
    if (visibleStudies.length <= 1) return;
    const wrapped = (nextIdx + visibleStudies.length) % visibleStudies.length;
    setSlideDirection(nextIdx >= safeSlideIdx ? 1 : -1);
    setActiveSlideIdx(wrapped);
  };

  const handleHorizontalKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'horizontal') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(safeSlideIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(safeSlideIdx - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || viewMode !== 'horizontal') return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToSlide(safeSlideIdx + 1);
      else goToSlide(safeSlideIdx - 1);
    }
  };

  const handleGalleryPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'horizontal' || e.pointerType !== 'mouse' || e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, input, textarea, iframe, [role="tab"]')) return;
    pointerDragRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleGalleryPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerDragRef.current;
    pointerDragRef.current = null;
    if (!start || viewMode !== 'horizontal' || e.pointerType !== 'mouse') return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      window.getSelection()?.removeAllRanges();
      if (dx < 0) goToSlide(safeSlideIdx + 1);
      else goToSlide(safeSlideIdx - 1);
    }
  };

  const enableDesktopMotion = isDesktop && !prefersReduced;

  return (
    <section
      id="work"
      className="relative py-14 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--border-hairline)]"
    >
      {/* Clipped Architectural Numeral Backdrop */}
      <ParallaxNumeral
        numeral="01"
        range={[-22, 22]}
        className="hidden lg:block absolute right-4 xl:right-8 top-10 font-display text-[13rem] xl:text-[17rem] font-extrabold leading-none tracking-[-0.06em] editorial-stroke-numeral"
      />

      {/* Asymmetrical Editorial Chapter Opener */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-end mb-9 sm:mb-14">
        <div className="lg:col-span-8 space-y-2.5 sm:space-y-4">
          <div className="flex items-center gap-2.5 sm:gap-3 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            <span className="text-[var(--accent-lime)]">01</span>
            <span aria-hidden="true">/</span>
            <span>Selected Work</span>
          </div>

          <h2 className="font-display text-[1.85rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.5rem] tracking-[-0.035em] leading-[0.96] text-[var(--ink-primary)] text-balance">
            <MaskedLine className="font-medium text-[var(--ink-secondary)]">
              Production software
            </MaskedLine>
            <MaskedLine
              delay={0.06}
              className="font-extrabold text-[var(--ink-primary)] lg:pl-10"
            >
              and web applications<span className="text-[var(--accent-lime)]">.</span>
            </MaskedLine>
          </h2>
        </div>

        <div className="lg:col-span-4 lg:pb-1 space-y-2">
          <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65] max-w-md lg:ml-auto">
            Five live web applications built across business operations, investor reporting, and editorial storefronts.
          </p>
          <div className="hidden lg:block font-mono text-[11px] text-[var(--ink-muted)] lg:text-right tabular-nums">
            Index 01—05 · Live Deployments
          </div>
        </div>
      </div>

      {/* Filter, View Mode Switcher & Quick Index Strip */}
      <div className="mb-10 sm:mb-14 space-y-4 pb-5 border-b border-[var(--border-hairline)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Filter featured projects"
            className="flex items-center overflow-x-auto no-scrollbar max-w-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 rounded-sm self-start"
          >
            {filterOptions.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(option)}
                  className={`px-3 sm:px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Exhibition View Switcher */}
          <div
            role="tablist"
            aria-label="Project exhibition layout"
            className="grid grid-cols-2 sm:inline-flex items-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 rounded-sm w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'spreads'}
              onClick={() => setViewMode('spreads')}
              className={`px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'spreads'
                  ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)] border border-[var(--border-strong)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-transparent'
              }`}
            >
              Scroll Spreads
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'horizontal'}
              onClick={() => setViewMode('horizontal')}
              className={`px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'horizontal'
                  ? 'bg-[var(--bg-elevated)] text-[var(--accent-lime)] border border-[var(--border-strong)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-transparent'
              }`}
            >
              Horizontal Gallery
            </button>
          </div>
        </div>

        {/* Project Index Strip (Single-row scrollable on mobile) */}
        <div className="flex items-center overflow-x-auto no-scrollbar gap-4 sm:flex-wrap font-mono text-xs text-[var(--ink-muted)]">
          {visibleStudies.map((study, idx) =>
            viewMode === 'horizontal' ? (
              <button
                key={study.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`inline-flex items-center min-h-[40px] py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === safeSlideIdx
                    ? 'text-[var(--accent-lime)] font-semibold'
                    : 'hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="text-[var(--accent-lime)] tabular-nums mr-1.5">
                  {study.index}
                </span>
                <span>{study.title}</span>
              </button>
            ) : (
              <a
                key={study.id}
                href={`#project-${study.id}`}
                className="inline-flex items-center min-h-[40px] py-1 hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-[var(--accent-lime)] tabular-nums mr-1.5">
                  {study.index}
                </span>
                <span>{study.title}</span>
              </a>
            )
          )}
        </div>
      </div>

      {viewMode === 'spreads' ? (
        /* Mode A: Preview-First on Mobile, Asymmetrical Editorial Spreads on Desktop */
        <motion.div
          key={filter}
          initial={
            prefersReduced
              ? false
              : { opacity: 0, x: filterDirection * 14, y: 6 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.24, ease: STUDIO_EASE }}
          className="space-y-14 sm:space-y-20 lg:space-y-28"
        >
          {visibleStudies.map((study, idx) => {
            const mediaOnRight = idx % 2 === 0;

            return (
              <motion.article
                key={study.id}
                id={`project-${study.id}`}
                initial={enableDesktopMotion ? { opacity: 0, y: 12, scale: 0.994 } : false}
                animate={!enableDesktopMotion ? { opacity: 1, y: 0, scale: 1 } : undefined}
                whileInView={enableDesktopMotion ? { opacity: 1, y: 0, scale: 1 } : undefined}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.34, ease: STUDIO_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center pb-10 sm:pb-0 border-b border-[var(--border-hairline)] sm:border-b-0 last:pb-0 last:border-b-0"
              >
                {/* Visual Showcase Composition (First on mobile, alternating on desktop) */}
                <div
                  className={`order-1 lg:col-span-7 ${
                    mediaOnRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectPreview
                    title={study.title}
                    subtitle={study.subtitle}
                    index={study.index}
                    liveUrl={study.liveUrl}
                    preview={study.preview}
                    onInspect={() => onSelectCaseStudy(study)}
                  />
                </div>

                {/* Narrative Column (Second on mobile, alternating on desktop) */}
                <div
                  className={`order-2 lg:col-span-5 space-y-4 sm:space-y-5 ${
                    mediaOnRight ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-lime)] text-xs sm:text-sm font-semibold tabular-nums">
                      {study.index}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="text-[var(--ink-primary)]">{study.domain}</span>
                    <span className="hidden sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="hidden sm:inline">{study.scope}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)] text-balance">
                      {study.title}
                    </h3>
                    <p className="text-xs sm:text-base font-medium text-[var(--ink-muted)]">
                      {study.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65]">
                    {study.summary}
                  </p>

                  <div className="pt-3.5 border-t border-[var(--border-hairline)] space-y-1">
                    <div className="font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]">
                      Role &amp; Contribution
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {study.roleSummary}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-2 pt-1">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Key Features
                    </div>
                    <ul className="space-y-1.5">
                      {study.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InlineSpecList items={study.stack} />

                  <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(study)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-sm text-sm font-semibold bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] hover:bg-[var(--accent-lime-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-sm text-sm font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {study.visibility === 'public' && study.repoUrl ? (
                      <a
                        href={study.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="col-span-2 sm:col-span-1 inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>Repository</span>
                      </a>
                    ) : (
                      <span className="col-span-2 sm:col-span-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)] pt-1 sm:pt-0">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        <span>Private Source</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      ) : (
        /* Mode B: Horizontal Project Gallery with Swipe & Keyboard Controls */
        currentSlide && (
          <div
            data-cursor="drag"
            onKeyDown={handleHorizontalKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onPointerDown={handleGalleryPointerDown}
            onPointerUp={handleGalleryPointerUp}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Featured projects horizontal gallery"
            className="focus:outline-none space-y-5 sm:space-y-6"
          >
            <div className="overflow-hidden">
              <motion.article
                key={currentSlide.id}
                initial={
                  prefersReduced
                    ? false
                    : {
                        x: slideDirection >= 0 ? 26 : -26,
                        scale: 0.986,
                        opacity: 0,
                      }
                }
                animate={{ x: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.22, ease: STUDIO_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7">
                  <ProjectPreview
                    title={currentSlide.title}
                    subtitle={currentSlide.subtitle}
                    index={currentSlide.index}
                    liveUrl={currentSlide.liveUrl}
                    preview={currentSlide.preview}
                    onInspect={() => onSelectCaseStudy(currentSlide)}
                  />
                </div>

                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-lime)] text-xs sm:text-sm font-semibold tabular-nums">
                      {currentSlide.index}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span className="text-[var(--ink-primary)]">{currentSlide.domain}</span>
                    <span className="hidden sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="hidden sm:inline">{currentSlide.scope}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)] text-balance">
                      {currentSlide.title}
                    </h3>
                    <p className="text-xs sm:text-base font-medium text-[var(--ink-muted)]">
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65]">
                    {currentSlide.summary}
                  </p>

                  <div className="pt-3.5 border-t border-[var(--border-hairline)] space-y-1">
                    <div className="font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]">
                      Role &amp; Contribution
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {currentSlide.roleSummary}
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Key Features
                    </div>
                    <ul className="space-y-1.5">
                      {currentSlide.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[var(--accent-lime)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <InlineSpecList items={currentSlide.stack} />

                  <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(currentSlide)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-sm text-sm font-semibold bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] hover:bg-[var(--accent-lime-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {currentSlide.liveUrl && (
                      <a
                        href={currentSlide.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-sm text-sm font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </div>

            {/* Horizontal Gallery Controls & Segmented Progress Rail */}
            <div className="pt-5 border-t border-[var(--border-hairline)] space-y-4">
              <div
                aria-hidden="true"
                className="grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(visibleStudies.length, 1)}, minmax(0, 1fr))`,
                }}
              >
                {visibleStudies.map((item, idx) => {
                  const isCurrent = idx === safeSlideIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() => goToSlide(idx)}
                      className="group py-1.5 cursor-pointer"
                    >
                      <span
                        className={`block h-[2px] w-full transition-colors duration-300 ${
                          isCurrent
                            ? 'bg-[var(--accent-lime)]'
                            : 'bg-[var(--border-hairline)] group-hover:bg-[var(--border-strong)]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                  Project {String(safeSlideIdx + 1).padStart(2, '0')} of{' '}
                  {String(visibleStudies.length).padStart(2, '0')}
                  <span className="sm:hidden"> · Swipe or tap below</span>
                  <span className="hidden sm:inline"> · Drag or use ← → keys to step</span>
                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIdx - 1)}
                    aria-label="Previous project"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(safeSlideIdx + 1)}
                    aria-label="Next project"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </section>
  );
};
