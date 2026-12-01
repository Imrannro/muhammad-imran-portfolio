import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './ui/SocialIcons';
import { Reveal } from './ui/Reveal';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-10 border-t border-[var(--border-hairline)]"
    >
      {/* Restrained atmospheric glow anchored softly at lower left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 50% at 15% 85%, rgba(184, 255, 0, 0.06) 0%, transparent 70%)',
        }}
      />

      <Reveal>
        <div className="relative z-10 max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="md:col-span-4 space-y-2.5">
            <p className="editorial-label text-[var(--accent)]">04 / Contact</p>
            <p className="font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
              {personalInfo.location} · {personalInfo.timezone}
            </p>
            <p className="text-[13.5px] text-[var(--ink-muted)]">
              {personalInfo.availability}
            </p>
          </div>

          <div className="md:col-span-8 space-y-8 max-w-[60ch]">
            <div className="space-y-4">
              <h2
                id="contact-heading"
                className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
              >
                <span className="block text-[var(--ink-primary)]">
                  Have a project in mind?
                </span>
                <span className="block text-[var(--accent)]">Let’s talk.</span>
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[var(--ink-secondary)] leading-[1.68] max-w-[50ch]">
                Whether you’re hiring for a Full Stack or DevOps role or building a new digital product, send an email or reach out directly below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-sm font-semibold hover:bg-[var(--accent-hover)] active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0"
              >
                <EmailIcon className="w-4 h-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="group py-4 min-h-[54px] flex items-center justify-between gap-4 text-[14.5px] text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <EmailIcon className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 transition-colors" />
                  <span className="truncate font-medium">{personalInfo.email}</span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-transform duration-200"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 min-h-[54px] flex items-center justify-between gap-4 text-[14.5px] text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <LinkedInIcon className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 transition-colors" />
                  <span className="font-medium shrink-0">LinkedIn</span>
                  <span className="hidden sm:inline text-[12px] font-mono text-[var(--ink-muted)] truncate">
                    {personalInfo.linkedinHandle}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-transform duration-200"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 min-h-[54px] flex items-center justify-between gap-4 text-[14.5px] text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors duration-150"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <GitHubIcon className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] shrink-0 transition-colors" />
                  <span className="font-medium shrink-0">GitHub</span>
                  <span className="hidden sm:inline text-[12px] font-mono text-[var(--ink-muted)] truncate">
                    {personalInfo.githubHandle}
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-transform duration-200"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
