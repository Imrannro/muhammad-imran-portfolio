import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../types';
import { GitHubIcon } from './ui/SocialIcons';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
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
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="modal-surface-in w-full max-w-3xl max-h-[92svh] sm:max-h-[88vh] flex flex-col bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-t-[6px] sm:rounded-[6px] shadow-2xl overflow-hidden"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] shrink-0">
          <div className="editorial-label text-[var(--accent)] truncate">{project.category}</div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-[4px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-[1.85rem] font-bold tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              {project.title}
            </h3>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-[1.66] max-w-[60ch]">
              {project.summary}
            </p>
          </div>

          <div className="p-2 sm:p-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <div className="rounded-[4px] overflow-hidden ring-1 ring-white/[0.08]">
              <picture>
                <source srcSet={project.imageWebp} type="image/webp" />
                <img
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </picture>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
            <h4 className="editorial-label text-[var(--accent)]">My Role</h4>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-[1.66]">
              {project.role}
            </p>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
            <h4 className="editorial-label text-[var(--accent)]">What Was Built</h4>
            <ul className="space-y-2 text-[14.5px] text-[var(--ink-secondary)] leading-[1.65] list-disc pl-4 marker:text-[var(--accent)]/60">
              {project.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1.5">
            <div className="editorial-label text-[var(--accent)]">Technologies</div>
            <p className="font-mono text-[12px] text-[var(--ink-secondary)]">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-8 py-4 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[42px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap"
              >
                <span>Open Live Site</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[42px] rounded-[4px] text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
