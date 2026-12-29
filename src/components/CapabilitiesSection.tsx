import { motion } from 'motion/react';
import {
  ArrowRight,
  Database,
  Layout,
  Server,
  Workflow,
} from 'lucide-react';
import { CAPABILITIES } from '../data/portfolio';
import { DoodleAsterisk, HandUnderline } from './EditorialDoodles';

const CAPABILITY_ICONS: Record<string, typeof Layout> = {
  'frontend-dev': Layout,
  'backend-dev': Server,
  'database-mgmt': Database,
  'api-integrations': Workflow,
};

export function CapabilitiesSection() {
  return (
    <section
      id="services"
      className="border-t border-ink/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-hand text-2xl font-bold text-coral">
              capabilities &amp; craft
            </span>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-royal sm:text-5xl">
              <span className="relative inline-block">
                What I Do
                <HandUnderline
                  className="mt-1.5 h-3.5 w-full"
                  color="#C5E65B"
                  variant="arc"
                />
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 text-sm font-medium text-ink-muted">
            <DoodleAsterisk className="h-5 w-5 shrink-0" color="#1746D1" />
            <span>End-to-end engineering from pixel to production</span>
          </div>
        </div>

        {/* 4 White Service Cards with Pastel Icon Backgrounds */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap, index) => {
            const Icon = CAPABILITY_ICONS[cap.id] || Layout;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="editorial-card group flex flex-col justify-between rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-ink/30"
              >
                <div>
                  <div
                    className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink/85 text-ink transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
                    style={{ backgroundColor: cap.pastelColor }}
                  >
                    <Icon size={24} strokeWidth={2.1} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-ink">
                    {cap.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="font-hand text-lg font-bold text-royal">
                    0{index + 1}
                  </span>
                  <a
                    href="#work"
                    aria-label={`Explore projects related to ${cap.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 bg-cream text-ink transition-all duration-200 group-hover:border-royal group-hover:bg-royal group-hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
