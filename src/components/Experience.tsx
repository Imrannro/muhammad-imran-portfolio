import React from 'react';
import { experienceData, educationData, certificationsData } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-10 border-t border-[var(--border-hairline)]"
    >
      <div className="max-w-[1240px] mx-auto space-y-16 sm:space-y-20">
        {/* Experience Timeline */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-4 space-y-2.5">
              <p className="editorial-label text-[var(--accent)]">03 / Experience</p>
              <h2
                id="experience-heading"
                className="font-display text-[clamp(1.65rem,2.6vw,2.45rem)] font-extrabold uppercase tracking-[-0.03em] leading-[0.98]"
              >
                <span className="block text-[var(--ink-primary)]">Work</span>
                <span className="block text-[var(--accent)]">History</span>
              </h2>
            </div>

            <div className="md:col-span-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {experienceData.map((item, idx) => (
                <article
                  key={`${item.organization}-${item.role}`}
                  className="py-7 sm:py-8 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-3 space-y-1">
                    <span className="font-mono text-[11px] text-[var(--accent)] tabular-nums block">
                      0{idx + 1}
                    </span>
                    <div className="font-mono text-[12px] text-[var(--ink-secondary)] tabular-nums">
                      {item.period}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      {item.location}
                    </div>
                  </div>

                  <div className="sm:col-span-9 space-y-4">
                    <div>
                      <h3 className="font-display text-[1.2rem] font-bold tracking-[-0.018em] text-[var(--ink-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-[14px] font-medium text-[var(--accent)] mt-0.5">
                        {item.organization}
                      </p>
                    </div>

                    <ul className="space-y-2 text-[14.5px] sm:text-[15px] text-[var(--ink-secondary)] leading-[1.66] max-w-[60ch] list-disc pl-4 marker:text-[var(--accent)]/60">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <p className="font-mono text-[11.5px] text-[var(--ink-muted)] pt-0.5">
                      {item.stack.join(' · ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Education & Certifications */}
        <Reveal>
          <div className="pt-14 sm:pt-16 border-t border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            <div className="md:col-span-4 space-y-2">
              <p className="editorial-label text-[var(--accent)]">Credentials</p>
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                Education &amp; Certifications
              </h3>
            </div>

            <div className="md:col-span-8 space-y-7">
              <div className="space-y-4">
                {educationData.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <h4 className="font-display text-[16.5px] font-bold text-[var(--ink-primary)]">
                        {edu.degree}
                      </h4>
                      <p className="text-[14.5px] text-[var(--ink-secondary)] mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="font-mono text-[12px] text-[var(--accent)] tabular-nums shrink-0">
                      {edu.period}
                      {edu.standing ? ` · ${edu.standing}` : ''}
                    </div>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                  >
                    <div className="text-[14.5px] font-medium text-[var(--ink-primary)]">
                      {cert.title}
                    </div>
                    <div className="font-mono text-[11.5px] text-[var(--ink-muted)] tabular-nums shrink-0">
                      {cert.issuer} · {cert.issueDate} ·{' '}
                      {/^\d+$/.test(cert.credentialId)
                        ? `ID ${cert.credentialId}`
                        : cert.credentialId}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
