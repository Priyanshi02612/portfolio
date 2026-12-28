import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_TECH } from '../data/portfolio';

export function TechMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <section
      aria-label="Core Technology Strip"
      className="border-y border-border bg-surface/70 py-5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-text-secondary">
            Core Production Technologies
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={
              isPaused ? 'Resume technology marquee' : 'Pause technology marquee'
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-text-secondary transition-colors hover:border-accent/50 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isPaused ? <Play size={11} /> : <Pause size={11} />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>

        <div
          className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div
            className={`flex w-max items-center gap-3 animate-marquee ${
              isPaused ? 'animate-marquee-paused' : ''
            }`}
          >
            {items.map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="group/item inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:text-text"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-subtle font-mono text-[10px] font-bold text-text-secondary grayscale transition-all duration-200 group-hover/item:grayscale-0 group-hover/item:text-white"
                  style={{
                    ['--tech-color' as string]: tech.color,
                  }}
                >
                  <span
                    className="flex h-full w-full items-center justify-center rounded-md transition-colors duration-200 group-hover/item:bg-[var(--tech-color)]"
                  >
                    {tech.short}
                  </span>
                </span>
                <span className="whitespace-nowrap font-display text-xs font-semibold sm:text-sm">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
