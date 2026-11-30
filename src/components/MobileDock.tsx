import React from 'react';
import { Briefcase, Layers, User, Mail } from 'lucide-react';
import { SectionId, scrollToSection } from '../hooks/useActiveSection';

interface MobileDockProps {
  activeSection: SectionId;
  onNavigate?: (id: SectionId) => void;
}

const dockItems: {
  id: SectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchIds: SectionId[];
}[] = [
  { id: 'work', label: 'Work', icon: Briefcase, matchIds: ['work', 'archive'] },
  {
    id: 'capabilities',
    label: 'Stack',
    icon: Layers,
    matchIds: ['capabilities', 'workflow'],
  },
  { id: 'about', label: 'About', icon: User, matchIds: ['about', 'background'] },
  { id: 'contact', label: 'Contact', icon: Mail, matchIds: ['contact'] },
];

export const MobileDock: React.FC<MobileDockProps> = ({ activeSection, onNavigate }) => {
  const handleSelect = (id: SectionId) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-hairline)] bg-[#070808]/97 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-11">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = item.matchIds.includes(activeSection);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={active ? 'location' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                active
                  ? 'text-[var(--accent-lime)]'
                  : 'text-[var(--ink-muted)] active:text-[var(--ink-primary)]'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-4 h-[2px] bg-[var(--accent-lime)]"
                />
              )}
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-[10px] leading-none tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
