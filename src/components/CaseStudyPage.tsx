import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  CreditCard,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

interface CaseStudyPageProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyPage({
  project,
  onBack,
  onSelectProject,
}: CaseStudyPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : null;

  const { caseStudy } = project;
  const isMadChef = project.id === 'madchef';

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Live Project</span>
                <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Hero Header */}
        <header className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
              Project {project.number} · {project.projectType}
            </span>
            <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-text-secondary">
              {project.subtitle}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {caseStudy.overview}
          </p>

          <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                My Role
              </div>
              <div className="mt-1 font-display text-sm font-bold text-text sm:text-base">
                {project.role}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                Project Type
              </div>
              <div className="mt-1 font-display text-sm font-bold text-text sm:text-base">
                {project.projectType}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                Primary Stack
              </div>
              <div className="mt-1 font-mono text-xs font-medium text-text sm:text-sm">
                {project.tech.slice(0, 4).join(' · ')}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ProjectPreviewFrame project={project} size="large" />
          </div>
        </header>

        {/* Problem & Proposed Solution */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-text">
              <Compass size={19} />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-text">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Sparkles size={19} />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-text">
              Proposed Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* MadChef Dedicated Payment & Cron Architecture Callout */}
        {isMadChef && (
          <section className="mt-8 rounded-3xl border border-accent/35 bg-surface p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <CreditCard size={19} />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Production Payment Architecture
                  </span>
                  <h2 className="font-display text-xl font-bold text-text">
                    Stripe Payment Processing &amp; Automated Cron Workflows
                  </h2>
                </div>
              </div>
              <span className="rounded-lg border border-border bg-surface-subtle px-3 py-1 font-mono text-xs text-text-secondary">
                Confidential Source Protected
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: '01',
                  title: 'Payment Intents & Commission',
                  desc: 'Configured Stripe Payment Intents alongside platform commission calculation logic.',
                },
                {
                  step: '02',
                  title: 'Weekly Automated Capture',
                  desc: 'Scheduled Cron Jobs to execute recurring weekly payment captures reliably.',
                },
                {
                  step: '03',
                  title: 'Failed Payment Retries',
                  desc: 'Automated retry Cron Jobs to recover failed charges without manual intervention.',
                },
                {
                  step: '04',
                  title: 'Webhooks, Prisma & Jest',
                  desc: 'Synchronized Stripe webhooks with MySQL via Prisma migrations and Jest tests.',
                },
              ].map((block) => (
                <div
                  key={block.step}
                  className="rounded-2xl border border-border bg-surface-subtle p-4"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    {block.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-text">
                    {block.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Features & Technical Implementation */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-text">
              <Layers size={19} className="text-accent" />
              <span>Key Features</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-text">
              <Code2 size={19} className="text-accent" />
              <span>Technical Implementation</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.technicalImplementation.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* My Specific Contributions & Full Technology Stack */}
        <section className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-text">
              <Wrench size={19} className="text-accent" />
              <span>My Specific Contributions</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.specificContributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-text">
              Technology Stack
            </h2>
            <p className="mt-2 text-xs text-text-secondary">
              Core languages, frameworks, databases, and integrations used.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-border bg-surface-subtle px-3 py-1.5 font-mono text-xs font-medium text-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-text">
            <ShieldAlert size={19} className="text-accent" />
            <span>Challenges &amp; Solutions</span>
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {caseStudy.challengesAndSolutions.map((pair, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-surface-subtle p-5"
              >
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                  Challenge
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-text">
                  {pair.challenge}
                </p>
                <div className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Solution
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {pair.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Learnings */}
        <section className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-text">
            <Lightbulb size={19} className="text-accent" />
            <span>Key Learnings</span>
          </h2>
          <ul className="mt-4 space-y-2.5">
            {caseStudy.learnings.map((learning) => (
              <li
                key={learning}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary sm:text-base"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next / Previous Case Study Navigation */}
        <nav
          aria-label="Case Study Navigation"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="flex flex-col items-start rounded-2xl border border-border bg-surface p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-text-secondary">
                <ArrowLeft size={14} />
                Previous Case Study
              </span>
              <span className="mt-2 font-display text-lg font-bold text-text">
                {prevProject.number} — {prevProject.title}
              </span>
              <span className="mt-0.5 text-xs text-text-secondary">
                {prevProject.subtitle}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="flex flex-col items-end rounded-2xl border border-border bg-surface p-5 text-right shadow-card transition-all hover:-translate-y-0.5 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                Next Case Study
                <ArrowRight size={14} />
              </span>
              <span className="mt-2 font-display text-lg font-bold text-text">
                {nextProject.number} — {nextProject.title}
              </span>
              <span className="mt-0.5 text-xs text-text-secondary">
                {nextProject.subtitle}
              </span>
            </button>
          )}
        </nav>
      </div>
    </motion.article>
  );
}
