import { motion } from 'motion/react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ResumeSection() {
  return (
    <section id="resume" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-card sm:p-10"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-soft/60 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-subtle px-3.5 py-1 text-xs font-semibold text-accent">
                <FileText size={13} />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
                Interested in My Professional Background?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                Explore my professional experience, technical skills and project
                contributions in more detail.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi-Kalsariya-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-subtle px-6 py-3.5 text-sm font-semibold text-text transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>View Resume</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
