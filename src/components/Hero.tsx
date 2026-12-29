import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  CurvedArrow,
  DoodleAsterisk,
  HandDrawnOval,
  SparkleStar,
  SquiggleLoop,
} from './EditorialDoodles';

export function Hero() {
  const [imageAvailable, setImageAvailable] = useState(
    Boolean(PROFILE.profileImageUrl),
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Typography & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
            className="relative lg:col-span-6"
          >
            {/* Floating Doodle Accents */}
            <motion.div
              animate={{ rotate: [0, 8, 0], y: [0, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-4 right-8 hidden sm:block"
              aria-hidden="true"
            >
              <SparkleStar className="h-8 w-8" color="#F8DC65" />
            </motion.div>

            {/* Hand-drawn Oval Badge: 2027 Edition */}
            <div className="relative inline-flex items-center justify-center px-5 py-2 -rotate-2">
              <HandDrawnOval
                className="pointer-events-none absolute inset-0 h-full w-full"
                color="#1746D1"
              />
              <span className="font-hand text-xl font-bold tracking-wide text-royal sm:text-2xl">
                {PROFILE.edition}
              </span>
            </div>

            {/* Oversized Royal Blue Serif Title: Port / folio. */}
            <div className="relative mt-4">
              <h1 className="font-display text-[4.15rem] font-extrabold leading-[0.86] tracking-[-0.035em] text-royal sm:text-[5.5rem] lg:text-[6.4rem] xl:text-[7.2rem]">
                <span className="block">Port</span>
                <span className="block">
                  folio<span className="text-coral">.</span>
                </span>
              </h1>

              {/* Coral Sticker: Full-Stack Developer */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ duration: 0.4, delay: 0.16 }}
                className="mt-3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-coral px-4 py-1.5 text-sm font-bold text-white sticker-shadow sm:absolute sm:top-[14%] sm:right-2 sm:mt-0 sm:px-5 sm:py-2 sm:text-base lg:top-[10%] lg:right-0"
              >
                <span>{PROFILE.designation}</span>
              </motion.div>

              {/* Handwritten annotation + arrow */}
              <div
                className="mt-3 hidden items-center gap-2 sm:inline-flex"
                aria-hidden="true"
              >
                <span className="font-hand text-xl font-semibold text-ink-muted -rotate-2">
                  {PROFILE.experienceYears} crafting web products
                </span>
                <CurvedArrow className="h-9 w-12 text-ink/70" />
              </div>
            </div>

            {/* Hero Description */}
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/85 sm:mt-7 sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-royal px-6 py-3.5 text-sm font-bold text-white sticker-shadow transition-all duration-200 hover:-translate-y-0.5 hover:bg-royal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:px-7 sm:text-[15px]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi-Kalsariya-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-6 py-3.5 text-sm font-bold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:px-7 sm:text-[15px]"
              >
                <Download size={16} />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Irregular Lavender Portrait Frame + Rotated Cream Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.1, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-[440px] lg:col-span-6 lg:max-w-[480px]"
          >
            {/* Decorative Floating Doodles Around Portrait */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-5 -left-2 z-20 sm:-left-5"
              aria-hidden="true"
            >
              <DoodleAsterisk className="h-9 w-9" color="#1746D1" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0], rotate: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-10 -right-2 z-20 sm:-right-5"
              aria-hidden="true"
            >
              <SparkleStar className="h-9 w-9" color="#C5E65B" />
            </motion.div>

            <div
              className="pointer-events-none absolute -top-3 right-12 z-20 hidden sm:block"
              aria-hidden="true"
            >
              <SquiggleLoop className="h-7 w-20" color="#FF6B61" />
            </div>

            {/* Organic Irregular Lavender Shape + Hand-drawn Blue Outline */}
            <div className="relative px-4 pt-3 pb-16 sm:px-6 sm:pb-14">
              {/* Irregular Lavender Backdrop */}
              <div
                className="relative mx-auto aspect-[4/4.4] w-full overflow-hidden bg-lavender shadow-[0_18px_40px_-20px_rgba(23,70,209,0.28)]"
                style={{
                  borderRadius: '44% 56% 49% 51% / 38% 42% 58% 62%',
                }}
              >
                {imageAvailable ? (
                  <img
                    src={PROFILE.profileImageUrl}
                    alt={`${PROFILE.name} — ${PROFILE.designation}`}
                    onError={() => setImageAvailable(false)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* Editorial Portrait Placeholder Frame (when no photo asset is supplied) */
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-lavender via-lavender to-[#CFC5F4] p-8 pb-20 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-royal/80 bg-cream shadow-sm sm:h-32 sm:w-32">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-royal sm:text-5xl">
                        PK<span className="text-coral">.</span>
                      </span>
                    </div>
                    <p className="mt-4 font-hand text-2xl font-bold text-royal -rotate-2">
                      {PROFILE.name}
                    </p>
                    <span className="mt-1 rounded-full border border-ink/15 bg-cream/85 px-3 py-0.5 text-xs font-semibold text-ink">
                      {PROFILE.experienceYears} Experience
                    </span>
                  </div>
                )}
              </div>

              {/* Hand-drawn Royal Blue Outline Overlapping Irregular Shape */}
              <svg
                viewBox="0 0 420 460"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-1 h-[calc(100%-3.5rem)] w-[calc(100%-1.5rem)] sm:inset-x-5 sm:w-[calc(100%-2.5rem)]"
              >
                <path
                  d="M214 14 C 318 8, 398 76, 404 188 C 410 310, 344 434, 212 444 C 84 454, 14 364, 16 226 C 18 98, 102 20, 214 14 Z"
                  stroke="#1746D1"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeDasharray="10 0"
                />
              </svg>

              {/* Slightly Rotated Cream Personal Information Card Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 14, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="relative z-20 mx-auto -mt-14 w-[94%] rounded-2xl border-2 border-ink bg-cream p-5 sticker-shadow sm:absolute sm:right-2 sm:bottom-0 sm:left-6 sm:mt-0 sm:w-auto sm:p-5"
              >
                {/* Small decorative tape accent */}
                <div
                  className="pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-sm bg-yellow/85 border border-ink/15"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {PROFILE.name}
                    </h2>
                    <p className="text-xs font-semibold text-royal sm:text-sm">
                      {PROFILE.designation}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-ink border border-ink/15">
                    <MapPin size={11} />
                    {PROFILE.location}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <Mail size={13} className="text-coral" />
                    <span className="truncate max-w-[190px] sm:max-w-none">
                      {PROFILE.email}
                    </span>
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex items-center gap-1 rounded-lg border border-ink/15 bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <Linkedin size={13} className="text-royal" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="inline-flex items-center gap-1 rounded-lg border border-ink/15 bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-royal hover:text-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                  >
                    <Github size={13} className="text-ink" />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
