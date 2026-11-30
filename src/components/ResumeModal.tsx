import React, { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Download, Printer, Copy, Check } from 'lucide-react';
import {
  personalInfo,
  capabilitiesData,
  experienceData,
  caseStudiesData,
  educationData,
  certificationsData,
} from '../data/portfolioData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const prefersReduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const downloadButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      downloadButtonRef.current?.focus();
    }, 50);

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
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      await downloadOfficialCvPdf('Muhammad_Imran_CV.pdf');
    } catch {
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyMarkdown = () => {
    const capabilitiesMd = capabilitiesData
      .map((g) => `- **${g.title}**: ${g.items.map((i) => i.name).join(', ')}`)
      .join('\n');

    const experienceMd = experienceData
      .map(
        (exp) =>
          `### ${exp.role} — ${exp.organization} (${exp.period} | ${exp.location})\n${exp.points
            .map((p) => `- ${p}`)
            .join('\n')}`
      )
      .join('\n\n');

    const projectsMd = caseStudiesData
      .map(
        (p) =>
          `### ${p.title} (${p.scope})\n*Stack: ${p.stack.join(', ')}*\n- ${p.summary}\n${p.responsibilities
            .slice(0, 2)
            .map((r) => `- ${r}`)
            .join('\n')}`
      )
      .join('\n\n');

    const educationMd = educationData
      .map(
        (edu) =>
          `- **${edu.degree}** — ${edu.institution} (${edu.period})${
            edu.standing ? ` | ${edu.standing}` : ''
          }`
      )
      .join('\n');

    const certsMd = certificationsData
      .map((c) => `- **${c.title}** — ${c.issuer} (${c.issueDate} | ID: ${c.credentialId})`)
      .join('\n');

    const markdown = `# ${personalInfo.name}
**${personalInfo.roleTitle}**
${personalInfo.location} (${personalInfo.workMode}) | ${personalInfo.phone} | ${personalInfo.email}
${personalInfo.githubUrl} | ${personalInfo.linkedinUrl} | ${personalInfo.portfolioUrl}

## Summary
${personalInfo.intro}

## Technical Capabilities
${capabilitiesMd}

## Experience
${experienceMd}

## Selected Work
${projectsMd}

## Education
${educationMd}

## Certifications
${certsMd}
`;

    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.18 }}
          data-cursor="close"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <m.div
            ref={dialogRef}
            data-cursor="surface"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92svh] sm:max-h-[90vh] flex flex-col studio-surface-elevated shadow-2xl overflow-hidden rounded-t-xl sm:rounded-none my-0 sm:my-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Handle Cue */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-[var(--bg-surface)] shrink-0" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[var(--border-strong)]" />
            </div>

            {/* Top Action Bar */}
            <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-4 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] shrink-0">
              <div className="font-mono text-xs text-[var(--ink-secondary)] truncate">
                <span className="sm:hidden">CV — {personalInfo.name}</span>
                <span className="hidden sm:inline">Curriculum Vitae — {personalInfo.name}</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  ref={downloadButtonRef}
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isDownloading}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm text-xs font-semibold bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] hover:bg-[var(--accent-lime-hover)] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="sm:hidden">{isDownloading ? '...' : 'PDF'}</span>
                  <span className="hidden sm:inline">{isDownloading ? 'Generating...' : 'Download PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-sm text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  <span>Print</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 min-h-[44px] sm:min-h-[40px] rounded-sm text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                  )}
                  <span className="sm:hidden">{copied ? 'Copied' : 'MD'}</span>
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Markdown'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Resume viewer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Document Body */}
            <div
              id="printable-resume"
              className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-10 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-6 sm:space-y-7 bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
          <div className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
            <h1
              id="resume-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]"
            >
              {personalInfo.name}
            </h1>
            <p className="text-sm sm:text-base font-medium text-[var(--accent-lime)]">
              {personalInfo.roleTitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[var(--ink-muted)]">
              <span>{personalInfo.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{personalInfo.phone}</span>
              <span aria-hidden="true">·</span>
              <span>{personalInfo.email}</span>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors"
              >
                {personalInfo.githubHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors"
              >
                {personalInfo.linkedinHandle}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              Summary
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {personalInfo.intro} Experienced in AI-assisted engineering paired with human code review, debugging, and testing across client and enterprise-oriented software.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              Technical Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {capabilitiesData.map((group) => (
                <div key={group.id} className="space-y-0.5">
                  <div className="font-semibold text-[var(--ink-primary)]">{group.title}</div>
                  <div className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                    {group.items.map((item) => item.name).join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              Experience
            </h2>
            {experienceData.map((exp) => (
              <div key={`${exp.role}-${exp.organization}`} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="font-semibold text-sm sm:text-base text-[var(--ink-primary)]">
                    {exp.role} — <span className="text-[var(--accent-lime)]">{exp.organization}</span>
                  </div>
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {exp.period} · {exp.location}
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {exp.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              Selected Work
            </h2>
            {caseStudiesData.map((study) => (
              <div key={study.id} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="font-semibold text-sm sm:text-base text-[var(--ink-primary)]">
                    {study.title}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)]">{study.scope}</div>
                </div>
                <div className="font-mono text-xs text-[var(--ink-muted)]">
                  {study.stack.join(' · ')}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {study.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-hairline)]">
            <div className="space-y-2.5">
              <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                Education
              </h2>
              {educationData.map((edu) => (
                <div key={edu.degree} className="text-xs sm:text-sm space-y-0.5">
                  <div className="font-semibold text-[var(--ink-primary)]">{edu.degree}</div>
                  <div className="text-[var(--ink-secondary)]">{edu.institution}</div>
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {edu.period}
                    {edu.standing ? ` · ${edu.standing}` : ''}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              <h2 className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                Certifications
              </h2>
              {certificationsData.map((cert) => (
                <div key={cert.title} className="text-xs sm:text-sm space-y-0.5">
                  <div className="font-semibold text-[var(--ink-primary)]">{cert.title}</div>
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {cert.issuer} · {cert.issueDate} · ID: {cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </m.div>
    </m.div>
      )}
    </AnimatePresence>
  );
};
