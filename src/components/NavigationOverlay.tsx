import React, { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Copy, Check, ExternalLink, FileText, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { PORTFOLIO_SECTIONS, SectionId, scrollToSection } from '../hooks/useActiveSection';
import { BrandMonogram } from './BrandMonogram';

interface NavigationOverlayProps {
  isOpen: boolean;
  activeSection: SectionId;
  onClose: () => void;
  onOpenResume: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
  onNavigate?: (id: SectionId) => void;
}

export const NavigationOverlay: React.FC<NavigationOverlayProps> = ({
  isOpen,
  activeSection,
  onClose,
  onOpenResume,
  returnFocusRef,
  onNavigate,
}) => {
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (window.innerWidth < 1024) {
        closeButtonRef.current?.focus();
      } else {
        const activeIdx = PORTFOLIO_SECTIONS.findIndex((s) => s.id === activeSection);
        const targetBtn = linkRefs.current[activeIdx >= 0 ? activeIdx : 0];
        (targetBtn ?? closeButtonRef.current)?.focus();
      }
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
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
        return;
      }

      // Quick arrow navigation through section directory
      const currentLinkIdx = linkRefs.current.findIndex((el) => el === document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (currentLinkIdx !== -1) {
          e.preventDefault();
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          const nextIdx =
            (currentLinkIdx + delta + PORTFOLIO_SECTIONS.length) % PORTFOLIO_SECTIONS.length;
          linkRefs.current[nextIdx]?.focus();
        }
      } else if (e.key === 'Home' && currentLinkIdx !== -1) {
        e.preventDefault();
        linkRefs.current[0]?.focus();
      } else if (e.key === 'End' && currentLinkIdx !== -1) {
        e.preventDefault();
        linkRefs.current[PORTFOLIO_SECTIONS.length - 1]?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, activeSection, returnFocusRef]);

  const handleNavigate = (id: SectionId) => {
    onClose();
    window.setTimeout(() => {
      if (onNavigate) {
        onNavigate(id);
      } else {
        scrollToSection(id);
      }
    }, prefersReduced ? 0 : 120);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          id="navigation-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#070808] flex flex-col overflow-hidden"
        >
          {/* Top Bar Inside Overlay */}
          <div className="w-full bg-[#070808] border-b border-[var(--border-hairline)] shrink-0">
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 h-[50px] md:h-[74px] flex items-center justify-between">
              <div className="inline-flex items-center gap-2.5 sm:gap-3">
                <BrandMonogram className="w-6 h-6 sm:w-7 sm:h-7" />
                <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                  {personalInfo.name}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 min-h-[44px] rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-mono uppercase tracking-wider text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span className="sm:hidden">Close</span>
                <span className="hidden sm:inline">Close [ESC]</span>
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
            {/* Left 7 Cols: Editorial Section Directory */}
            <nav
              aria-label="Full-screen section index"
              className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
            >
              {PORTFOLIO_SECTIONS.map((sec, idx) => {
                const isActive = activeSection === sec.id;
                return (
                  <div key={sec.id}>
                    <button
                      ref={(el) => {
                        linkRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleNavigate(sec.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className="group w-full py-3 sm:py-5 min-h-[48px] text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)]"
                    >
                      <div className="flex items-baseline gap-3 sm:gap-6 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums shrink-0 transition-colors ${
                            isActive
                              ? 'text-[var(--accent-lime)] font-semibold'
                              : 'text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)]'
                          }`}
                        >
                          {sec.index}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-display text-lg sm:text-3xl font-bold tracking-[-0.025em] transition-transform duration-200 md:group-hover:translate-x-1.5 ${
                              isActive
                                ? 'text-[var(--accent-lime)]'
                                : 'text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)]'
                            }`}
                          >
                            {sec.label}
                          </div>
                          <div className="text-[11px] sm:text-sm text-[var(--ink-muted)] truncate mt-0.5">
                            {sec.description}
                          </div>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-200 ${
                          isActive
                            ? 'text-[var(--accent-lime)]'
                            : 'text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)] md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Right 5 Cols: Direct Contact Access & Curriculum Vitae */}
            <div className="lg:col-span-5 space-y-5 pb-[env(safe-area-inset-bottom)]">
              <div className="studio-surface p-4 sm:p-7 space-y-4 sm:space-y-6">
                <div className="space-y-1">
                  <div className="font-mono text-xs text-[var(--accent-lime)]">
                    Direct Contact
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {personalInfo.availability} · {personalInfo.location} ({personalInfo.workMode})
                  </p>
                </div>

                <div className="space-y-3 pt-3 sm:pt-4 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors truncate"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={copiedEmail ? 'Email copied' : 'Copy email address'}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] sm:min-h-[36px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-[11px] text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleNavigate('contact')}
                      className="inline-flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] rounded-sm bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] text-xs sm:text-sm font-semibold hover:bg-[var(--accent-lime-hover)] transition-colors cursor-pointer"
                    >
                      <span>Inquiry Form</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={personalInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors"
                    >
                      <span>WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenResume();
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[var(--accent-lime)]" aria-hidden="true" />
                    <span>Open Curriculum Vitae</span>
                  </button>

                  <div className="flex items-center gap-4 font-mono text-xs text-[var(--ink-muted)]">
                    <a
                      href={personalInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] hover:text-[var(--accent-lime)] transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href={personalInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] hover:text-[var(--accent-lime)] transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex items-center justify-between font-mono text-[11px] text-[var(--ink-muted)] px-1">
                <span>Use ↑ ↓ arrows to navigate · Enter to jump</span>
                <span>Press M to toggle menu</span>
              </div>
            </div>
          </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
};
