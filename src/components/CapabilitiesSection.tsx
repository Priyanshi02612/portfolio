import { motion } from 'motion/react';
import {
  CreditCard,
  Database,
  Layers,
  Monitor,
  Server,
  Webhook,
} from 'lucide-react';
import { CAPABILITIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CAPABILITY_ICONS: Record<string, typeof Monitor> = {
  'frontend-dev': Monitor,
  'backend-dev': Server,
  'api-dev': Webhook,
  'database-mgmt': Database,
  'payment-integration': CreditCard,
  'fullstack-solutions': Layers,
};

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="05 / WHAT I DO"
          title="End-to-End Development."
          description="Practical software engineering capabilities spanning UI architecture, server-side logic, APIs, databases, and Stripe payment pipelines."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, index) => {
            const Icon = CAPABILITY_ICONS[cap.id] || Layers;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/45 sm:p-7"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-200 group-hover:scale-105">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-text">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {cap.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
