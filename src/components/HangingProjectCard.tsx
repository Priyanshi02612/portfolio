import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Github,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';
import { ProjectQRCode, isValidLiveDemoUrl } from './ProjectQRCode';

const PASTEL_BACKDROPS = [
  'bg-[#D9F5EA] dark:bg-[#173832]', // Mint green
  'bg-[#E5DDFB] dark:bg-[#242347]', // Lavender
  'bg-[#D7EEFC] dark:bg-[#16344B]', // Sky blue
  'bg-[#FFE6D5] dark:bg-[#3A2820]', // Peach
  'bg-[#FDF0B8] dark:bg-[#353019]', // Pastel yellow
  'bg-[#FDE0EC] dark:bg-[#3B2130]', // Soft pink
] as const;

const STRING_LENGTHS = [34, 48, 38, 54, 32, 46, 40, 50] as const;
const REST_ANGLES = [-1.6, 1.3, -1.1, 1.8, -1.4, 1.2, -1.5, 1.4] as const;

interface HangingProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

export function HangingProjectCard({
  project,
  index,
  total,
  onOpenCaseStudy,
}: HangingProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);
  const didDragRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    setIsCoarsePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCoarsePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const stringLength = STRING_LENGTHS[index % STRING_LENGTHS.length];
  const baseAngle = REST_ANGLES[index % REST_ANGLES.length];
  const pastelClass = PASTEL_BACKDROPS[index % PASTEL_BACKDROPS.length];

  // Match the quadratic Bezier curve y(t) = 16 + 52 * t * (1 - t) of the overhead wire
  const t = (index + 0.5) / Math.max(total, 1);
  const wireOffsetY = 16 + 52 * t * (1 - t);

  // Drag physics motion values
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const dragSwingRotate = useTransform(dragX, [-45, 45], [9, -9]);

  // Dynamic suspension string path anchored at top ring (80, 0) to card clip (80 + dx, stringLength + dy)
  const stringPath = useTransform([dragX, dragY], ([latestX, latestY]) => {
    const dx = Number(latestX) || 0;
    const dy = Number(latestY) || 0;
    const endX = 80 + dx;
    const endY = Math.max(18, stringLength + dy);
    const ctrlX = 80 + dx * 0.45;
    const ctrlY = endY * 0.52;
    return `M 80 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  });

  // Cursor 3D tilt motion values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isDragging || event.pointerType === 'touch') {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDragStart = () => {
    setIsDragging(true);
    didDragRef.current = false;
  };

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.hypot(info.offset.x, info.offset.y) > 6) {
      didDragRef.current = true;
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 80);
  };

  const toggleFlip = () => {
    if (didDragRef.current) return;
    setIsFlipped((prev) => !prev);
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  const shouldSwing =
    !prefersReducedMotion && !isHovered && !isDragging && !isFlipped;

  const keyFeaturesList =
    project.highlights && project.highlights.length > 0
      ? project.highlights.slice(0, 3)
      : project.caseStudy.keyFeatures.slice(0, 3);

  return (
    <div
      className="relative flex w-[292px] shrink-0 snap-center flex-col items-center sm:w-[314px] lg:w-[316px]"
      style={{ paddingTop: `${wireOffsetY}px` }}
    >
      {/* Metallic Ring Clipped Directly Onto Overhead Cable */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 -mt-[7px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-slate-400 bg-gradient-to-br from-white via-slate-200 to-slate-400 shadow-xs dark:border-cyan/70 dark:from-slate-200 dark:to-slate-500"
      >
        <span className="h-1 w-1 rounded-full bg-slate-500" />
      </div>

      {/* Wrapper 1: Sequential Scroll Entrance */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: -22, rotate: baseAngle - 3 }
        }
        whileInView={{ opacity: 1, y: 0, rotate: baseAngle }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.55,
          delay: Math.min(index, 4) * 0.08,
          type: 'spring',
          stiffness: 130,
          damping: 16,
        }}
        style={{ transformOrigin: 'top center' }}
        className="relative w-full"
      >
        {/* Wrapper 2: Gentle Pendulum Hanging Swing */}
        <motion.div
          animate={
            shouldSwing
              ? { rotate: [-1.15, 1.15, -1.15] }
              : { rotate: 0 }
          }
          transition={
            shouldSwing
              ? {
                duration: 4.8 + (index % 3) * 0.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }
              : { duration: 0.3 }
          }
          style={{ transformOrigin: 'top center' }}
          className="relative w-full"
        >
          {/* Reactive SVG Suspension String */}
          <svg
            width="160"
            height={stringLength + 28}
            viewBox={`0 0 160 ${stringLength + 28}`}
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2 overflow-visible"
          >
            <motion.path
              d={stringPath}
              stroke="currentColor"
              className="text-slate-400/90 dark:text-cyan/55"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          {/* Wrapper 3: Spring Drag Interaction (disabled on coarse touch pointers to keep horizontal swipe smooth) */}
          <motion.div
            drag={!prefersReducedMotion && !isCoarsePointer}
            dragConstraints={{ top: -8, bottom: 18, left: -26, right: 26 }}
            dragElastic={0.32}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 230, bounceDamping: 15 }}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            style={{
              x: dragX,
              y: dragY,
              rotate: dragSwingRotate,
              transformOrigin: 'top center',
              paddingTop: `${stringLength}px`,
            }}
            className={`relative z-20 w-full ${!prefersReducedMotion && !isCoarsePointer
              ? 'cursor-grab active:cursor-grabbing'
              : 'cursor-pointer'
              }`}
          >
            {/* Metallic Clip & Punch-Hole Connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-30 mx-auto -mb-3 flex flex-col items-center"
            >
              <div className="h-3.5 w-6 rounded-t-md border border-slate-400/90 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-400 shadow-xs dark:border-cyan/60 dark:from-slate-300 dark:to-slate-600" />
              <div className="h-2.5 w-8 rounded-sm border border-slate-400 bg-gradient-to-b from-slate-200 to-slate-400 shadow-xs dark:border-cyan/60 dark:from-slate-400 dark:to-slate-600" />
            </div>

            {/* Wrapper 4: Hover Lift & Pointer 3D Tilt */}
            <motion.div
              onPointerEnter={() => setIsHovered(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              style={{
                perspective: 1200,
                rotateX: isHovered && !isDragging ? tiltX : 0,
                rotateY: isHovered && !isDragging ? tiltY : 0,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="w-full"
            >
              {/* Wrapper 5: 3D Card Flip Container */}
              <motion.div
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${project.title} project card. ${isFlipped
                  ? 'Showing back details. Press Enter or Space to flip to front.'
                  : 'Press Enter or Space to flip and explore project details.'
                  }`}
                onClick={toggleFlip}
                onKeyDown={handleCardKeyDown}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 240, damping: 24 }
                }
                style={{ transformStyle: 'preserve-3d' }}
                className={`relative h-[464px] w-full rounded-[1.75rem] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 ${isHovered
                  ? 'shadow-[0_24px_48px_-14px_rgba(2,132,199,0.28)] dark:shadow-[0_24px_48px_-14px_rgba(34,211,238,0.25)]'
                  : 'shadow-[0_14px_32px_-14px_rgba(36,55,70,0.2)] dark:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.6)]'
                  }`}
              >
                {/* ================= FRONT FACE ================= */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg)',
                    pointerEvents: isFlipped ? 'none' : 'auto',
                  }}
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border bg-surface p-4 sm:p-5"
                >
                  <div>
                    {/* Lanyard Slot + Number & Category */}
                    <div className="mb-3 flex flex-col items-center">
                      <div
                        className="mb-2.5 h-2 w-10 rounded-full border border-border bg-bg shadow-inner"
                        aria-hidden="true"
                      />
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-mono text-xs font-extrabold text-cyan">
                          #{project.number}
                        </span>
                        <span className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 text-[11px] font-bold text-text-secondary">
                          {project.categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Pastel Image / Preview Backdrop */}
                    <div
                      className={`rounded-2xl p-2.5 transition-colors ${pastelClass}`}
                    >
                      <ProjectPreviewFrame project={project} />
                    </div>

                    {/* Title & Short Subtitle */}
                    <div className="mt-4">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-text">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs font-medium text-text-secondary sm:text-sm">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Explore Strip */}
                  <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-xs font-bold tracking-wide text-cyan">
                      Explore Project
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFlip();
                      }}
                      onPointerDown={(e) => e.stopPropagation()}
                      aria-label={`Flip ${project.title} card`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan/35 bg-cyan/10 text-cyan transition-colors hover:bg-cyan hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                </div>

                {/* ================= BACK FACE (Holographic Pastel) ================= */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    pointerEvents: isFlipped ? 'auto' : 'none',
                  }}
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-cyan/45 bg-surface p-4 sm:p-5"
                >
                  {/* Subtle Holographic Pastel Gradient Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(229,221,251,0.55)_0%,rgba(215,238,252,0.55)_35%,rgba(217,245,234,0.55)_68%,rgba(253,224,236,0.5)_100%)] dark:bg-[linear-gradient(135deg,rgba(34,211,238,0.12)_0%,rgba(56,189,248,0.08)_45%,rgba(167,139,250,0.12)_100%)]"
                  />

                  <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                    {/* Top Back Header */}
                    <div className="mb-2 flex items-start justify-between gap-2 pt-1">
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan">
                          {project.role}
                        </span>
                        <h3 className="truncate font-display text-lg font-extrabold text-text">
                          {project.title}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsFlipped(false);
                        }}
                        onPointerDown={(e) => e.stopPropagation()}
                        aria-label={`Flip ${project.title} back to front`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface/90 text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                      >
                        <RotateCcw size={14} />
                      </button>
                    </div>

                    {/* Description */}
                    <p className="line-clamp-3 text-[11.5px] leading-relaxed text-text-secondary">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="mt-2.5 rounded-xl border border-border/80 bg-surface/80 p-2.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-cyan">
                        Key Features
                      </div>
                      <ul className="mt-1 space-y-1">
                        {keyFeaturesList.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-1.5 text-[10.5px] leading-snug text-text"
                          >
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {project.tech.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border bg-surface/90 px-2 py-0.5 text-[10px] font-semibold text-text"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 6 && (
                        <span className="rounded-full border border-border bg-surface/90 px-2 py-0.5 text-[10px] font-bold text-cyan">
                          +{project.tech.length - 6}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Back Action Footer + Bottom-Right QR Code */}
                  <div className="relative z-10 mt-auto flex items-end justify-between gap-3 border-t border-border/80 pt-3">
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenCaseStudy(project);
                        }}
                        onPointerDown={(e) => e.stopPropagation()}
                        className="gradient-cyan-blue inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white shadow-xs transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={12} />
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {isValidLiveDemoUrl(project.demoUrl) && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onPointerDown={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface/90 px-2.5 py-1 text-[11px] font-bold text-text transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                          >
                            <span>Live Demo</span>
                            <ExternalLink size={11} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            onPointerDown={(e) => e.stopPropagation()}
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center justify-center rounded-full border border-border bg-surface/90 p-1.5 text-text transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                          >
                            <Github size={13} />
                          </a>
                        )}
                      </div>
                    </div>

                    <ProjectQRCode
                      url={project.demoUrl}
                      projectTitle={project.title}
                      size={84}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
