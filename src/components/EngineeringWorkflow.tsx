import React, { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { workflowStagesData } from '../data/portfolioData';

export const EngineeringWorkflow: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(workflowStagesData[0].id);
  const stageRefs = useRef<Record<string, HTMLElement | null>>({});
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    let rafId = 0;

    const updateActiveOnScroll = () => {
      if (!mq.matches) return;
      const probeY = window.innerHeight * 0.42;
      let closestId = workflowStagesData[0].id;
      let minDist = Number.POSITIVE_INFINITY;

      for (const stage of workflowStagesData) {
        const el = stageRefs.current[stage.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - probeY);
        if (dist < minDist) {
          minDist = dist;
          closestId = stage.id;
        }
      }
      setActiveId(closestId);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveOnScroll();
      });
    };

    const syncListener = () => {
      window.removeEventListener('scroll', onScroll);
      if (mq.matches) {
        updateActiveOnScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
      }
    };

    syncListener();
    mq.addEventListener('change', syncListener);
    return () => {
      mq.removeEventListener('change', syncListener);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jumpToStage = (id: string) => {
    setActiveId(id);
    if (window.innerWidth >= 1024) {
      const el = stageRefs.current[id];
      if (el) {
        el.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }
  };

  const activeIndex = Math.max(
    0,
    workflowStagesData.findIndex((s) => s.id === activeId)
  );
  const activeStage = workflowStagesData[activeIndex] ?? workflowStagesData[0];

  const stepStage = (delta: number) => {
    const nextIdx =
      (activeIndex + delta + workflowStagesData.length) % workflowStagesData.length;
    setActiveId(workflowStagesData[nextIdx].id);
  };

  return (
    <section
      id="workflow"
      className="py-14 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
        {/* Pinned Left Narrative & Stage Index Rail (Desktop Sticky) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5 sm:space-y-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              <span className="text-[var(--accent-lime)]">03</span>
              <span aria-hidden="true">/</span>
              <span>Process</span>
            </div>
            <h2 className="font-display text-[1.65rem] sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--ink-primary)] text-balance">
              How software moves from domain model to production
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65]">
              How I structure data models, review AI-assisted code carefully, automate checks in CI, and package releases for Linux servers.
            </p>
          </div>

          {/* Mobile Segmented Stage Stepper (< lg) */}
          <div
            role="tablist"
            aria-label="Engineering workflow stage selector"
            className="lg:hidden grid grid-cols-4 gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 rounded-sm"
          >
            {workflowStagesData.map((stage, idx) => {
              const active = stage.id === activeStage.id;
              const shortNames = ['Model', 'Review', 'CI Gates', 'Deploy'];
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(stage.id)}
                  className={`flex flex-col items-center justify-center px-1 py-2 min-h-[48px] rounded-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? 'font-bold' : 'text-[var(--accent-lime)]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="font-display text-[11px] font-bold whitespace-nowrap">
                    {shortNames[idx] ?? stage.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Vertical Rail Nav (lg+) */}
          <nav
            aria-label="Engineering workflow stage index"
            className="hidden lg:block border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]"
          >
            {workflowStagesData.map((stage) => {
              const active = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => jumpToStage(stage.id)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full text-left py-4 px-3.5 transition-colors cursor-pointer flex items-baseline gap-4 ${
                    active
                      ? 'bg-[var(--bg-elevated)]'
                      : 'bg-transparent hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 transition-colors ${
                      active ? 'text-[var(--accent-lime)] font-semibold' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <div
                      className={`font-display text-base font-bold transition-colors ${
                        active ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {stage.title}
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] truncate">{stage.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Single-Stage Panel (< lg) */}
        <div className="lg:hidden space-y-3">
          <article className="studio-surface-elevated p-5 space-y-5 border-[var(--border-strong)]">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--accent-lime)] tabular-nums">
                  Stage {activeStage.step} / 0{workflowStagesData.length}
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {activeStage.subtitle}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink-primary)]">
                {activeStage.title}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-[1.65]">
                {activeStage.description}
              </p>
            </div>

            <ul className="space-y-2.5 pt-3.5 border-t border-[var(--border-hairline)]">
              {activeStage.practices.map((practice) => (
                <li
                  key={practice}
                  className="flex items-start gap-2.5 text-[13px] text-[var(--ink-secondary)] leading-relaxed"
                >
                  <Check
                    className="w-4 h-4 text-[var(--accent-lime)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
              <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                {activeStage.artifactLabel}
              </div>
              <pre className="font-mono text-[11px] text-[var(--ink-primary)] whitespace-pre-wrap break-words leading-relaxed">
                {activeStage.artifactLines.join('\n')}
              </pre>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => stepStage(-1)}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--ink-primary)] hover:border-[var(--accent-lime)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Prev Stage</span>
            </button>
            <button
              type="button"
              onClick={() => stepStage(1)}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--ink-primary)] hover:border-[var(--accent-lime)] cursor-pointer"
            >
              <span>Next Stage</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop Scrolling Storytelling Panels (lg+) */}
        <div className="hidden lg:block lg:col-span-7 space-y-10">
          {workflowStagesData.map((stage) => {
            const active = stage.id === activeId;
            return (
              <m.article
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[stage.id] = el;
                }}
                initial={prefersReduced ? false : { opacity: 0.85, y: 6 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`studio-surface-elevated p-9 space-y-6 transition-colors duration-300 ${
                  active ? 'border-[var(--border-strong)]' : ''
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--accent-lime)] tabular-nums">
                      Stage {stage.step}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {stage.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {stage.title}
                  </h3>
                  <p className="text-[15px] text-[var(--ink-secondary)] leading-[1.68]">
                    {stage.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
                  {stage.practices.map((practice) => (
                    <li
                      key={practice}
                      className="flex items-start gap-3 text-sm text-[var(--ink-secondary)] leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-[var(--accent-lime)] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>

                <div className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
                  <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {stage.artifactLabel}
                  </div>
                  <pre className="font-mono text-[13px] text-[var(--ink-primary)] overflow-x-auto leading-relaxed">
                    {stage.artifactLines.join('\n')}
                  </pre>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
