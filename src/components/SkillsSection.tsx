import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, GitBranch, Layout, Server } from 'lucide-react';
import { CHARACTER_ASSETS, SKILL_CATEGORIES } from '../data/portfolio';
import { TechIcon } from './TechIcons';

const CATEGORY_ICONS: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: GitBranch,
};

const FLOATING_CODE_CHIPS = [
  { label: '<React />', top: '6%', left: '4%' },
  { label: '{ api: "REST" }', top: '12%', right: '4%' },
  { label: 'async () =>', bottom: '18%', left: '2%' },
  { label: 'SELECT *', bottom: '10%', right: '6%' },
];

export function SkillsSection() {
  const [charError, setCharError] = useState(false);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1 text-xs font-bold uppercase tracking-wider text-cyan shadow-xs">
            <Code2 size={13} />
            <span>Technical Stack</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-[2.65rem]">
            My <span className="text-gradient-cyan">Technical Skills</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            Modern frontend frameworks, scalable backend services, databases and
            cloud deployment tools used in production.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Categorized Technology Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {SKILL_CATEGORIES.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="soft-card rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-text">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {category.description}
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan/12 text-cyan">
                      <Icon size={18} />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <div key={item.name} className="group/tip relative">
                        <span
                          tabIndex={0}
                          aria-label={`${item.name}: ${item.tooltip}`}
                          className="inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-text transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                        >
                          <TechIcon name={item.name} size={15} />
                          <span>{item.name}</span>
                        </span>

                        {/* Interactive Technology Tooltip */}
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-text opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100"
                        >
                          {item.tooltip}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Side: Personalized 3D Character Working on Computer + Coding Symbols */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48 }}
            className="relative mx-auto flex w-full max-w-[400px] items-center justify-center py-6 lg:col-span-5 lg:max-w-none"
          >
            <div className="relative flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border-2 border-cyan bg-surface p-4 cyan-frame-glow">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#EDF8FC] to-[#CFEAF8] dark:from-[#18314A] dark:to-[#102133]">
                {!charError ? (
                  <img
                    src={CHARACTER_ASSETS.skills}
                    alt="Priyanshi Kalsariya — 3D character working on code at computer desk"
                    loading="lazy"
                    onError={() => setCharError(true)}
                    className="h-full w-full object-contain object-bottom pt-4"
                  />
                ) : (
                  <span className="font-display text-4xl font-extrabold text-gradient-cyan">
                    {'</>'}
                  </span>
                )}
              </div>
            </div>

            {/* Floating Coding Symbols */}
            {FLOATING_CODE_CHIPS.map((chip, idx) => (
              <motion.span
                key={chip.label}
                animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
                transition={{
                  duration: 3.8 + idx * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  top: chip.top,
                  bottom: chip.bottom,
                  left: chip.left,
                  right: chip.right,
                }}
                aria-hidden="true"
                className="soft-card absolute z-20 rounded-full border-cyan/35 px-3 py-1.5 font-mono text-xs font-bold text-cyan"
              >
                {chip.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
