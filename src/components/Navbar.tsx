import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { NAV_SECTIONS, SectionId } from '../hooks/useActiveSection';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#090A08]/92 backdrop-blur-md border-b border-[var(--border-hairline)]'
          : 'bg-[#090A08]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Signature Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {personalInfo.shortName}
          <span className="text-[var(--accent)]">.</span>
        </a>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`group relative py-1 text-[14px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--ink-primary)] font-medium'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[3px] h-[2px] transition-transform duration-200 origin-left ${
                    isActive
                      ? 'bg-[var(--accent)] scale-x-100'
                      : 'bg-white/30 scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Compact Toggle (Mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="group hidden md:inline-flex items-center justify-center gap-1.5 px-4 py-1.5 min-h-[38px] rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-[4px] text-[var(--ink-primary)] hover:bg-white/[0.06] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Obsidian Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-black/65 backdrop-blur-[2px]"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="md:hidden absolute inset-x-0 top-full border-b border-[var(--border-hairline)] bg-[#0D0F0B] px-5 py-5 shadow-2xl"
          >
            <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {NAV_SECTIONS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`py-3.5 min-h-[48px] flex items-center justify-between text-[15px] transition-colors ${
                      isActive
                        ? 'text-[var(--accent)] font-medium'
                        : 'text-[var(--ink-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full py-2.5 min-h-[44px] rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                >
                  View Resume
                </button>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
};
