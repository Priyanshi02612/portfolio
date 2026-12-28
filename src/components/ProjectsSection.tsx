import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import type {
  ProjectCategory,
  ProjectItem,
  ProjectOriginType,
} from '../types/portfolio';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Professional',
  'Full-Stack',
  'Frontend & Extension',
];

const TYPE_BADGE_STYLES: Record<ProjectOriginType, string> = {
  'Professional Production':
    'border-accent/35 bg-accent-soft text-accent',
  'Full-Stack Project':
    'border-border bg-surface-subtle text-text',
  'Internship Project':
    'border-border bg-surface-subtle text-text-secondary',
};

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [hasFiltered, setHasFiltered] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const gridProjects = filteredProjects.filter((p) => !p.featured);

  const renderActions = (project: ProjectItem) => (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <button
        type="button"
        onClick={() => onOpenCaseStudy(project)}
        className="inline-flex items-center gap-2 rounded-xl bg-text px-4 py-2.5 text-xs font-semibold text-bg transition-colors hover:bg-accent-solid hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span>View Case Study</span>
        <ArrowRight size={14} />
      </button>

      <div className="flex items-center gap-2">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Live Demo</span>
            <ExternalLink size={13} />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3 py-2 text-xs font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 / SELECTED WORK"
          title="From Ideas to Real-World Solutions."
          description="Production platforms, browser extensions, and full-stack applications highlighting React, TypeScript, Next.js, NestJS, Prisma, MongoDB, MySQL, and Stripe."
          action={
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github size={16} />
              <span>GitHub Profile</span>
              <ArrowUpRight size={15} />
            </a>
          }
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setHasFiltered(true);
                  setActiveCategory(category);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? 'bg-accent-solid text-white shadow-xs'
                    : 'border border-border bg-surface text-text-secondary hover:border-accent/40 hover:text-text'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Alternating Editorial Featured Projects (01 - 04) */}
        {featuredProjects.length > 0 && (
          <div className="space-y-6">
            {featuredProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={hasFiltered ? { opacity: 1, y: 0 } : undefined}
                  whileInView={hasFiltered ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4 }}
                  className="group grid items-center gap-6 rounded-3xl border border-border bg-surface p-5 shadow-card transition-all duration-200 hover:border-accent/45 sm:p-7 lg:grid-cols-12 lg:gap-8"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectPreviewFrame project={project} size="large" />
                  </div>

                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-accent">
                            {project.number}
                          </span>
                          <span className="text-border">/</span>
                          <span className="text-xs font-semibold text-text-secondary">
                            {project.subtitle}
                          </span>
                        </div>

                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            TYPE_BADGE_STYLES[project.projectType]
                          }`}
                        >
                          {project.projectType}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-text transition-colors group-hover:text-accent sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {renderActions(project)}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Bento Grid Cards (05 - 08) */}
        {gridProjects.length > 0 && (
          <div
            className={`grid gap-6 md:grid-cols-2 ${
              featuredProjects.length > 0 ? 'mt-8' : ''
            }`}
          >
            {gridProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={hasFiltered ? { opacity: 1, y: 0 } : undefined}
                whileInView={hasFiltered ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/45 sm:p-6"
              >
                <div>
                  <ProjectPreviewFrame project={project} className="mb-5" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-accent">
                        {project.number}
                      </span>
                      <span className="text-border">/</span>
                      <span className="text-xs font-medium text-text-secondary">
                        {project.subtitle}
                      </span>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        TYPE_BADGE_STYLES[project.projectType]
                      }`}
                    >
                      {project.projectType}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-text transition-colors group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {renderActions(project)}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
