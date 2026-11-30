import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { scrollToSection } from '../hooks/useActiveSection';
import { MaskedLine, ParallaxNumeral, STUDIO_EASE } from './ui/DesignPrimitives';

interface HeroProps {
  onOpenResume: () => void;
}

const disciplineSummary = [
  'React & Next.js',
  'Node.js & Laravel',
  'ERP, CRM & Invoicing',
  'Docker, Linux & CI/CD',
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative lg:min-h-[100svh] flex flex-col justify-between pt-[72px] sm:pt-24 lg:pt-28 pb-6 sm:pb-8 px-4 sm:px-8 lg:px-12 overflow-hidden border-b border-[var(--border-hairline)]"
    >
      {/* Subtle Coordinate Grid Backdrop */}
      <div
        className="absolute inset-0 studio-grid-lines opacity-35 pointer-events-none [mask-image:radial-gradient(ellipse_at_60%_42%,black_25%,transparent_80%)]"
        aria-hidden="true"
      />

      {/* Subtle Oversized Architectural Monogram in Open Negative Gutter (Desktop) */}
      <ParallaxNumeral
        numeral="MI"
        range={[-16, 24]}
        className="hidden lg:block absolute left-[43%] top-16 font-display text-[15rem] xl:text-[20rem] font-extrabold leading-none tracking-[-0.06em] editorial-stroke-numeral"
      />

      {/* Main Content Stage */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex items-center py-2 sm:py-6 lg:py-8">
        <div className="w-full grid grid-cols-[minmax(0,1fr)_88px] sm:grid-cols-[minmax(0,1fr)_116px] lg:grid-cols-12 gap-x-3.5 gap-y-5 sm:gap-x-6 lg:gap-x-12 lg:gap-y-6 items-center">
          {/* Identity Block (Mobile top-left track; Desktop top-left 7 cols row 1) */}
          <div className="min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end space-y-2.5 sm:space-y-4">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] sm:text-xs text-[var(--ink-muted)]"
            >
              <span className="text-[var(--accent-lime)]">Full Stack</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--ink-primary)]">DevOps Engineer</span>
              <span className="hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline">{personalInfo.availability}</span>
            </motion.div>

            <h1 className="font-display text-[clamp(1.3rem,5.4vw,2.6rem)] sm:text-5xl lg:text-[4.35rem] xl:text-[5.25rem] tracking-[-0.04em] leading-[0.94] text-[var(--ink-primary)]">
              <MaskedLine
                immediate
                className="font-medium text-[var(--ink-secondary)] lg:text-[var(--ink-primary)]/90"
              >
                Muhammad
              </MaskedLine>
              <MaskedLine
                immediate
                delay={0.07}
                className="font-extrabold text-[var(--ink-primary)] lg:pl-10 xl:pl-14"
              >
                Imran<span className="text-[var(--accent-lime)]">.</span>
              </MaskedLine>
            </h1>

            <p className="lg:hidden font-mono text-[11px] text-[var(--ink-muted)]">
              {personalInfo.location} · Remote Ready
            </p>
          </div>

          {/* Framed Portrait (Mobile top-right track; Desktop right 5 cols spanning 2 rows) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2"
          >
            <div className="studio-surface border border-[var(--border-hairline)] overflow-hidden flex flex-col">
              <div className="hidden lg:flex px-4 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] items-center justify-between gap-3 font-mono text-[11px] text-[var(--ink-muted)]">
                <span>{personalInfo.name}</span>
                <span>B.S. Software Engineering</span>
              </div>

              <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[430px] flex items-end justify-center bg-[#090B0A] overflow-hidden px-1.5 pt-2 sm:px-3 sm:pt-5 lg:px-4 lg:pt-8">
                {!imageError ? (
                  <>
                    <picture className="h-full w-full flex items-end justify-center">
                      <source srcSet={personalInfo.avatarWebp} type="image/webp" />
                      <img
                        ref={(el) => {
                          if (el?.complete && !imageLoaded) setImageLoaded(true);
                        }}
                        src={personalInfo.avatarFallback}
                        alt={`${personalInfo.name}, ${personalInfo.roleTitle}`}
                        width={480}
                        height={480}
                        loading="eager"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onLoad={() => setImageLoaded(true)}
                        onError={() => setImageError(true)}
                        className={`w-auto max-w-full max-h-full lg:max-h-[400px] object-contain object-bottom select-none contrast-[1.03] saturate-[0.92] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          imageLoaded || prefersReduced
                            ? 'opacity-100 scale-100 translate-y-0'
                            : 'opacity-0 scale-[1.025] translate-y-1.5'
                        }`}
                      />
                    </picture>
                    <div
                      className="absolute inset-x-0 bottom-0 h-8 sm:h-12 lg:h-20 bg-gradient-to-t from-[#090B0A] via-[#090B0A]/55 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <div className="h-full w-full flex items-center justify-center font-display text-2xl lg:text-4xl font-bold text-[var(--ink-muted)]">
                    MI
                  </div>
                )}
              </div>

              <div className="hidden lg:flex px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <span className="text-[var(--ink-secondary)]">{personalInfo.location}</span>
                <span>{personalInfo.workMode}</span>
              </div>
            </div>
          </motion.div>

          {/* Summary & Thumb-Friendly Actions (Mobile full-width below lockup; Desktop left 7 cols row 2) */}
          <div className="col-span-2 lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start space-y-5 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans text-lg sm:text-2xl lg:text-[1.6rem] font-light tracking-[-0.015em] leading-[1.32] text-[var(--ink-secondary)] max-w-2xl text-balance"
              >
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Full-stack web applications
                </strong>
                , business systems, and{' '}
                <strong className="font-semibold text-[var(--ink-primary)]">
                  automated delivery
                </strong>
                .
              </motion.p>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base text-[var(--ink-muted)] leading-[1.65] max-w-[56ch]"
              >
                I build web applications, ERP and invoicing systems with React, Next.js, Node.js, and Laravel—and automate their builds and deployments with Docker, Linux, and GitHub Actions.
              </motion.p>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('work');
                }}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 min-h-[46px] rounded-sm text-sm font-semibold bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] hover:bg-[var(--accent-lime-hover)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-3.5 min-h-[46px] rounded-sm text-sm font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center sm:px-3 py-2.5 sm:py-3.5 min-h-[44px] sm:min-h-[46px] rounded-sm sm:rounded-none border border-[var(--border-hairline)] sm:border-transparent bg-[var(--bg-surface)]/50 sm:bg-transparent text-xs sm:text-sm font-mono text-[var(--ink-secondary)] sm:text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Resume / CV
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Anchor & Smooth Scroll Cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-4 sm:pt-5 mt-4 sm:mt-0 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="font-mono text-[11px] sm:text-xs text-[var(--ink-muted)] flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {disciplineSummary.map((item, idx) => (
            <React.Fragment key={item}>
              <span className="text-[var(--ink-secondary)]">{item}</span>
              {idx < disciplineSummary.length - 1 && (
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('work')}
          aria-label="Scroll to selected work"
          className="hidden sm:inline-flex group items-center gap-2.5 min-h-[44px] font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer shrink-0"
        >
          <span>Scroll to explore</span>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm border border-[var(--border-hairline)] group-hover:border-[var(--accent-lime)] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
};
