import { motion } from 'motion/react';
import {
  Braces,
  Database,
  GitBranch,
  Layout,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  integrations: ShieldCheck,
  devops: GitBranch,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="04 / TECH STACK"
          title="The Tools Behind My Work."
          description="Core technologies, frameworks, databases, and workflow tools I use in production and full-stack software development."
        />

        {/* Balanced 2 + 3 Bento Grid on Desktop */}
        <div className="grid gap-5 md:grid-cols-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Braces;
            const spanClass =
              index < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-3xl border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent/45 sm:p-7 ${spanClass}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-text sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {category.description}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon size={19} />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-text transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent-soft/60 hover:text-accent sm:text-[13px]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
