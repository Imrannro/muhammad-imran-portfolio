import React, { Suspense, lazy, useState, useEffect, useRef, useCallback } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { NavigationOverlay } from './components/NavigationOverlay';
import { MobileDock } from './components/MobileDock';
import { SectionRail } from './components/SectionRail';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { ProjectArchive } from './components/ProjectArchive';
import { Capabilities } from './components/Capabilities';
import { EngineeringWorkflow } from './components/EngineeringWorkflow';
import { AboutSection } from './components/AboutSection';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NotFoundPage } from './components/NotFoundPage';
import { ChapterTransition } from './components/ui/DesignPrimitives';
import { CustomCursor } from './components/ui/CustomCursor';
import { caseStudiesData } from './data/portfolioData';
import { CaseStudy } from './types';
import { SectionId, scrollToSection, useActiveSection } from './hooks/useActiveSection';

const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);

const isKnownHomeRoute = (pathname: string) => {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
};

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const activeSection = useActiveSection();
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  const isNotFound = !isKnownHomeRoute(pathname);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const syncFromLocation = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash;
      if (hash.startsWith('#case-study-')) {
        const id = hash.replace('#case-study-', '');
        const matched = caseStudiesData.find((s) => s.id === id) ?? null;
        setActiveStudy(matched);
      } else {
        setActiveStudy(null);
      }
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = useCallback(
    (targetId: SectionId = 'top') => {
      if (isNotFound) {
        const nextUrl = targetId === 'top' ? '/' : `/#${targetId}`;
        window.history.pushState({}, '', nextUrl);
        setPathname('/');
        window.setTimeout(() => {
          scrollToSection(targetId);
        }, 60);
        return;
      }
      scrollToSection(targetId);
    },
    [isNotFound]
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const openStudy = useCallback((study: CaseStudy) => {
    setActiveStudy(study);
    if (typeof window !== 'undefined') {
      const nextHash = `#case-study-${study.id}`;
      if (window.location.hash.startsWith('#case-study-')) {
        window.history.replaceState({}, '', nextHash);
      } else {
        window.history.pushState({}, '', nextHash);
      }
    }
  }, []);

  const closeStudy = useCallback(() => {
    setActiveStudy(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#case-study-')) {
      window.history.replaceState(
        {},
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  // Global keyboard shortcut: press 'M' outside inputs to toggle the full-screen menu
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key.toLowerCase() === 'm' && !resumeOpen && !activeStudy) {
        e.preventDefault();
        setMenuOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [resumeOpen, activeStudy]);

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-sm focus:bg-[var(--accent-lime)] focus:text-[var(--accent-lime-ink)] focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        menuTriggerRef={menuTriggerRef}
        onNavigate={handleNavigate}
      />

      <NavigationOverlay
        isOpen={menuOpen}
        activeSection={activeSection}
        onClose={closeMenu}
        onOpenResume={openResume}
        returnFocusRef={menuTriggerRef}
        onNavigate={handleNavigate}
      />

      {!isNotFound && <SectionRail activeSection={activeSection} />}

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {isNotFound ? (
          <NotFoundPage pathname={pathname} onReturnHome={handleNavigate} />
        ) : (
          <>
            <Hero onOpenResume={openResume} />
            <SelectedWork onSelectCaseStudy={openStudy} />
            <ProjectArchive />
            <ChapterTransition
              fromIndex="01"
              toIndex="02"
              caption="Architecture"
              leadPhrase="From live interfaces"
              accentPhrase="to the stack underneath."
            />
            <Capabilities />
            <EngineeringWorkflow />
            <ChapterTransition
              fromIndex="03"
              toIndex="04"
              caption="Practice"
              leadPhrase="Deployment habits"
              accentPhrase="shaped by real teams."
            />
            <AboutSection />
            <Experience />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {!isNotFound && !menuOpen && (
        <MobileDock activeSection={activeSection} onNavigate={handleNavigate} />
      )}

      <Suspense fallback={null}>
        <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
        <CaseStudyModal
          study={activeStudy}
          onClose={closeStudy}
          onSelectStudy={openStudy}
        />
      </Suspense>
      <CustomCursor />
      {typeof window !== 'undefined' &&
        (window.location.hostname.endsWith('.vercel.app') ||
          import.meta.env.VITE_ENABLE_VERCEL_ANALYTICS === 'true') && <Analytics />}
      </div>
    </LazyMotion>
  );
}
