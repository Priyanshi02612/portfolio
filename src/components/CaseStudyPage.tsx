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
import { HandUnderline } from './EditorialDoodles';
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
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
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
      className="pt-10 pb-20 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-yellow/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            <ArrowLeft size={16} />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-royal px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-royal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <span>Live Demo</span>
                <ExternalLink size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>

        {/* Hero Header */}
        <header className="rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-ink/20 bg-lavender px-3.5 py-1 text-xs font-bold text-royal">
              Project #{project.number} · {project.categoryLabel}
            </span>
            <span className="rounded-full border border-ink/15 bg-cream px-3 py-1 text-xs font-semibold text-ink-muted">
              {project.projectType}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-royal sm:text-5xl">
            <span className="relative inline-block">
              {project.title}
              <HandUnderline
                className="mt-1 h-3 w-full"
                color="#FF6B61"
                variant="wave"
              />
            </span>
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed font-medium text-ink/85 sm:text-lg">
            {caseStudy.overview}
          </p>

          <div className="mt-6 grid gap-4 border-t border-ink/12 pt-6 sm:grid-cols-3">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
                My Role
              </div>
              <div className="mt-1 font-display text-sm font-bold text-ink sm:text-base">
                {project.role}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
                Category
              </div>
              <div className="mt-1 font-display text-sm font-bold text-ink sm:text-base">
                {project.categoryLabel}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
                Primary Stack
              </div>
              <div className="mt-1 text-xs font-bold text-royal sm:text-sm">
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
          <div className="rounded-[2rem] border-2 border-ink bg-lavender/45 p-6 sticker-shadow sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 bg-paper text-ink">
              <Compass size={19} />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div className="rounded-[2rem] border-2 border-ink bg-lime/45 p-6 sticker-shadow sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 bg-paper text-royal">
              <Sparkles size={19} />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-ink">
              Proposed Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
              {caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* MadChef Dedicated Payment & Cron Architecture Callout */}
        {isMadChef && (
          <section className="mt-8 rounded-[2rem] border-2 border-ink bg-yellow/35 p-6 sticker-shadow sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/20 bg-paper text-royal">
                  <CreditCard size={19} />
                </div>
                <div>
                  <span className="font-hand text-lg font-bold text-coral">
                    Production Payment Architecture
                  </span>
                  <h2 className="font-display text-xl font-bold text-ink">
                    Stripe Payment Processing &amp; Automated Cron Workflows
                  </h2>
                </div>
              </div>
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
                  className="rounded-2xl border border-ink/15 bg-paper p-4"
                >
                  <span className="font-hand text-lg font-bold text-royal">
                    {block.step}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-ink">
                    {block.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Key Features & Technical Implementation */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
              <Layers size={19} className="text-royal" />
              <span>Key Features</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-royal"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
              <Code2 size={19} className="text-coral" />
              <span>Technical Implementation</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.technicalImplementation.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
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
          <div className="rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
              <Wrench size={19} className="text-royal" />
              <span>My Specific Contributions</span>
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudy.specificContributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-royal"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border-2 border-ink bg-lavender/45 p-6 sticker-shadow sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink">
              Technology Stack
            </h2>
            <p className="mt-2 text-xs text-ink-muted">
              Core languages, frameworks, databases, and integrations used.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-xs font-bold text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="mt-8 rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-8">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
            <ShieldAlert size={19} className="text-coral" />
            <span>Challenges &amp; Solutions</span>
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {caseStudy.challengesAndSolutions.map((pair, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-ink/15 bg-cream p-5"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-coral">
                  Challenge
                </div>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-ink">
                  {pair.challenge}
                </p>
                <div className="mt-4 text-[11px] font-extrabold uppercase tracking-wider text-royal">
                  Solution
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {pair.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Learnings */}
        <section className="mt-8 rounded-[2rem] border-2 border-ink bg-paper p-6 sticker-shadow sm:p-8">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
            <Lightbulb size={19} className="text-royal" />
            <span>Key Learnings</span>
          </h2>
          <ul className="mt-4 space-y-2.5">
            {caseStudy.learnings.map((learning) => (
              <li
                key={learning}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted sm:text-base"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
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
              className="flex flex-col items-start rounded-2xl border-2 border-ink bg-paper p-5 text-left sticker-shadow transition-all hover:-translate-y-0.5 hover:bg-lavender/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-muted">
                <ArrowLeft size={14} />
                Previous Case Study
              </span>
              <span className="mt-2 font-display text-lg font-bold text-ink">
                #{prevProject.number} — {prevProject.title}
              </span>
              <span className="mt-0.5 text-xs text-ink-muted">
                {prevProject.categoryLabel}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="flex flex-col items-end rounded-2xl border-2 border-ink bg-paper p-5 text-right sticker-shadow transition-all hover:-translate-y-0.5 hover:bg-yellow/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-royal">
                Next Case Study
                <ArrowRight size={14} />
              </span>
              <span className="mt-2 font-display text-lg font-bold text-ink">
                #{nextProject.number} — {nextProject.title}
              </span>
              <span className="mt-0.5 text-xs text-ink-muted">
                {nextProject.categoryLabel}
              </span>
            </button>
          )}
        </nav>
      </div>
    </motion.article>
  );
}
