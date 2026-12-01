import React from 'react';
import { aboutCopy, technologyGroups } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { TechIcon } from './ui/TechIcons';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-10 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1240px] mx-auto space-y-20 sm:space-y-24">
        {/* Editorial About Narrative */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
            <div className="md:col-span-4 space-y-2.5">
              <p className="editorial-label text-[var(--accent)]">02 / About</p>
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
              >
                <span className="block text-[var(--ink-primary)]">About</span>
                <span className="block text-[var(--accent)]">Me</span>
              </h2>
            </div>

            <div className="md:col-span-8 space-y-5 max-w-[64ch]">
              {aboutCopy.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'font-display text-[1.15rem] sm:text-[1.35rem] font-semibold tracking-[-0.015em] leading-[1.46] text-[var(--ink-primary)]'
                      : 'text-[15px] sm:text-[15.5px] text-[var(--ink-secondary)] leading-[1.72]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Core Technologies — Art-Directed Architectural Showcase */}
        <Reveal>
          <div
            aria-labelledby="core-technologies-heading"
            className="pt-16 sm:pt-20 border-t border-[var(--border-hairline)] space-y-10 sm:space-y-12"
          >
            {/* Split Section Header */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
              <div className="md:col-span-7 space-y-3">
                <p className="editorial-label text-[var(--accent)]">
                  Technology Ecosystem
                </p>
                <h3
                  id="core-technologies-heading"
                  className="font-display text-[clamp(1.85rem,4vw,2.95rem)] font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
                >
                  <span className="text-[var(--ink-primary)]">Core </span>
                  <span className="text-[var(--accent)]">Technologies</span>
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] text-[var(--ink-secondary)] leading-[1.6] max-w-[46ch]">
                  The tools and technologies I use to build, ship and maintain
                  software.
                </p>
              </div>

              <div className="md:col-span-5 flex items-center md:justify-end gap-4">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-10 bg-[var(--accent)]"
                />
                <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[var(--ink-muted)] tabular-nums">
                  04 Domains · 21 Tools
                </span>
              </div>
            </div>

            {/* 4-Domain Architectural Technology Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
              {technologyGroups.map((group, groupIdx) => {
                const indexLabel = `0${groupIdx + 1}`;
                return (
                  <article
                    key={group.id}
                    aria-label={group.label}
                    className="lg:col-span-6 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-white/15"
                  >
                    {/* Domain Header */}
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
                        <div className="space-y-1">
                          <div className="editorial-label flex items-center gap-2">
                            <span className="text-[var(--accent)] tabular-nums">
                              {indexLabel}
                            </span>
                            <span aria-hidden="true">/</span>
                            <span className="text-[var(--ink-muted)]">
                              Architecture Layer
                            </span>
                          </div>
                          <h4 className="font-display text-lg sm:text-[1.28rem] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                            {group.label}
                          </h4>
                        </div>

                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] px-2.5 py-1 rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] tabular-nums shrink-0">
                          {group.entries.length} Stack
                        </span>
                      </div>

                      <p className="text-[13.5px] text-[var(--ink-secondary)] leading-[1.55]">
                        {group.description}
                      </p>
                    </div>

                    {/* Technology Nodes Grid */}
                    <ul
                      role="list"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    >
                      {group.entries.map((tech) => (
                        <li key={tech.name}>
                          <div
                            tabIndex={0}
                            role="group"
                            aria-label={`${tech.name} — ${tech.meta}`}
                            title={`${tech.name} · ${tech.meta}`}
                            className={`group/tech relative flex items-center gap-3.5 p-3 rounded-[5px] border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 ${
                              tech.featured
                                ? 'border-white/[0.11] bg-[#141712] hover:border-[var(--accent-border)] hover:bg-[#181C15]'
                                : 'border-[var(--border-hairline)] bg-[#0D0F0C] hover:border-[var(--accent-border)] hover:bg-[#141712]'
                            }`}
                          >
                            {/* Brand Icon Well */}
                            <span
                              className={`w-10 h-10 rounded-[4px] border flex items-center justify-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tech:scale-[1.07] group-focus-visible/tech:scale-[1.07] ${
                                tech.featured
                                  ? 'border-white/[0.1] bg-[#090A08] group-hover/tech:border-[var(--accent-border)]'
                                  : 'border-white/[0.06] bg-[#090A08]/80 group-hover/tech:border-white/20'
                              }`}
                            >
                              <TechIcon
                                name={tech.name}
                                className="w-[22px] h-[22px]"
                              />
                            </span>

                            {/* Technology Title & Category Metadata */}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-[14.5px] tracking-[-0.01em] truncate transition-colors duration-150 ${
                                    tech.featured
                                      ? 'font-semibold text-[var(--ink-primary)]'
                                      : 'font-medium text-[var(--ink-secondary)] group-hover/tech:text-[var(--ink-primary)]'
                                  }`}
                                >
                                  {tech.name}
                                </span>

                                {tech.featured && (
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/65 group-hover/tech:bg-[var(--accent)] shrink-0 transition-colors"
                                  />
                                )}
                              </div>

                              <span className="block font-mono text-[10.5px] uppercase tracking-[0.11em] text-[var(--ink-muted)] group-hover/tech:text-[var(--ink-secondary)] truncate transition-colors duration-150 mt-0.5">
                                {tech.meta}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
