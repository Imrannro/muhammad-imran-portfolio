import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionId } from '../hooks/useActiveSection';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-7 flex flex-row items-center justify-between gap-4 text-[12.5px] text-[var(--ink-muted)]">
        <p className="tabular-nums">
          © {year} {personalInfo.name}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('top')}
          className="group inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
};
