import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'flexteam-fullstack': true,
    'flexteam-intern': true,
    'projecttree-intern': false,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 / EXPERIENCE"
          title="My Professional Journey."
          description="Progression from frontend ReactJS intern to Full-Stack Intern and Full-Stack Developer shipping live production systems."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            className="absolute top-3 bottom-3 left-2.5 w-px bg-border sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((exp, index) => {
              const isExpanded = Boolean(expandedIds[exp.id]);
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute top-7 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full border-2 bg-bg sm:-left-[31px] ${
                      index === 0 ? 'border-accent' : 'border-border'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        index === 0 ? 'bg-accent' : 'bg-text-secondary/50'
                      }`}
                    />
                  </div>

                  <div className="rounded-3xl border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent/40 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                            <Briefcase size={12} />
                            {exp.employmentType}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-secondary">
                            <Calendar size={13} />
                            {exp.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-text sm:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-text-secondary sm:text-base">
                          {exp.company} · {exp.location}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-border bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>
                          {isExpanded ? 'Hide Details' : 'View Details'}
                        </span>
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {exp.summary}
                    </p>

                    {/* Technologies Used */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
                            <div>
                              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary">
                                Responsibilities
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {exp.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                                  >
                                    <CheckCircle2
                                      size={15}
                                      className="mt-1 shrink-0 text-accent"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-secondary">
                                Technical Contributions
                              </h4>
                              <ul className="mt-3 space-y-2.5">
                                {exp.contributions.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                                  >
                                    <Layers
                                      size={15}
                                      className="mt-1 shrink-0 text-accent"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {exp.achievements.length > 0 && (
                            <div className="mt-5 rounded-2xl border border-border bg-surface-subtle/70 p-4">
                              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                                <Award size={14} />
                                <span>Verified Outcomes</span>
                              </div>
                              <ul className="mt-2.5 space-y-1.5">
                                {exp.achievements.map((achievement) => (
                                  <li
                                    key={achievement}
                                    className="text-sm leading-relaxed text-text-secondary"
                                  >
                                    • {achievement}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.keyProjects.length > 0 && (
                            <div className="mt-5 rounded-2xl border border-border bg-surface-subtle p-5">
                              {exp.keyProjects.map((project) => (
                                <div key={project.title}>
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                                        Key Project
                                      </span>
                                      <h5 className="font-display text-lg font-bold text-text">
                                        {project.title}
                                      </h5>
                                    </div>
                                    <span className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary">
                                      {project.subtitle}
                                    </span>
                                  </div>
                                  <ul className="mt-3.5 grid gap-2 sm:grid-cols-2">
                                    {project.highlights.map((highlight) => (
                                      <li
                                        key={highlight}
                                        className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm"
                                      >
                                        <span
                                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                          aria-hidden="true"
                                        />
                                        <span>{highlight}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
