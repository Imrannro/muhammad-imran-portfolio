import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  X,
  ExternalLink,
  Lock,
  Check,
  Github,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { CaseStudy } from '../types';
import { caseStudiesData } from '../data/portfolioData';
import { InlineSpecList, STUDIO_EASE } from './ui/DesignPrimitives';
import { ProjectPreview } from './ProjectPreview';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy?: (study: CaseStudy) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  onClose,
  onSelectStudy,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [stepDirection, setStepDirection] = useState<number>(1);
  const prefersReduced = useReducedMotion();

  const isOpen = Boolean(study);
  const currentIdx = study
    ? caseStudiesData.findIndex((item) => item.id === study.id)
    : -1;

  const stepToStudy = (delta: number) => {
    if (!onSelectStudy || currentIdx === -1 || caseStudiesData.length <= 1) return;
    setStepDirection(delta >= 0 ? 1 : -1);
    const nextIdx = (currentIdx + delta + caseStudiesData.length) % caseStudiesData.length;
    onSelectStudy(caseStudiesData[nextIdx]);
    bodyRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Scroll lock and initial focus restoration only when modal opens or closes
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (dialogRef.current && !dialogRef.current.contains(document.activeElement)) {
        closeButtonRef.current?.focus();
      }
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation (Escape, ArrowLeft/ArrowRight stepping, Tab focus trap)
  useEffect(() => {
    if (!study) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const inEditable =
        tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable;

      if (!inEditable && onSelectStudy) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepToStudy(1);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepToStudy(-1);
          return;
        }
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [study, onClose, currentIdx]);

  const prevProject =
    currentIdx !== -1
      ? caseStudiesData[(currentIdx - 1 + caseStudiesData.length) % caseStudiesData.length]
      : null;
  const nextProject =
    currentIdx !== -1
      ? caseStudiesData[(currentIdx + 1) % caseStudiesData.length]
      : null;

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="case-study-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.16, ease: STUDIO_EASE }}
          data-cursor="close"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/82 backdrop-blur-[3px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <motion.div
            ref={dialogRef}
            data-cursor="surface"
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.976 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: STUDIO_EASE }}
            className="relative w-full max-w-4xl max-h-[92svh] sm:max-h-[90vh] flex flex-col studio-surface-elevated shadow-2xl overflow-hidden rounded-t-xl sm:rounded-none my-0 sm:my-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Architectural Accent Hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0"
              style={{
                background: `linear-gradient(90deg, var(--accent-lime), ${study.preview.accentHex}, transparent)`,
              }}
            />

            {/* Mobile Sheet Handle Cue */}
            <div
              className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[var(--bg-surface)] shrink-0"
              aria-hidden="true"
            >
              <span className="w-10 h-1 rounded-full bg-[var(--border-strong)]" />
            </div>

            {/* Header Bar with Bidirectional Case Study Stepping */}
            <div className="flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-[var(--ink-muted)] min-w-0">
                <span className="text-[var(--accent-lime)] font-semibold tabular-nums">
                  {study.index}
                </span>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--ink-primary)] truncate">{study.domain}</span>
                <span aria-hidden="true" className="hidden md:inline">
                  ·
                </span>
                <span className="hidden md:inline truncate">{study.scope}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {onSelectStudy && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepToStudy(-1)}
                      aria-label={
                        prevProject
                          ? `Previous case study: ${prevProject.title}`
                          : 'Previous case study'
                      }
                      className="inline-flex items-center justify-center gap-1 px-2.5 h-10 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepToStudy(1)}
                      aria-label={
                        nextProject
                          ? `Next case study: ${nextProject.title}`
                          : 'Next case study'
                      }
                      className="inline-flex items-center justify-center gap-1 px-2.5 h-10 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${study.title} details`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Bidirectional Animated Monograph Body (Instant mount on step) */}
            <div
              ref={bodyRef}
              className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-8"
            >
              <motion.div
                key={study.id}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, x: stepDirection * 18, scale: 0.992 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: prefersReduced ? 0 : 0.22, ease: STUDIO_EASE }}
                className="space-y-6 sm:space-y-8"
              >
                  <div className="space-y-2.5 sm:space-y-3">
                    <h3
                      id="case-study-modal-title"
                      className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] text-balance"
                    >
                      {study.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[var(--ink-muted)]">
                      {study.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-[1.68] pt-1">
                      {study.context}
                    </p>
                  </div>

                  {/* Enlarged Project Visual Stage */}
                  <div className="space-y-2">
                    <ProjectPreview
                      title={study.title}
                      subtitle={study.subtitle}
                      index={study.index}
                      liveUrl={study.liveUrl}
                      preview={study.preview}
                      interactiveHover={false}
                    />
                  </div>

                  {/* Role & Architecture Split */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-4 border-t border-[var(--border-hairline)]">
                    <div className="space-y-2">
                      <h4 className="font-mono text-xs text-[var(--accent-lime)]">
                        My Role &amp; Contribution
                      </h4>
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {study.roleSummary}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-mono text-xs text-[var(--ink-muted)]">
                        Technical Architecture
                      </h4>
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {study.architectureNotes}
                      </p>
                    </div>
                  </div>

                  {/* Verified Implemented Modules */}
                  <div className="space-y-3 pt-4 border-t border-[var(--border-hairline)]">
                    <h4 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      Implemented Modules &amp; Engineering Scope
                    </h4>
                    <ul className="space-y-2.5">
                      {study.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[var(--accent-lime)] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
                    <div className="font-mono text-xs text-[var(--ink-muted)]">
                      Verified Stack
                    </div>
                    <InlineSpecList items={study.stack} />
                  </div>
                </motion.div>
            </div>

            {/* Footer */}
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1 sm:flex-initial">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] flex-1 sm:flex-initial rounded-sm text-xs sm:text-sm font-semibold bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] hover:bg-[var(--accent-lime-hover)] transition-colors whitespace-nowrap"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {study.visibility === 'public' && study.repoUrl ? (
                  <a
                    href={study.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] flex-1 sm:flex-initial rounded-sm text-xs sm:text-sm font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Private repo</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 min-h-[44px] rounded-sm font-mono text-xs border border-[var(--border-strong)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer shrink-0"
              >
                <span className="sm:hidden">Close</span>
                <span className="hidden sm:inline">Close [ESC]</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
