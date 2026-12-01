import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SectionId } from '../hooks/useActiveSection';

interface NotFoundPageProps {
  pathname: string;
  onReturnHome: (targetSection?: SectionId) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ pathname, onReturnHome }) => {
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
      className="min-h-[calc(100svh-140px)] py-20 px-5 sm:px-8 lg:px-10 flex items-center"
    >
      <div className="max-w-[1240px] mx-auto w-full space-y-6">
        <p className="editorial-label text-[var(--accent)]">404 / Page Not Found</p>

        <h1
          id="not-found-heading"
          className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] text-[var(--ink-primary)] max-w-xl text-balance"
        >
          This page doesn’t exist.
        </h1>

        <p className="text-[15.5px] text-[var(--ink-secondary)] max-w-lg leading-relaxed">
          No section matches{' '}
          <code className="font-mono text-sm text-[var(--accent)]">{pathname}</code>. Return to
          the main page to view selected projects, experience, and contact details.
        </p>

        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onReturnHome('top');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </section>
  );
};
