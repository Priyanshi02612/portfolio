import { motion } from 'motion/react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Education
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
              Academic Foundation
            </h2>
          </div>
          <p className="text-sm text-text-secondary">
            Computer Engineering degree grounding software architecture and systems.
          </p>
        </div>

        <div className="grid gap-5">
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <GraduationCap size={23} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-text sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-text-secondary sm:text-base">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3 py-1.5 font-mono text-xs font-medium text-text-secondary">
                  <Calendar size={13} className="text-accent" />
                  {edu.period} (Class of {edu.graduationYear})
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-text-secondary">
                  <MapPin size={13} className="text-accent" />
                  {edu.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
