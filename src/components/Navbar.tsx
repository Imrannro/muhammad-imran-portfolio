import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { BrandMonogram } from './BrandMonogram';
import { personalInfo } from '../data/portfolioData';
import { SectionId, scrollToSection } from '../hooks/useActiveSection';

interface NavbarProps {
  activeSection: SectionId;
  menuOpen: boolean;
  onToggleMenu: () => void;
  menuTriggerRef: React.RefObject<HTMLButtonElement | null>;
  onNavigate?: (id: SectionId) => void;
}

const navLinks: { id: SectionId; label: string; href: string }[] = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'workflow', label: 'Process', href: '#workflow' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  menuOpen,
  onToggleMenu,
  menuTriggerRef,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      scrollToSection(id);
    }
  };

  const isNavItemActive = (linkId: SectionId) => {
    if (linkId === 'work' && activeSection === 'archive') return true;
    if (linkId === 'about' && activeSection === 'background') return true;
    return activeSection === linkId;
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled || menuOpen
          ? 'studio-glass border-b border-[var(--border-hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4 lg:gap-8 transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? 'h-[48px] md:h-16' : 'h-[50px] md:h-[74px]'
        }`}
      >
        {/* Zone 1: Geometric Monogram + Single-Line Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          aria-label={`${personalInfo.name} — Back to top`}
          className="group inline-flex items-center gap-2.5 sm:gap-3 min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)] rounded-sm"
        >
          <BrandMonogram className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors">
            {personalInfo.name}
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links with Active Indication */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary Navigation">
          {navLinks.map((link) => {
            const active = isNavItemActive(link.id);
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                aria-current={active ? 'location' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span>{link.label}</span>
                {active && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'navbar-active-indicator'}
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[var(--accent-lime)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Menu Overlay Toggle) */}
        <div className="flex items-center shrink-0">
          <button
            ref={menuTriggerRef}
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="navigation-overlay"
            aria-label={menuOpen ? 'Close full-screen navigation menu' : 'Open navigation menu'}
            className={`group inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-2 min-h-[44px] rounded-sm border text-xs font-mono uppercase tracking-wider font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              menuOpen
                ? 'border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]'
            }`}
          >
            <span className="relative flex flex-col justify-center gap-[5px] w-4 h-3" aria-hidden="true">
              <span
                className={`h-[1.5px] w-4 bg-current transition-transform duration-200 origin-center ${
                  menuOpen ? 'translate-y-[3.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[1.5px] bg-current transition-all duration-200 origin-center ${
                  menuOpen ? 'w-4 -translate-y-[3.25px] -rotate-45' : 'w-2.5 ml-auto group-hover:w-4'
                }`}
              />
            </span>
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Scroll-linked hairline reading progress bar (desktop only for peak mobile FPS) */}
      <motion.div
        aria-hidden="true"
        className="hidden md:block h-[1px] bg-[var(--accent-lime)] origin-left pointer-events-none"
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothProgress,
          opacity: isScrolled && !menuOpen ? 0.85 : 0,
        }}
      />
    </header>
  );
};
