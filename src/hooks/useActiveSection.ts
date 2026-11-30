import { useState, useEffect, useCallback } from 'react';

export type SectionId =
  | 'top'
  | 'work'
  | 'archive'
  | 'capabilities'
  | 'workflow'
  | 'about'
  | 'background'
  | 'contact';

export interface NavSectionMeta {
  id: SectionId;
  index: string;
  label: string;
  description: string;
}

export const PORTFOLIO_SECTIONS: NavSectionMeta[] = [
  {
    id: 'top',
    index: '00',
    label: 'Overview',
    description: 'Introduction & dimensional centerpiece',
  },
  {
    id: 'work',
    index: '01',
    label: 'Work',
    description: 'Five verified production web deployments',
  },
  {
    id: 'archive',
    index: '01.B',
    label: 'Archive',
    description: 'Public repositories & secondary builds',
  },
  {
    id: 'capabilities',
    index: '02',
    label: 'Capabilities',
    description: 'Interactive technical ecosystem & stack',
  },
  {
    id: 'workflow',
    index: '03',
    label: 'Process',
    description: 'From domain modeling to container ops',
  },
  {
    id: 'about',
    index: '04',
    label: 'About',
    description: 'Personal profile & engineering philosophy',
  },
  {
    id: 'background',
    index: '04.B',
    label: 'Experience',
    description: 'Liberu, Syntho, NUML & verified credentials',
  },
  {
    id: 'contact',
    index: '05',
    label: 'Contact',
    description: 'Direct inquiry & availability channels',
  },
];

export const scrollToSection = (id: SectionId | string) => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (id === 'top') {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    return;
  }

  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }
};

export const useActiveSection = (): SectionId => {
  const [activeSection, setActiveSection] = useState<SectionId>('top');

  const evaluateScroll = useCallback(() => {
    const scrollY = window.scrollY;
    if (scrollY < 140) {
      setActiveSection('top');
      return;
    }

    const docHeight = document.documentElement.scrollHeight;
    const viewportBottom = scrollY + window.innerHeight;
    if (docHeight - viewportBottom < 80) {
      setActiveSection('contact');
      return;
    }

    const probeOffset = Math.min(window.innerHeight * 0.34, 280);
    let current: SectionId = 'top';

    for (const sec of PORTFOLIO_SECTIONS) {
      if (sec.id === 'top') continue;
      const el = document.getElementById(sec.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= probeOffset) {
        current = sec.id;
      }
    }

    setActiveSection(current);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        evaluateScroll();
      });
    };

    evaluateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [evaluateScroll]);

  return activeSection;
};
