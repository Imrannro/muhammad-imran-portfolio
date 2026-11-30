import React from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { archiveProjectsData, personalInfo } from '../data/portfolioData';
import { InlineSpecList, ScrollReveal } from './ui/DesignPrimitives';

export const ProjectArchive: React.FC = () => {
  return (
    <section
      id="archive"
      className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-end mb-6 sm:mb-10">
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center gap-3 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            <span className="text-[var(--accent-lime)]">01.B</span>
            <span aria-hidden="true">/</span>
            <span>Archive &amp; Experiments</span>
          </div>
          <h3 className="font-display text-xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] text-balance">
            Smaller builds and technical experiments
          </h3>
        </div>
        <div className="lg:col-span-5 flex lg:justify-end">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] py-1 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Explore full GitHub archive</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Ledger Table */}
      <ScrollReveal>
        <div className="border-t border-b border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {archiveProjectsData.map((item, idx) => (
            <article
              key={item.id}
              className="group py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-6 items-start lg:items-center transition-colors hover:bg-[var(--bg-surface)]/70 px-0 sm:px-4"
            >
              <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs text-[var(--ink-muted)]">
                <span className="text-[var(--accent-lime)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--ink-secondary)]">{item.category}</span>
              </div>

              <div className="lg:col-span-4 space-y-1">
                <h4 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-4">
                <InlineSpecList items={item.stack} />
              </div>

              <div className="lg:col-span-2 flex lg:justify-end items-center gap-3 sm:gap-4 pt-1 lg:pt-0">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-sm border border-[var(--border-strong)] sm:border-transparent text-xs font-medium text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-xs text-[var(--ink-secondary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};
