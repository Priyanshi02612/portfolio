import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_TECH } from '../data/portfolio';
import { TechIcon } from './TechIcons';

export function TechMarquee() {
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);

  const isPaused = manualPaused || hoverPaused || focusPaused;

  return (
    <section
      aria-label="Technology Marquee"
      className="relative z-10 border-y border-border bg-surface/75 py-5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Technologies I Work With
          </span>

          <button
            type="button"
            onClick={() => setManualPaused((prev) => !prev)}
            aria-pressed={manualPaused}
            aria-label={
              manualPaused
                ? 'Resume technology marquee'
                : 'Pause technology marquee'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold text-text-secondary transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            {manualPaused ? <Play size={11} /> : <Pause size={11} />}
            <span>{manualPaused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>

        <div
          tabIndex={0}
          aria-label="Technology stack strip. Focus or hover to pause scrolling."
          className="relative overflow-hidden rounded-xl [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setFocusPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setFocusPaused(false);
            }
          }}
        >
          <div
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
            className={`animate-marquee will-change-transform flex w-max py-1 ${
              isPaused ? 'animate-marquee-paused' : ''
            }`}
          >
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {MARQUEE_TECH.map((tech) => (
                  <div
                    key={`${copyIndex}-${tech}`}
                    className="soft-card inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold text-text transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan sm:text-sm"
                  >
                    <TechIcon name={tech} size={18} />
                    <span className="whitespace-nowrap">{tech}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
