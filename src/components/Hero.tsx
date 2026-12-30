import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';
import {
  CHARACTER_ASSETS,
  HERO_ORBIT_TECH,
  HERO_ROLES,
  PROFILE,
} from '../data/portfolio';
import { TechIcon } from './TechIcons';

const ORBIT_POSITIONS = [
  { top: '2%', left: '12%', delay: 0 },
  { top: '4%', right: '10%', delay: 0.4 },
  { top: '34%', left: '-4%', delay: 0.8 },
  { top: '36%', right: '-4%', delay: 1.2 },
  { bottom: '22%', left: '-2%', delay: 1.6 },
  { bottom: '20%', right: '-2%', delay: 2.0 },
  { bottom: '0%', left: '16%', delay: 2.4 },
  { bottom: '2%', right: '14%', delay: 2.8 },
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charError, setCharError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relX * 16);
    mouseY.set(relY * 16);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-text-secondary shadow-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Hello, I&apos;m {PROFILE.name}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-text sm:text-5xl lg:text-[3.1rem] lg:leading-[1.18] xl:text-[3.35rem]">
              <span>Hi, I&apos;m a</span>
              <span className="mt-1 grid items-start overflow-hidden pb-1">
                {/* Invisible sizers lock exact height across all breakpoints so role changes never cause layout shift */}
                {HERO_ROLES.map((role) => (
                  <span
                    key={`sizer-${role}`}
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                  >
                    {role}
                  </span>
                ))}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={HERO_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="col-start-1 row-start-1 inline-block text-gradient-cyan"
                  >
                    {HERO_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary & Secondary Pill Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi-Kalsariya-Resume.pdf"
                className="gradient-cyan-blue inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-6px_rgba(0,180,216,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(2,132,199,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 sm:text-[15px]"
              >
                <FileText size={17} />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-cyan bg-surface px-7 py-3.5 text-sm font-bold text-cyan transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 sm:text-[15px]"
              >
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Functional GitHub & LinkedIn Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Connect
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary shadow-xs transition-all hover:-translate-y-0.5 hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <Github size={18} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary shadow-xs transition-all hover:-translate-y-0.5 hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Glowing Frame + 3D Character + Floating Tech Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mx-auto flex w-full max-w-[430px] items-center justify-center py-6 lg:col-span-6 lg:max-w-[470px]"
          >
            {/* Outer Orbital Dashed Ring */}
            <div
              className="animate-spin-slow pointer-events-none absolute inset-4 rounded-full border-2 border-dashed border-cyan/30"
              aria-hidden="true"
            />

            {/* Parallax Character Container */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: springX, y: springY }
              }
              className="relative z-10 flex aspect-square w-[290px] items-center justify-center rounded-full border-[3px] border-cyan bg-surface p-2 cyan-frame-glow sm:w-[340px] lg:w-[365px]"
            >
              {/* Inner Soft-Blue Circular Backdrop */}
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-[#EDF8FC] to-[#D4EEFA] dark:from-[#18314A] dark:to-[#102133]">
                {!charError ? (
                  <motion.img
                    src={CHARACTER_ASSETS.hero}
                    alt="Priyanshi Kalsariya — 3D Full-Stack Developer character holding laptop"
                    onError={() => setCharError(true)}
                    animate={
                      prefersReducedMotion ? undefined : { y: [0, -6, 0] }
                    }
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-display text-5xl font-extrabold text-gradient-cyan">
                      PK.
                    </span>
                    <span className="mt-2 text-xs font-semibold text-text-secondary">
                      {PROFILE.name}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Floating Technology Logos Surrounding Character */}
            {HERO_ORBIT_TECH.map((tech, idx) => {
              const pos = ORBIT_POSITIONS[idx];
              return (
                <motion.div
                  key={tech}
                  title={tech}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? -8 : 8, 0] }
                  }
                  transition={{
                    duration: 3.6 + (idx % 3) * 0.6,
                    delay: pos.delay * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    top: pos.top,
                    bottom: pos.bottom,
                    left: pos.left,
                    right: pos.right,
                  }}
                  className="soft-card absolute z-20 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-text sm:px-3.5 sm:py-2"
                >
                  <TechIcon name={tech} size={17} />
                  <span className="hidden sm:inline">{tech}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
