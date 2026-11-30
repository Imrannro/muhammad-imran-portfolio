import React, { useState } from 'react';
import { aboutEditorialData, philosophyPrinciples, personalInfo } from '../data/portfolioData';
import { MaskedLine, ParallaxNumeral, ScrollReveal } from './ui/DesignPrimitives';

export const AboutSection: React.FC = () => {
  const [activePrinciple, setActivePrinciple] = useState<string>(philosophyPrinciples[0].numeral);

  return (
    <section
      id="about"
      className="relative py-14 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)] bg-[#0A0C0B]"
    >
      {/* Clipped Architectural Numeral Backdrop */}
      <ParallaxNumeral
        numeral="04"
        range={[-20, 20]}
        className="hidden lg:block absolute right-6 xl:right-14 top-10 font-display text-[13rem] xl:text-[17rem] font-extrabold leading-none tracking-[-0.06em] editorial-stroke-numeral"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-14 lg:space-y-16">
        {/* Asymmetrical Oversized Editorial Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-end">
          <div className="lg:col-span-9 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              <span className="text-[var(--accent-lime)]">04</span>
              <span aria-hidden="true">/</span>
              <span>{aboutEditorialData.kicker}</span>
            </div>

            <h2 className="font-display text-[1.85rem] sm:text-5xl lg:text-[3.65rem] xl:text-[4.25rem] tracking-[-0.035em] leading-[0.97] text-[var(--ink-primary)] text-balance">
              <MaskedLine className="font-normal sm:font-medium text-[var(--ink-secondary)]">
                Full stack systems
              </MaskedLine>
              <MaskedLine
                delay={0.06}
                className="font-extrabold text-[var(--ink-primary)] lg:pl-12"
              >
                from interface to Linux host<span className="text-[var(--accent-lime)]">.</span>
              </MaskedLine>
            </h2>
          </div>

          <div className="hidden lg:block lg:col-span-3 lg:text-right lg:pb-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
            NUML · Liberu · Syntho
          </div>
        </div>

        {/* Asymmetric Editorial Monograph Split */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            {/* Left 7 Cols: Personal Introduction & Positioning Strip */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-5">
                <p className="text-[15px] sm:text-xl text-[var(--ink-primary)] leading-[1.6] font-light">
                  {aboutEditorialData.lead}
                </p>
                <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.7]">
                  {aboutEditorialData.body}
                </p>
              </div>

              {/* Clean 2x2 Divided Editorial Metadata Matrix (Zero Pill Boxes) */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--border-hairline)]">
                {aboutEditorialData.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`py-3.5 sm:py-5 border-b border-[var(--border-hairline)] ${
                      idx % 2 === 0 ? 'sm:pr-6 sm:border-r' : 'sm:pl-6'
                    }`}
                  >
                    <dt className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Quiet Personal Context Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--ink-muted)]">
                <span className="text-[var(--ink-secondary)]">{personalInfo.location}</span>
                <span aria-hidden="true">·</span>
                <span>{personalInfo.workMode}</span>
                <span aria-hidden="true">·</span>
                <span>{personalInfo.languages.join(' / ')}</span>
              </div>
            </div>

            {/* Right 5 Cols: Engineering Philosophy Monograph */}
            <div className="lg:col-span-5 studio-surface p-5 sm:p-8 space-y-4 sm:space-y-5">
              <div className="flex items-baseline justify-between gap-3 pb-3.5 sm:pb-4 border-b border-[var(--border-hairline)]">
                <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                  How I Work
                </h3>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Working Habits
                </span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {philosophyPrinciples.map((principle) => {
                  const isFocused = activePrinciple === principle.numeral;
                  return (
                    <button
                      key={principle.numeral}
                      type="button"
                      onClick={() => setActivePrinciple(principle.numeral)}
                      aria-expanded={isFocused}
                      className="w-full text-left py-3.5 sm:py-4 min-h-[48px] first:pt-1 last:pb-1 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)]"
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums shrink-0 transition-colors ${
                            isFocused
                              ? 'text-[var(--accent-lime)] font-semibold'
                              : 'text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)]'
                          }`}
                        >
                          {principle.numeral}.
                        </span>
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className={`text-sm sm:text-[15px] font-semibold leading-snug transition-colors ${
                                isFocused
                                  ? 'text-[var(--ink-primary)]'
                                  : 'text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)]'
                              }`}
                            >
                              {principle.title}
                            </div>
                            <span
                              aria-hidden="true"
                              className="sm:hidden font-mono text-xs text-[var(--ink-muted)] shrink-0"
                            >
                              {isFocused ? '−' : '+'}
                            </span>
                          </div>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed transition-colors ${
                              isFocused
                                ? 'block text-[var(--ink-secondary)]'
                                : 'hidden sm:block text-[var(--ink-muted)]'
                            }`}
                          >
                            {principle.statement}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
