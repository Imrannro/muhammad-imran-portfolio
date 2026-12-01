import React, { useState, useEffect, useRef } from 'react';
import { X, Download, Printer, Copy, Check } from 'lucide-react';
import {
  personalInfo,
  technologyGroups,
  experienceData,
  selectedProjects,
  educationData,
  certificationsData,
} from '../data/portfolioData';
import { downloadOfficialCvPdf } from '../utils/generateCvPdf';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './ui/SocialIcons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const downloadButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      downloadButtonRef.current?.focus();
    }, 30);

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
    const techMd = technologyGroups
      .map((g) => `- **${g.label}**: ${g.items.join(', ')}`)
      .join('\n');

    const experienceMd = experienceData
      .map(
        (exp) =>
          `### ${exp.role} — ${exp.organization} (${exp.period} | ${exp.location})\n${exp.points
            .map((p) => `- ${p}`)
            .join('\n')}`
      )
      .join('\n\n');

    const projectsMd = selectedProjects
      .map(
        (p) =>
          `### ${p.title} (${p.category})\n*Stack: ${p.stack.join(', ')}*\n- ${p.summary}${
            p.liveUrl ? `\n- Live: ${p.liveUrl}` : ''
          }`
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

## Technologies
${techMd}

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
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/75 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="modal-surface-in w-full max-w-4xl max-h-[92svh] sm:max-h-[90vh] flex flex-col bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-t-[6px] sm:rounded-[6px] shadow-2xl overflow-hidden"
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] shrink-0">
          <div className="editorial-label text-[var(--accent)] truncate">
            Resume · {personalInfo.name}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              ref={downloadButtonRef}
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="sm:hidden">{isDownloading ? '...' : 'PDF'}</span>
              <span className="hidden sm:inline">
                {isDownloading ? 'Generating...' : 'Download PDF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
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
              className="inline-flex items-center justify-center w-10 h-10 rounded-[4px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Document Body */}
        <div
          id="printable-resume"
          className="flex-1 overflow-y-auto p-5 sm:p-10 space-y-7 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
        >
          <div className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
            <h1
              id="resume-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]"
            >
              {personalInfo.name}
            </h1>
            <p className="text-sm sm:text-base font-medium text-[var(--accent)]">
              {personalInfo.roleTitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[var(--ink-muted)]">
              <span>{personalInfo.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{personalInfo.phone}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <EmailIcon className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                <span>{personalInfo.email}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                <span>{personalInfo.githubHandle}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[var(--accent)] transition-colors"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                <span>{personalInfo.linkedinHandle}</span>
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="editorial-label text-[var(--accent)]">Summary</h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {personalInfo.intro}
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="editorial-label text-[var(--accent)]">Technologies</h2>
            <div className="space-y-1.5 text-sm">
              {technologyGroups.map((group) => (
                <div key={group.id}>
                  <span className="font-medium text-[var(--ink-primary)]">{group.label}: </span>
                  <span className="text-[var(--ink-secondary)]">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="editorial-label text-[var(--accent)]">Experience</h2>
            {experienceData.map((exp) => (
              <div key={`${exp.role}-${exp.organization}`} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="font-semibold text-sm sm:text-base text-[var(--ink-primary)]">
                    {exp.role} — <span className="text-[var(--accent)]">{exp.organization}</span>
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
            <h2 className="editorial-label text-[var(--accent)]">Selected Work</h2>
            {selectedProjects.map((project) => (
              <div key={project.id} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="font-semibold text-sm sm:text-base text-[var(--ink-primary)]">
                    {project.title}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)]">{project.category}</div>
                </div>
                <div className="font-mono text-xs text-[var(--ink-muted)]">
                  {project.stack.join(' · ')}
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-hairline)]">
            <div className="space-y-2.5">
              <h2 className="editorial-label text-[var(--accent)]">Education</h2>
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
              <h2 className="editorial-label text-[var(--accent)]">Certifications</h2>
              {certificationsData.map((cert) => (
                <div key={cert.title} className="text-xs sm:text-sm space-y-0.5">
                  <div className="font-semibold text-[var(--ink-primary)]">{cert.title}</div>
                  <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {cert.issuer} · {cert.issueDate} ·{' '}
                    {/^\d+$/.test(cert.credentialId)
                      ? `ID ${cert.credentialId}`
                      : cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
