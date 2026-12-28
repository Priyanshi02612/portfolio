import { motion } from 'motion/react';
import {
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  MapPin,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="01 / ABOUT ME"
          title="More Than Just Writing Code."
          description="Building dependable, scalable software across modern frontend interfaces, backend APIs, and production databases."
        />

        {/* Bento Grid */}
        <div className="grid gap-5 md:grid-cols-12">
          {/* Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-card md:col-span-7 sm:p-8"
          >
            <div>
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Compass size={20} />
              </div>
              <h3 className="font-display text-xl font-bold text-text sm:text-2xl">
                Professional Introduction
              </h3>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {ABOUT_CONTENT.intro}
              </p>
              <p className="mt-4 text-base leading-relaxed text-text-secondary">
                {ABOUT_CONTENT.philosophy}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
              <span className="rounded-lg bg-surface-subtle px-3 py-1.5 font-mono text-xs font-medium text-text">
                2.5+ Years Production Experience
              </span>
              <span className="rounded-lg bg-surface-subtle px-3 py-1.5 font-mono text-xs font-medium text-text">
                REST APIs &amp; Databases
              </span>
              <span className="rounded-lg bg-surface-subtle px-3 py-1.5 font-mono text-xs font-medium text-text">
                Clean Architecture
              </span>
            </div>
          </motion.div>

          {/* Technical Specialization & Experience Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-card md:col-span-5 sm:p-8"
          >
            <div>
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Code2 size={20} />
              </div>
              <h3 className="font-display text-xl font-bold text-text">
                Technical Specialization
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                {ABOUT_CONTENT.specialization}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-surface-subtle p-4">
              <div className="flex items-center gap-2.5">
                <Briefcase size={16} className="text-accent" />
                <span className="font-display text-sm font-bold text-text">
                  Professional Experience
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                Progressed from frontend internship at ProjectTree to Full-Stack
                Intern and Full-Stack Developer at FlexTeam shipping live SaaS
                and commerce applications.
              </p>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-border bg-surface p-7 shadow-card md:col-span-4"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <MapPin size={19} />
            </div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              Location
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-text">
              {PROFILE.location}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              Open to full-time software engineering opportunities, remote
              collaborations, and on-site engineering teams.
            </p>
          </motion.div>

          {/* Problem-Solving Mindset */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="rounded-3xl border border-border bg-surface p-7 shadow-card md:col-span-4"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Puzzle size={19} />
            </div>
            <h3 className="font-display text-lg font-bold text-text">
              Problem-Solving Mindset
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              {ABOUT_CONTENT.mindset}
            </p>
          </motion.div>

          {/* Continuous Learning */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="rounded-3xl border border-border bg-surface p-7 shadow-card md:col-span-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <BookOpen size={19} />
              </div>
              <Sparkles size={16} className="text-accent" />
            </div>
            <h3 className="font-display text-lg font-bold text-text">
              Continuous Learning
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
              Regularly exploring modern React/Next.js patterns, ORM tooling
              like Prisma, automated testing, and scalable backend design.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
