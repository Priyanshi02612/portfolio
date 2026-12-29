import { motion } from 'motion/react';

interface DoodleProps {
  className?: string;
}

/** Hand-drawn animated underline reveal in Royal Blue or Coral */
export function HandUnderline({
  className = '',
  color = '#1746D1',
  variant = 'wave',
}: DoodleProps & { color?: string; variant?: 'wave' | 'double' | 'arc' }) {
  const path =
    variant === 'double'
      ? 'M4 10 C 48 3, 120 14, 196 6 M12 16 C 65 11, 132 18, 188 13'
      : variant === 'arc'
        ? 'M3 13 C 58 2, 138 2, 197 12'
        : 'M3 11 C 42 4, 88 15, 132 7 C 160 2, 182 9, 197 6';

  return (
    <svg
      viewBox="0 0 200 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d={path}
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      />
    </svg>
  );
}

/** Four-point hand-drawn sparkle star */
export function SparkleStar({
  className = 'w-6 h-6',
  color = '#F8DC65',
  strokeColor = '#171717',
}: DoodleProps & { color?: string; strokeColor?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 2 C21.8 13.2 26.8 18.2 38 20 C26.8 21.8 21.8 26.8 20 38 C18.2 26.8 13.2 21.8 2 20 C13.2 18.2 18.2 13.2 20 2 Z"
        fill={color}
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn 6-ray star burst */
export function DoodleAsterisk({
  className = 'w-7 h-7',
  color = '#1746D1',
}: DoodleProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 3 L18 33 M5 10.5 L31 25.5 M31 10.5 L5 25.5"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Curved hand-drawn arrow pointing from text toward portrait or card */
export function CurvedArrow({
  className = 'w-16 h-12',
  color = '#171717',
}: DoodleProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 92 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 44 C 24 14, 52 10, 80 26"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M68 17 L82 27 L67 34"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Looping hand-drawn squiggle line */
export function SquiggleLoop({
  className = 'w-24 h-8',
  color = '#FF6B61',
}: DoodleProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 120 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 18 C 16 4, 28 28, 40 15 C 52 2, 64 28, 76 15 C 88 2, 100 26, 116 12"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn oval frame for "2027 Edition" badge */
export function HandDrawnOval({
  className = '',
  color = '#1746D1',
}: DoodleProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 180 56"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 28 C 14 10, 58 4, 98 6 C 145 8, 174 16, 170 30 C 166 45, 128 52, 84 50 C 34 48, 8 40, 14 23"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Handwritten heart doodle */
export function HandHeart({
  className = 'w-5 h-5',
  color = '#FF6B61',
}: DoodleProps & { color?: string }) {
  return (
    <svg
      viewBox="0 0 28 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 23 C 14 23, 3 16, 3 8.8 C 3 5.2, 6 3, 9 3 C 11.4 3, 13.2 4.5, 14 6.5 C 14.8 4.5, 16.6 3, 19 3 C 22 3, 25 5.2, 25 8.8 C 25 16, 14 23, 14 23 Z"
        fill={color}
        stroke="#171717"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Organic lavender brushstroke SVG backdrop */
export function BrushstrokeBlob({
  className = '',
  fill = '#DCD6F5',
}: DoodleProps & { fill?: string }) {
  return (
    <svg
      viewBox="0 0 380 280"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 52 C 78 16, 164 26, 232 18 C 304 10, 358 36, 366 98 C 374 162, 344 236, 272 254 C 198 272, 112 262, 54 238 C 6 218, 2 146, 14 96 C 20 72, 24 62, 36 52 Z"
        fill={fill}
      />
    </svg>
  );
}
