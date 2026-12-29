import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE_TIMELINE,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { DoodleAsterisk, HandUnderline, SparkleStar } from './EditorialDoodles';

export function ExperienceEducationSkillsSection() {
  const [expandedId, setExpandedId] = useState<string>('flexteam-fullstack');

  return (
    <section
      id="experience-skills"
      className="relative overflow-hidden border-t border-ink/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-hand text-2xl font-bold text-coral">
              background &amp; toolkit
            </span>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-royal sm:text-5xl">
              <span className="relative inline-block">
                Experience, Education &amp; Skills
                <HandUnderline
                  className="mt-1.5 h-3.5 w-full"
                  color="#1746D1"
                  variant="wave"
                />
              </span>
            </h2>
          </div>

          <p className="font-hand text-xl font-semibold text-ink-muted -rotate-1">
            2.5+ years of shipping full-stack software
          </p>
        </div>

        {/* 3-Column Editorial Layout with Organic Pastel Background Shapes */}
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.85fr_1.05fr] lg:items-start lg:gap-7">
          {/* Column 1 — Experience Vertical Timeline */}
          <motion.div
            id="experience"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="scroll-mt-24 relative"
          >
            {/* Organic Lavender Pastel Shape Behind Column */}
            <div
              className="pointer-events-none absolute -top-3 -left-3 h-40 w-40 rounded-[48%_52%_62%_38%/45%_55%_45%_55%] bg-lavender/70"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 bg-lavender text-royal">
                    <Briefcase size={18} />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    Experience
                  </h3>
                </div>
                <DoodleAsterisk className="h-5 w-5" color="#FF6B61" />
              </div>

              {/* Vertical Timeline with Colorful Dots */}
              <div className="relative pl-6">
                <div
                  className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-ink/15"
                  aria-hidden="true"
                />

                <div className="space-y-6">
                  {EXPERIENCE_TIMELINE.map((exp) => {
                    const isOpen = expandedId === exp.id;
                    return (
                      <div key={exp.id} className="relative">
                        {/* Colorful Dot */}
                        <span
                          className="absolute top-1.5 -left-6 h-4 w-4 rounded-full border-2 border-ink"
                          style={{ backgroundColor: exp.dotColor }}
                          aria-hidden="true"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) =>
                              prev === exp.id ? '' : exp.id,
                            )
                          }
                          aria-expanded={isOpen}
                          className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal rounded-lg"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold text-ink-muted border border-ink/15">
                                <Calendar size={11} className="text-royal" />
                                {exp.period}
                              </span>
                              <h4 className="mt-2 font-display text-lg font-bold text-ink group-hover:text-royal transition-colors">
                                {exp.role}
                              </h4>
                              <p className="text-xs font-bold text-royal">
                                {exp.company} · {exp.employmentType}
                              </p>
                            </div>

                            <ChevronDown
                              size={16}
                              className={`mt-1 shrink-0 text-ink-muted transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-royal' : ''
                              }`}
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3">
                                {exp.responsibilities.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted"
                                  >
                                    <span
                                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Column 2 — Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="scroll-mt-24 relative"
          >
            {/* Organic Yellow/Lime Pastel Shape Behind Column */}
            <div
              className="pointer-events-none absolute -right-3 -bottom-4 h-44 w-44 rounded-[58%_42%_38%_62%/42%_58%_42%_58%] bg-lime/55"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border-2 border-ink bg-yellow/35 p-6 sticker-shadow sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 bg-yellow text-ink">
                    <GraduationCap size={19} />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-ink">
                    Education
                  </h3>
                </div>
                <SparkleStar className="h-6 w-6" color="#C5E65B" />
              </div>

              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-ink/15 bg-paper p-5"
                >
                  <span className="inline-block rounded-full border border-ink/15 bg-lime px-3 py-0.5 text-xs font-bold text-ink">
                    Class of {edu.graduationYear}
                  </span>

                  <h4 className="mt-3 font-display text-xl font-bold leading-snug text-ink">
                    {edu.degree}
                  </h4>

                  <p className="mt-2 text-sm font-semibold text-royal">
                    {edu.institution}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-ink/10 pt-3 text-xs font-medium text-ink-muted">
                    <div className="flex items-center gap-2">
                      <Calendar size={13} className="text-coral" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-royal" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-dashed border-ink/25 bg-cream/85 px-4 py-3">
                <Sparkles size={15} className="shrink-0 text-coral" />
                <p className="font-hand text-lg font-bold leading-snug text-ink">
                  Grounded in computer engineering, focused on real-world web systems.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Column 3 — Skills with Clean White Pill-Shaped Tags */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="scroll-mt-24 relative"
          >
            {/* Organic Lavender/Coral Pastel Shape Behind Column */}
            <div
              className="pointer-events-none absolute -top-4 right-2 h-36 w-48 rounded-[45%_55%_50%_50%/60%_40%_60%_40%] bg-lavender/80"
              aria-hidden="true"
            />

            <div className="relative rounded-[2rem] border-2 border-ink bg-[#EFEBF9] p-6 sticker-shadow sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-ink">
                  Skills
                </h3>
                <span className="font-hand text-xl font-bold text-royal -rotate-2">
                  daily stack
                </span>
              </div>

              <div className="space-y-5">
                {SKILL_CATEGORIES.map((category) => (
                  <div key={category.id}>
                    <div className="mb-2.5 flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-ink/50"
                        style={{ backgroundColor: category.accentColor }}
                        aria-hidden="true"
                      />
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-ink">
                        {category.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink/15 bg-paper px-3 py-1 text-xs font-semibold text-ink shadow-[0_2px_0_rgba(23,23,23,0.06)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-royal hover:text-royal"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
