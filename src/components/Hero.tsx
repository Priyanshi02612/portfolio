import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  Briefcase,
  Code2,
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Server,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const HERO_HIGHLIGHTS = [
  { label: 'Experience', value: '2.5+ Years of Experience' },
  { label: 'Specialization', value: 'Full-Stack Development' },
  { label: 'Portfolio', value: 'Real-World Projects' },
  { label: 'Status', value: 'Open to Opportunities' },
];

export function Hero() {
  const [imageAvailable, setImageAvailable] = useState(
    Boolean(PROFILE.profileImageUrl),
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20"
    >
      {/* Subtle Geometric Grid Backdrop */}
      <div
        className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {/* Availability Indicator */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-text shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-ok opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-status-ok" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="font-display text-base font-semibold text-accent sm:text-lg">
              {PROFILE.heroGreeting}
            </p>

            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-text sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {PROFILE.heroHeadline}
            </h1>

            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-1.5 text-sm font-semibold text-text">
              <Code2 size={16} className="text-accent" />
              <span>{PROFILE.designation}</span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={17} />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi-Kalsariya-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-text transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-3">
              <span className="mr-1 font-mono text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                Connect
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Github size={18} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Priyanshi Kalsariya"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Frame + Floating Tech Icons + Experience Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Geometric Background Frame */}
            <div
              className="pointer-events-none absolute -inset-3 rounded-3xl border border-border/80 bg-accent-soft/35"
              aria-hidden="true"
            />

            {/* Floating Subtle Tech Badges (Desktop/Tablet) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-4 -right-3 z-20 hidden items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2 shadow-card sm:flex"
              aria-hidden="true"
            >
              <Layers size={15} className="text-accent" />
              <span className="font-mono text-[11px] font-semibold text-text">
                React · Next.js
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-1/2 -right-4 z-20 hidden items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2 shadow-card sm:flex"
              aria-hidden="true"
            >
              <Server size={15} className="text-accent" />
              <span className="font-mono text-[11px] font-semibold text-text">
                Node · NestJS
              </span>
            </motion.div>

            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-card">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-surface-subtle">
                {imageAvailable ? (
                  <img
                    src={PROFILE.profileImageUrl}
                    alt={`${PROFILE.name} — ${PROFILE.designation}`}
                    onError={() => setImageAvailable(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* Editorial Developer Monogram Portrait Frame */
                  <div className="flex h-full w-full flex-col justify-between bg-surface-subtle p-7 pb-10 sm:p-8 sm:pb-16">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-text-secondary">
                        <MapPin size={12} className="text-accent" />
                        {PROFILE.shortLocation}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                        <Database size={16} />
                      </span>
                    </div>

                    <div className="my-auto py-4">
                      <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl border border-border bg-surface shadow-sm sm:h-24 sm:w-24">
                        <span className="font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                          PK<span className="text-accent">.</span>
                        </span>
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-text">
                        {PROFILE.name}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-text-secondary">
                        {PROFILE.designation} · TypeScript &amp; REST APIs
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-text">
                          React · Next.js
                        </span>
                        <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-text">
                          Node · MySQL · MongoDB
                        </span>
                      </div>
                    </div>

                    <div className="h-4 sm:h-6" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>

            {/* Minimal Experience Badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 shadow-card sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-[265px]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Briefcase size={20} />
              </div>
              <div>
                <div className="font-display text-base font-bold text-text">
                  {PROFILE.experienceYears}
                </div>
                <div className="text-xs font-medium text-text-secondary">
                  Production Full-Stack Experience
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Professional Highlights Strip Below Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-14 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface p-4 shadow-card sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border lg:p-5"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="px-2 py-1 lg:px-5">
              <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-text-secondary">
                {item.label}
              </div>
              <div className="mt-1 font-display text-sm font-bold text-text sm:text-base">
                {item.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
