import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionId } from '../hooks/useActiveSection';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './ui/SocialIcons';

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const avatarSrcSet = `${personalInfo.avatarWebpSmall} 400w, ${personalInfo.avatarWebp} 800w`;

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-[var(--border-hairline)]"
    >
      {/* Subtle architectural dark atmosphere — restrained diagonal lime luminosity behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 58% at 72% 48%, rgba(184, 255, 0, 0.11) 0%, rgba(184, 255, 0, 0.03) 42%, transparent 74%)',
        }}
      />

      {/* Left-Edge Vertical Scroll Indicator (Desktop XL) */}
      <button
        type="button"
        onClick={() => onNavigate('work')}
        aria-label="Scroll down to selected projects"
        className="hidden xl:flex flex-col items-center gap-3.5 absolute left-6 bottom-12 z-20 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer group"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[10px] tracking-[0.26em] uppercase">
          Scroll Down
        </span>
        <span className="w-[16px] h-[28px] rounded-full border border-white/25 group-hover:border-[var(--accent)] flex justify-center pt-1.5 transition-colors">
          <span className="scroll-dot w-[3px] h-[6px] rounded-full bg-[var(--accent)]" />
        </span>
      </button>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-0 sm:pt-12 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end min-h-[auto] lg:min-h-[min(700px,calc(100svh-80px))]">
          {/* Left Typography & Identity Column */}
          <div className="lg:col-span-7 pb-6 lg:pb-16 xl:pb-20 space-y-6 sm:space-y-7 hero-enter self-center">
            <div className="space-y-3 sm:space-y-4">
              <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.28em] uppercase text-[var(--ink-secondary)]">
                Hi, I’m
              </p>

              <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94]">
                <span className="block text-[clamp(1.68rem,7.2vw,4.5rem)] text-[var(--ink-primary)]">
                  {personalInfo.firstName}
                </span>
                <span className="flex items-center gap-4 sm:gap-6 text-[clamp(1.68rem,7.2vw,4.5rem)] text-[var(--accent)]">
                  <span>{personalInfo.lastName}</span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-[1px] flex-1 max-w-[120px] bg-white/25 translate-y-1"
                  />
                </span>
              </h1>

              <p className="pt-1 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.19em] uppercase text-[var(--ink-primary)]">
                {personalInfo.roleTitle}
              </p>
            </div>

            <p className="text-[15.5px] sm:text-[17px] text-[var(--ink-secondary)] leading-[1.62] max-w-[44ch]">
              {personalInfo.intro}
            </p>

            {/* Primary Actions */}
            <div className="pt-1 flex flex-wrap items-center gap-x-5 sm:gap-x-7 gap-y-3">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('work');
                }}
                className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[46px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-[13.5px] sm:text-[14px] font-semibold hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="group editorial-link py-2 min-h-[44px] text-[14px] font-medium text-[var(--ink-primary)] whitespace-nowrap shrink-0"
              >
                <span>Let’s Talk</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Compact Social & Location Bar on Mobile/Tablet (< lg) */}
            <div className="lg:hidden pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div className="flex items-center gap-5">
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 min-h-[40px] text-[13px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 min-h-[40px] text-[13px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email Muhammad Imran"
                  className="inline-flex items-center gap-2 min-h-[40px] text-[13px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <EmailIcon className="w-4 h-4" />
                  <span>Email</span>
                </a>
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                {personalInfo.location} · UTC+5
              </span>
            </div>
          </div>

          {/* Right Dramatic Architectural Portrait Stage */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end hero-enter-delay">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[480px] aspect-[4/4.3] flex items-end justify-center group">
              {/* Architectural Concentric Hairline Ring */}
              <svg
                viewBox="0 0 420 420"
                fill="none"
                aria-hidden="true"
                className="hero-ring-orbit pointer-events-none absolute inset-0 w-full h-full opacity-55"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="182"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="142"
                  stroke="rgba(184,255,0,0.18)"
                  strokeWidth="1"
                />
              </svg>

              {/* Signature Electric Lime Geometric Shard behind Portrait */}
              <svg
                viewBox="0 0 460 440"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient id="limeShard" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#CCFF33" />
                    <stop offset="58%" stopColor="#A6E600" />
                    <stop offset="100%" stopColor="#466100" stopOpacity="0.18" />
                  </linearGradient>
                </defs>
                <polygon
                  points="95,95 430,115 205,410 45,390"
                  fill="url(#limeShard)"
                  opacity="0.92"
                />
                <line
                  x1="34"
                  y1="382"
                  x2="245"
                  y2="46"
                  stroke="rgba(184,255,0,0.38)"
                  strokeWidth="1"
                />
              </svg>

              {/* Real Portrait Cutout of Muhammad Imran */}
              {imgFailed ? (
                <div className="relative z-10 w-56 h-56 mb-12 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center font-display text-4xl font-extrabold text-[var(--accent)]">
                  MI
                </div>
              ) : (
                <picture className="relative z-10 w-[86%] sm:w-[88%] lg:w-[92%] block">
                  <source
                    srcSet={avatarSrcSet}
                    sizes="(max-width: 767px) 280px, 460px"
                    type="image/webp"
                  />
                  <img
                    src={personalInfo.avatarFallback}
                    alt="Portrait of Muhammad Imran"
                    width={460}
                    height={520}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="portrait-mask w-full h-auto block object-contain contrast-[1.08] saturate-[0.3] brightness-[0.98] group-hover:saturate-[0.6] transition-[filter] duration-500"
                  />
                </picture>
              )}

              {/* Right-Edge Vertical Social Rail (Desktop LG+) */}
              <aside
                aria-label="Social links"
                className="hidden lg:flex flex-col gap-3.5 absolute -right-2 xl:-right-6 bottom-12 z-20"
              >
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors duration-150"
                >
                  <LinkedInIcon className="w-4 h-4 text-[var(--ink-primary)] group-hover/link:text-[var(--accent)] transition-colors" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors duration-150"
                >
                  <GitHubIcon className="w-4 h-4 text-[var(--ink-primary)] group-hover/link:text-[var(--accent)] transition-colors" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group/link inline-flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors duration-150"
                >
                  <EmailIcon className="w-4 h-4 text-[var(--ink-primary)] group-hover/link:text-[var(--accent)] transition-colors" />
                  <span>Email</span>
                </a>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
