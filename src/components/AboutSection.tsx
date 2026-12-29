import { motion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/portfolio';
import {
  BrushstrokeBlob,
  HandUnderline,
  SparkleStar,
} from './EditorialDoodles';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-ink/10 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Column — Large Blue Serif Heading "About me!" */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-4"
          >
            <span className="font-hand text-2xl font-bold text-coral -rotate-2 inline-block">
              a quick intro
            </span>
            <h2 className="mt-1 font-display text-4xl font-extrabold tracking-tight text-royal sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              <span className="relative inline-block">
                About me!
                <HandUnderline
                  className="mt-1.5 h-3.5 w-full"
                  color="#FF6B61"
                  variant="wave"
                />
              </span>
            </h2>
          </motion.div>

          {/* Center Column — Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5"
          >
            <p className="text-base leading-[1.75] font-medium text-ink/90 sm:text-lg">
              {ABOUT_CONTENT.statement}
            </p>
          </motion.div>

          {/* Right Column — Lavender Brushstroke Backdrop with Handwritten Mantra */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.48, delay: 0.14 }}
            className="relative mx-auto flex w-full max-w-[280px] items-center justify-center py-8 md:col-span-3 md:max-w-none"
          >
            <BrushstrokeBlob
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="#DCD6F5"
            />
            <SparkleStar
              className="pointer-events-none absolute top-2 right-3 h-7 w-7"
              color="#F8DC65"
            />
            <div className="relative z-10 px-6 py-4 text-center">
              <p className="font-hand text-3xl leading-[1.12] font-bold text-royal sm:text-4xl">
                {ABOUT_CONTENT.mantraLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
