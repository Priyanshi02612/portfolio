import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem, ProjectPastelTheme } from '../types/portfolio';
import { HandUnderline, SparkleStar } from './EditorialDoodles';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

const PASTEL_THEME_CLASSES: Record<ProjectPastelTheme, string> = {
  lavender: 'bg-[#DCD6F5]',
  yellow: 'bg-[#F8DC65]',
  lime: 'bg-[#C5E65B]',
  coral: 'bg-[#FFD6D2]',
  sky: 'bg-[#D9ECFF]',
  mint: 'bg-[#D4F5E0]',
  peach: 'bg-[#FFE5CE]',
  butter: 'bg-[#FFF1B8]',
};

interface ProjectsSectionProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? PROJECTS
    : PROJECTS.filter((project) => project.featured);

  return (
    <section
      id="work"
      className="border-t border-ink/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading + Supporting Text */}
        <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-hand text-2xl font-bold text-coral">
              curated builds
            </span>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-royal sm:text-5xl lg:text-[3.4rem]">
              <span className="relative inline-block">
                Selected Work
                <HandUnderline
                  className="mt-1.5 h-3.5 w-full"
                  color="#FF6B61"
                  variant="double"
                />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed font-medium text-ink-muted sm:text-lg">
            A few things I&apos;ve built with curiosity, creativity and lots of
            coffee.
          </p>
        </div>

        {/* Project Cards Grid with Distinct Pastel Backgrounds */}
        <div className="grid gap-7 md:grid-cols-2">
          {visibleProjects.map((project, index) => {
            const bgClass = PASTEL_THEME_CLASSES[project.pastelTheme];
            const tiltClass =
              index % 2 === 0 ? 'hover:-rotate-[0.4deg]' : 'hover:rotate-[0.4deg]';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                className={`group relative flex flex-col justify-between rounded-[2rem] border-2 border-ink p-5 sticker-shadow transition-all duration-200 hover:-translate-y-1.5 sm:p-7 ${bgClass} ${tiltClass}`}
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-paper px-3 py-1 text-xs font-bold text-ink">
                      <span>{project.categoryLabel}</span>
                    </span>

                    <span className="font-hand text-xl font-bold text-ink/80">
                      #{project.number}
                    </span>
                  </div>

                  {/* Screenshot / Browser Preview */}
                  <ProjectPreviewFrame
                    project={project}
                    size="compact"
                    className="mb-5"
                  />

                  {/* Project Title & Description */}
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed font-medium text-ink/85 sm:text-[15px]">
                    {project.description}
                  </p>

                  {/* Optional Key Highlights (e.g. MadChef) */}
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-xs font-semibold text-ink/90"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Technology Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ink/15 bg-paper/90 px-2.5 py-1 text-xs font-semibold text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project)}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-4 py-2 text-xs font-bold text-paper transition-colors hover:bg-royal hover:border-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <span>View Case Study</span>
                    <ArrowRight size={14} />
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-paper px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-paper px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* See All Projects Button */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-7 py-3.5 text-sm font-bold text-ink sticker-shadow transition-all duration-200 hover:-translate-y-0.5 hover:bg-royal hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal sm:text-base"
          >
            <SparkleStar className="h-5 w-5" color="#F8DC65" />
            <span>
              {showAll
                ? 'Show Featured Projects'
                : `See All Projects (${PROJECTS.length})`}
            </span>
            {showAll ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
          </button>
          {!showAll && (
            <p className="font-hand text-lg font-semibold text-ink-muted">
              Includes PragatiDesk, ZeeCare, SwiftCart &amp; CashFlowCanvas
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
