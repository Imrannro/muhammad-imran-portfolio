import React from 'react';
import { Mail } from 'lucide-react';
import { PORTFOLIO_SECTIONS, SectionId, scrollToSection } from '../hooks/useActiveSection';

interface SectionRailProps {
  activeSection: SectionId;
}

export const SectionRail: React.FC<SectionRailProps> = ({ activeSection }) => {
  return (
    <aside
      aria-label="Section quick navigation"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto"
    >
      <nav className="flex flex-col items-end gap-1.5" aria-label="Page sections">
        {PORTFOLIO_SECTIONS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              aria-current={active ? 'location' : undefined}
              className="group flex items-center gap-2.5 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-lime)] rounded-sm"
            >
              <span
                className={`font-mono text-[10px] tracking-wide transition-all duration-200 ${
                  active
                    ? 'opacity-100 translate-x-0 text-[var(--accent-lime)]'
                    : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[var(--ink-muted)]'
                }`}
              >
                {sec.label}
              </span>
              <span
                aria-hidden="true"
                className={`h-[1.5px] transition-all duration-200 ${
                  active
                    ? 'w-6 bg-[var(--accent-lime)]'
                    : 'w-3 bg-[var(--border-strong)] group-hover:w-5 group-hover:bg-[var(--ink-secondary)]'
                }`}
              />
            </button>
          );
        })}
      </nav>

      <div className="pt-3 mt-1 border-t border-[var(--border-hairline)]">
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          aria-label="Jump to contact form"
          title="Contact Muhammad Imran"
          className={`inline-flex items-center justify-center w-8 h-8 rounded-sm border transition-colors cursor-pointer ${
            activeSection === 'contact'
              ? 'border-[var(--accent-lime)] bg-[var(--accent-lime)] text-[var(--accent-lime-ink)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--ink-muted)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
