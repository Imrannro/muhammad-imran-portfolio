import React, { useEffect } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import { SectionId } from '../hooks/useActiveSection';

interface NotFoundPageProps {
  pathname: string;
  onReturnHome: (targetSection?: SectionId) => void;
}

const quickDestinations: { id: SectionId; index: string; label: string }[] = [
  { id: 'work', index: '01', label: 'Selected Work' },
  { id: 'capabilities', index: '02', label: 'Technical Stack' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'contact', index: '05', label: 'Contact' },
];

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ pathname, onReturnHome }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = '404 — Page Not Found | Muhammad Imran';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative min-h-[calc(100svh-80px)] pt-20 pb-14 sm:pt-28 sm:pb-20 px-4 sm:px-8 lg:px-12 flex items-center overflow-hidden"
    >
      {/* Coordinate Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 studio-grid-lines opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_55%_45%,black_25%,transparent_80%)]"
      />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left 7 Cols: Editorial 404 Message & Primary Actions */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-5 sm:space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
            <span className="text-[var(--accent-lime)]">HTTP 404</span>
            <span aria-hidden="true">/</span>
            <span>Route Not Resolved</span>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h1
              id="not-found-heading"
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-[-0.04em] leading-[0.92] text-[var(--ink-primary)] select-none"
            >
              404
              <span className="text-[var(--accent-lime)]">.</span>
            </h1>

            <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] text-balance">
              The requested route could not be found.
            </h2>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-[1.68] max-w-[54ch]">
              The URL you entered does not match a section or page in this portfolio. Head back to the homepage or jump directly to one of the sections listed here.
            </p>
          </div>

          {/* Safe Plain-Text Broken URL Diagnostic */}
          <div className="studio-surface p-4 sm:p-5 max-w-xl flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Requested Path
              </div>
              <div className="font-mono text-xs sm:text-sm text-[var(--ink-primary)] truncate">
                {pathname}
              </div>
            </div>
            <Compass className="w-4 h-4 text-[var(--accent-lime)] shrink-0" aria-hidden="true" />
          </div>

          {/* Primary Return Action */}
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 pt-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onReturnHome('top');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-sm bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] text-sm font-semibold hover:bg-[var(--accent-lime-hover)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </a>

            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onReturnHome('contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] rounded-sm border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors"
            >
              <span>Contact Muhammad Imran</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </m.div>

        {/* Right 5 Cols: Architectural Status Header & Quick Section Directory */}
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 studio-surface overflow-hidden"
        >
          <div className="p-4 sm:p-6 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] studio-grid-lines space-y-2">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
              <span className="text-[var(--accent-lime)]">Status 404</span>
              <span>Route Recovery</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
              This is a single-page portfolio. All projects, technical skills, and contact options live on the main page.
            </p>
          </div>

          <div className="p-4 sm:p-6 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Direct Destinations
            </div>

            <nav
              aria-label="Portfolio recovery links"
              className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]"
            >
              {quickDestinations.map((item) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onReturnHome(item.id);
                  }}
                  className="group py-3.5 min-h-[48px] flex items-center justify-between gap-3 text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[var(--accent-lime)] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              ))}
            </nav>
          </div>
        </m.div>
      </div>
    </section>
  );
};
