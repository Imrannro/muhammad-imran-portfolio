import { useState, useEffect, useCallback } from 'react';

export type SectionId = 'top' | 'work' | 'about' | 'experience' | 'contact';

export const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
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
    if (scrollY < 120) {
      setActiveSection('top');
      return;
    }

    const docHeight = document.documentElement.scrollHeight;
    const viewportBottom = scrollY + window.innerHeight;
    if (docHeight - viewportBottom < 80) {
      setActiveSection('contact');
      return;
    }

    const probeOffset = Math.min(window.innerHeight * 0.35, 260);
    let current: SectionId = 'top';

    for (const sec of NAV_SECTIONS) {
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
