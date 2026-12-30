import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase, Code2, FolderCheck } from 'lucide-react';
import {
  ABOUT_CONTENT,
  CHARACTER_ASSETS,
  CURRENT_COLLABORATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

export function AboutSection() {
  const [charError, setCharError] = useState(false);

  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  const stats = [
    {
      label: 'Years of Experience',
      value: PROFILE.experienceYears,
      icon: Briefcase,
    },
    {
      label: 'Verified Projects Completed',
      value: `${PROJECTS.length}`,
      icon: FolderCheck,
    },
    {
      label: 'Technical Skills',
      value: `${totalSkills}`,
      icon: Code2,
    },
  ];

  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Vertical Oval Cyan Gradient Frame + Dotted Orbital Rings */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto flex w-full max-w-[340px] items-center justify-center py-4 lg:col-span-5 lg:max-w-[380px]"
          >
            {/* Outer Dotted Orbital Ring */}
            <div
              className="animate-spin-slow pointer-events-none absolute -inset-2 rounded-[48%] border-2 border-dotted border-cyan/45"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-2 rounded-[48%] border border-cyan/30"
              aria-hidden="true"
            />

            {/* Double Glowing Cyan Oval Frame */}
            <div className="relative w-full rounded-[48%] border-2 border-cyan bg-surface p-2.5 cyan-frame-glow">
              <div className="gradient-cyan-blue relative aspect-[3/3.8] w-full overflow-hidden rounded-[46%] border-2 border-white/70 dark:border-cyan/40">
                {!charError ? (
                  <img
                    src={CHARACTER_ASSETS.about}
                    alt="Priyanshi Kalsariya — 3D Full-Stack Developer full-body character in turquoise jacket"
                    loading="lazy"
                    onError={() => setCharError(true)}
                    className="h-full w-full object-contain object-bottom pt-4"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-white">
                    <span className="font-display text-4xl font-extrabold">
                      PK.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Heading + Bio + Verified Stats + Hire Me CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl lg:text-[2.65rem]">
              About{' '}
              <span className="relative inline-block text-gradient-cyan">
                Me
                <span
                  className="gradient-cyan-blue absolute -bottom-1 left-0 h-1 w-full rounded-full"
                  aria-hidden="true"
                />
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary sm:text-[17px]">
              <p>{ABOUT_CONTENT.paragraph1}</p>
              <p>
                {ABOUT_CONTENT.paragraph2.split(CURRENT_COLLABORATION.company).map(
                  (part, idx, arr) =>
                    idx < arr.length - 1 ? (
                      <span key={idx}>
                        {part}
                        <a
                          href={CURRENT_COLLABORATION.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-cyan hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
                        >
                          {CURRENT_COLLABORATION.company}
                        </a>
                      </span>
                    ) : (
                      part
                    ),
                )}
              </p>
            </div>

            {/* Verified Statistics */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="soft-card rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 hover:border-cyan"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/12 text-cyan">
                      <Icon size={18} />
                    </div>
                    <div className="mt-3 font-display text-2xl font-extrabold text-gradient-cyan">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-text-secondary">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hire Me Outlined Pill Button */}
            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-cyan bg-surface px-7 py-3 text-sm font-bold text-cyan transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:text-[15px]"
              >
                <span>Hire Me</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
