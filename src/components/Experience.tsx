import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { experienceData, educationData, certificationsData } from '../data/portfolioData';
import { SectionIntro, InlineSpecList, ScrollReveal } from './ui/DesignPrimitives';

export const Experience: React.FC = () => {
  return (
    <section
      id="background"
      className="py-14 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t border-[var(--border-hairline)]"
    >
      <SectionIntro
        index="04.B"
        label="Experience & Credentials"
        title="Work experience, education, and certifications"
        description="Remote software development and DevOps experience backed by a Software Engineering degree from NUML and completed industry certifications."
      />

      <ScrollReveal>
        <div className="space-y-10 sm:space-y-16 lg:space-y-20">
          {/* Part 1: Architectural Experience Timeline */}
          <div className="space-y-5 sm:space-y-6">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[var(--border-hairline)]">
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                Experience Timeline
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                {experienceData.length} engagements
              </span>
            </div>

            <div className="relative md:pl-8">
              {/* Continuous Architectural Spine */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-2 top-2 bottom-2 w-px bg-[var(--border-hairline)]"
              />

              <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
                {experienceData.map((exp, idx) => (
                  <article
                    key={`${exp.role}-${exp.organization}`}
                    className="relative py-6 sm:py-8 first:pt-3 sm:first:pt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-10 items-start"
                  >
                    {/* Geometric Node Marker on Spine */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute -left-[29px] top-6 w-2.5 h-2.5 border ${
                        idx === 0
                          ? 'bg-[var(--accent-lime)] border-[var(--accent-lime)]'
                          : 'bg-[var(--bg-canvas)] border-[var(--border-strong)]'
                      }`}
                    />

                    {/* Left 4 Cols: Organization, Engagement Context & Scope */}
                    <div className="lg:col-span-4 space-y-1">
                      <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                        <span className="text-[var(--accent-lime)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{exp.period}</span>
                      </div>

                      <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                        {exp.organization}
                      </div>

                      <div className="text-xs sm:text-sm text-[var(--ink-muted)]">
                        {exp.location} · {exp.type}
                      </div>
                    </div>

                    {/* Right 8 Cols: Role, Narrative & Verified Scope */}
                    <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--accent-lime)]">
                          {exp.role}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[var(--ink-primary)] leading-[1.65]">
                          {exp.narrative}
                        </p>
                      </div>

                      <ul className="space-y-2 text-[13px] sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {exp.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 bg-[var(--border-strong)] shrink-0 mt-2"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <InlineSpecList items={exp.stack} className="pt-1" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Part 2: Education Monograph & Verified Certification Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
            {/* Education Presentation (6 Cols) */}
            <div className="lg:col-span-6 studio-surface p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-center justify-between gap-3 pb-3.5 sm:pb-4 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--ink-muted)]">
                    <GraduationCap
                      className="w-4 h-4 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    <span>Academic Foundation</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">Education</span>
                </div>

                <div className="divide-y divide-[var(--border-hairline)]">
                  {educationData.map((edu, idx) => (
                    <div key={edu.degree} className="py-4 sm:py-5 first:pt-0 last:pb-0 space-y-1.5 sm:space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3
                          className={`font-display font-bold text-[var(--ink-primary)] ${
                            idx === 0 ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'
                          }`}
                        >
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--ink-secondary)]">{edu.institution}</p>

                      {edu.standing && (
                        <p className="font-mono text-xs text-[var(--accent-lime)] tabular-nums">
                          {edu.standing}
                        </p>
                      )}

                      <p className="font-mono text-[11px] text-[var(--ink-muted)] pt-1 leading-relaxed">
                        {edu.coursework.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Certification Showcase (6 Cols) */}
            <div className="lg:col-span-6 studio-surface p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--ink-muted)]">
                    <Award
                      className="w-4 h-4 text-[var(--accent-lime)]"
                      aria-hidden="true"
                    />
                    <span>Verified Credentials</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
                    {certificationsData.length} issued
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-hairline)]">
                  {certificationsData.map((cert) => (
                    <div key={cert.title} className="py-5 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)]">
                          {cert.title}
                        </h3>
                        <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums shrink-0">
                          {cert.issueDate}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tabular-nums">
                        <span className="text-[var(--ink-secondary)]">{cert.issuer}</span>
                        <span aria-hidden="true" className="text-[var(--border-strong)]">
                          ·
                        </span>
                        <span className="text-[var(--accent-lime)]">
                          Credential: {cert.credentialId}
                        </span>
                      </div>

                      <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                        {cert.topics.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
