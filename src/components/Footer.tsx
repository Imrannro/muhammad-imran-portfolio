import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { BrandMonogram } from './BrandMonogram';
import { SectionId, scrollToSection } from '../hooks/useActiveSection';

const footerNavLinks: { id: SectionId; label: string; href: string }[] = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'archive', label: 'Archive', href: '#archive' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'workflow', label: 'Process', href: '#workflow' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'background', label: 'Experience', href: '#background' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const externalLinks = [
  {
    label: 'Email',
    href: `mailto:${personalInfo.email}`,
    external: false,
  },
  {
    label: 'WhatsApp',
    href: personalInfo.whatsappUrl,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: personalInfo.linkedinUrl,
    external: true,
  },
  {
    label: 'GitHub',
    href: personalInfo.githubUrl,
    external: true,
  },
];

interface FooterProps {
  onNavigate?: (id: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleJump = (id: SectionId) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] pb-14 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Colophon Grid */}
        <div className="py-10 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Identity & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleJump('top');
              }}
              className="inline-flex items-center gap-3 min-h-[40px] group"
            >
              <BrandMonogram className="w-7 h-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-display text-base font-bold tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors">
                {personalInfo.name}
              </span>
            </a>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-sm">
              {personalInfo.roleTitle} building business software, web applications, and automated deployment pipelines.
            </p>

            <div className="font-mono text-xs text-[var(--ink-muted)] space-y-1">
              <div>
                {personalInfo.location} · {personalInfo.workMode}
              </div>
              <div className="text-[var(--accent-lime)]">{personalInfo.availability}</div>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Sections
            </div>
            <nav
              aria-label="Footer Section Navigation"
              className="grid grid-cols-2 sm:grid-cols-1 gap-y-1.5 gap-x-4"
            >
              {footerNavLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleJump(link.id);
                  }}
                  className="inline-flex items-center min-h-[44px] sm:min-h-[36px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* External Channels */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              Connect
            </div>
            <ul className="space-y-1">
              {externalLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={() => handleJump('top')}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Restrained Copyright Strip */}
        <div className="py-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-[var(--ink-muted)]">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center min-h-[44px] sm:min-h-0 hover:text-[var(--ink-primary)] transition-colors"
          >
            {personalInfo.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
