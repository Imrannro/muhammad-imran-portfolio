import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { AboutSection } from './components/AboutSection';
import { Experience } from './components/Experience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NotFoundPage } from './components/NotFoundPage';
import { selectedProjects } from './data/portfolioData';
import { ProjectItem } from './types';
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
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const activeSection = useActiveSection();

  const isNotFound = !isKnownHomeRoute(pathname);

  useEffect(() => {
    const syncFromLocation = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash;
      if (hash.startsWith('#project-')) {
        const id = hash.replace('#project-', '');
        const matched = selectedProjects.find((p) => p.id === id) ?? null;
        setActiveProject(matched);
      } else {
        setActiveProject(null);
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

  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const openProject = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `#project-${project.id}`);
    }
  }, []);

  const closeProject = useCallback(() => {
    setActiveProject(null);
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#project-')) {
      window.history.replaceState(
        {},
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Subtle atmospheric film grain layer */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.032]"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[var(--accent)] focus:text-[var(--accent-ink)] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={openResume}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        {isNotFound ? (
          <NotFoundPage pathname={pathname} onReturnHome={handleNavigate} />
        ) : (
          <>
            <Hero onNavigate={handleNavigate} />
            <SelectedWork onSelectProject={openProject} />
            <AboutSection />
            <Experience />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <Suspense fallback={null}>
        <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
        <CaseStudyModal project={activeProject} onClose={closeProject} />
      </Suspense>

      {typeof window !== 'undefined' &&
        (window.location.hostname.endsWith('.vercel.app') ||
          import.meta.env.VITE_ENABLE_VERCEL_ANALYTICS === 'true') && <Analytics />}
    </div>
  );
}
