import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { selectedProjects, publicRepositories, personalInfo } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { GitHubIcon } from './ui/SocialIcons';
import { Reveal } from './ui/Reveal';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  indexNumber: number;
  priority?: boolean;
  wideHorizontal?: boolean;
  onSelect: (project: ProjectItem) => void;
  onFocusIndex: (index: number) => void;
}

const ProjectShowcaseCard: React.FC<ProjectShowcaseCardProps> = ({
  project,
  indexNumber,
  priority = false,
  wideHorizontal = false,
  onSelect,
  onFocusIndex,
}) => {
  const [failed, setFailed] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const pendingCoords = useRef<{ x: number; y: number; nx: number; ny: number } | null>(null);
  const indexLabel = `0${indexNumber}`;

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return;
      const node = cardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = Math.max(-1, Math.min(1, (x / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (y / rect.height - 0.5) * 2));

      pendingCoords.current = { x, y, nx, ny };

      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = 0;
          const coords = pendingCoords.current;
          const target = cardRef.current;
          if (!coords || !target) return;

          const maxTiltX = wideHorizontal ? 1.6 : 2.2;
          const maxTiltY = wideHorizontal ? 1.8 : 2.4;
          const tiltX = (-coords.ny * maxTiltX).toFixed(3);
          const tiltY = (coords.nx * maxTiltY).toFixed(3);

          target.style.setProperty('--spot-x', `${coords.x}px`);
          target.style.setProperty('--spot-y', `${coords.y}px`);
          target.style.setProperty('--tilt-x', `${tiltX}deg`);
          target.style.setProperty('--tilt-y', `${tiltY}deg`);
          target.style.setProperty('--parallax-x', coords.nx.toFixed(3));
          target.style.setProperty('--parallax-y', coords.ny.toFixed(3));
          target.setAttribute('data-spot-active', 'true');
        });
      }
    },
    [wideHorizontal]
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    pendingCoords.current = null;
    const target = cardRef.current;
    if (!target) return;
    target.removeAttribute('data-spot-active');
    target.style.setProperty('--tilt-x', '0deg');
    target.style.setProperty('--tilt-y', '0deg');
    target.style.setProperty('--parallax-x', '0');
    target.style.setProperty('--parallax-y', '0');
  }, []);

  if (wideHorizontal) {
    return (
      <article
        ref={cardRef}
        onMouseEnter={() => onFocusIndex(indexNumber)}
        onFocus={() => onFocusIndex(indexNumber)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="project-card group rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title} project details`}
          className="lg:col-span-7 relative z-10 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] w-full overflow-hidden bg-[#141712] text-left cursor-pointer"
        >
          {failed ? (
            <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center">
              <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {project.title}
              </span>
              <span className="editorial-label mt-1.5">{project.category}</span>
            </div>
          ) : (
            <picture>
              <source srcSet={project.imageWebp} type="image/webp" />
              <img
                src={project.imageSrc}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="project-card-media-parallax w-full h-full object-cover object-top"
              />
            </picture>
          )}
        </button>

        <div className="relative z-10 lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)]">
          <div className="space-y-3">
            <div className="editorial-label flex items-center gap-2">
              <span className="text-[var(--accent)] tabular-nums">{indexLabel}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--ink-muted)]">{project.category}</span>
            </div>
            <h3 className="font-display text-xl sm:text-[1.65rem] font-bold tracking-[-0.02em] leading-[1.15] text-[var(--ink-primary)]">
              {project.title}
            </h3>
            <p className="text-[14.5px] sm:text-[15px] text-[var(--ink-secondary)] leading-[1.65]">
              {project.summary}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-[11.5px] text-[var(--ink-muted)]">
              {project.stack.join(' · ')}
            </p>

            <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/live editorial-link py-1 min-h-[40px] text-[13.5px] font-medium text-[var(--ink-primary)] whitespace-nowrap"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="py-1 min-h-[40px] text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Details
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Open ${project.title} case notes`}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[var(--ink-primary)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors duration-200 cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Cursor-tracking spotlight & 1px border glint */}
        <div aria-hidden="true" className="project-card-spotlight z-20" />
        <div aria-hidden="true" className="project-card-border-glow z-20" />
      </article>
    );
  }

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => onFocusIndex(indexNumber)}
      onFocus={() => onFocusIndex(indexNumber)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="project-card group h-full flex flex-col rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Unobstructed Real Project Screenshot with Aligned Desktop Row Height */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} project details`}
        className="relative z-10 aspect-[16/10] lg:aspect-auto lg:h-[330px] xl:h-[365px] w-full overflow-hidden bg-[#141712] text-left cursor-pointer block shrink-0"
      >
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {project.title}
            </span>
            <span className="editorial-label mt-1.5">{project.category}</span>
          </div>
        ) : (
          <picture>
            <source srcSet={project.imageWebp} type="image/webp" />
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="project-card-media-parallax w-full h-full object-cover object-top"
            />
          </picture>
        )}
      </button>

      {/* Dark Obsidian Editorial Metadata Deck */}
      <div className="relative z-10 flex-1 p-5 sm:p-6 border-t border-[var(--border-hairline)] flex flex-col justify-between gap-5">
        <div className="space-y-2">
          <div className="editorial-label flex items-center gap-2">
            <span className="text-[var(--accent)] tabular-nums">{indexLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--ink-muted)] truncate">{project.category}</span>
          </div>
          <h3 className="font-display text-lg sm:text-[1.35rem] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--ink-primary)]">
            {project.title}
          </h3>
          <p className="text-[14px] sm:text-[14.5px] text-[var(--ink-secondary)] leading-[1.6]">
            {project.summary}
          </p>
        </div>

        <div className="space-y-3.5">
          <p className="font-mono text-[11.5px] text-[var(--ink-muted)]">
            {project.stack.join(' · ')}
          </p>

          <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/live editorial-link py-1 min-h-[40px] text-[13.5px] font-medium text-[var(--ink-primary)] whitespace-nowrap"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="py-1 min-h-[40px] text-[13px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer whitespace-nowrap"
              >
                Notes
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`Open ${project.title} project notes`}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-[var(--ink-primary)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] transition-colors duration-200 cursor-pointer shrink-0"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Cursor-tracking spotlight & 1px border glint */}
      <div aria-hidden="true" className="project-card-spotlight z-20" />
      <div aria-hidden="true" className="project-card-border-glow z-20" />
    </article>
  );
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [p1, p2, p3, p4, p5] = selectedProjects;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-[1240px] mx-auto space-y-12 sm:space-y-16">
        {/* Bold Split Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
          <div className="md:col-span-7 space-y-3">
            <h2
              id="work-heading"
              className="font-display text-[clamp(2rem,4.6vw,3.35rem)] font-extrabold uppercase tracking-[-0.03em] leading-[0.96]"
            >
              <span className="block text-[var(--ink-primary)]">Selected</span>
              <span className="block text-[var(--accent)]">Projects</span>
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-[var(--ink-secondary)] leading-[1.6] max-w-[42ch]">
              Real projects. Real solutions. Built with modern technologies.
            </p>
          </div>

          <div className="md:col-span-5 flex items-center md:justify-end gap-4">
            <span
              aria-hidden="true"
              className="h-[2px] w-12 bg-[var(--accent)]"
            />
            <span className="font-mono text-[13px] tabular-nums tracking-[0.14em] text-[var(--ink-primary)]">
              0{activeIndex}{' '}
              <span className="text-[var(--ink-muted)]">/ 0{selectedProjects.length}</span>
            </span>
          </div>
        </div>

        {/* Row 1: Asymmetric 7 / 5 Showcase Spread */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {p1 && (
              <div className="lg:col-span-7">
                <ProjectShowcaseCard
                  project={p1}
                  indexNumber={1}
                  priority
                  onSelect={onSelectProject}
                  onFocusIndex={setActiveIndex}
                />
              </div>
            )}
            {p2 && (
              <div className="lg:col-span-5">
                <ProjectShowcaseCard
                  project={p2}
                  indexNumber={2}
                  priority
                  onSelect={onSelectProject}
                  onFocusIndex={setActiveIndex}
                />
              </div>
            )}
          </div>
        </Reveal>

        {/* Row 2: Alternating Asymmetric 5 / 7 Spread */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {p3 && (
              <div className="lg:col-span-5">
                <ProjectShowcaseCard
                  project={p3}
                  indexNumber={3}
                  onSelect={onSelectProject}
                  onFocusIndex={setActiveIndex}
                />
              </div>
            )}
            {p4 && (
              <div className="lg:col-span-7">
                <ProjectShowcaseCard
                  project={p4}
                  indexNumber={4}
                  onSelect={onSelectProject}
                  onFocusIndex={setActiveIndex}
                />
              </div>
            )}
          </div>
        </Reveal>

        {/* Row 3: Full-Width Horizontal Editorial Feature */}
        {p5 && (
          <Reveal>
            <ProjectShowcaseCard
              project={p5}
              indexNumber={5}
              wideHorizontal
              onSelect={onSelectProject}
              onFocusIndex={setActiveIndex}
            />
          </Reveal>
        )}

        {/* Public Open-Source Repositories Ledger */}
        <Reveal>
          <div className="pt-10 sm:pt-14 border-t border-[var(--border-hairline)] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <p className="editorial-label text-[var(--accent)]">Open Source</p>
                <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  Public Repositories
                </h3>
              </div>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group editorial-link py-1 text-sm text-[var(--ink-secondary)] hover:text-[var(--accent)] w-fit"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>{personalInfo.githubHandle}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {publicRepositories.map((repo) => (
                <div
                  key={repo.id}
                  className="py-5 px-2 -mx-2 rounded-[4px] hover:bg-white/[0.025] transition-colors grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start md:items-center"
                >
                  <div className="md:col-span-4 space-y-1">
                    <h4 className="font-display text-[15.5px] font-bold text-[var(--ink-primary)]">
                      {repo.title}
                    </h4>
                    <p className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                      {repo.stack.join(' · ')}
                    </p>
                  </div>
                  <p className="md:col-span-6 text-[14px] text-[var(--ink-secondary)] leading-[1.6]">
                    {repo.summary}
                  </p>
                  <div className="md:col-span-2 flex md:justify-end items-center gap-5">
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 min-h-[40px] text-[13.5px] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        <span>Live</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group editorial-link py-1 min-h-[40px] text-[13.5px] font-medium text-[var(--ink-primary)] whitespace-nowrap"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
