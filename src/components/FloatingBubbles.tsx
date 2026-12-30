const BUBBLES = [
  { size: 120, top: '8%', left: '4%', delay: '0s', duration: '9s', opacity: 'opacity-45' },
  { size: 58, top: '18%', left: '22%', delay: '1.5s', duration: '7s', opacity: 'opacity-35' },
  { size: 165, top: '12%', right: '6%', delay: '0.8s', duration: '10s', opacity: 'opacity-40' },
  { size: 74, top: '42%', right: '18%', delay: '2.2s', duration: '8s', opacity: 'opacity-35' },
  { size: 96, top: '62%', left: '8%', delay: '1.1s', duration: '9.5s', opacity: 'opacity-40' },
  { size: 46, top: '76%', right: '26%', delay: '2.8s', duration: '7.5s', opacity: 'opacity-30' },
  { size: 135, bottom: '8%', right: '8%', delay: '0.4s', duration: '11s', opacity: 'opacity-35' },
];

export function FloatingBubbles() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft radial cyan highlights */}
      <div
        className="absolute -top-36 -left-36 h-[420px] w-[420px] rounded-full blur-3xl opacity-45 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, #C9DDF5 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full blur-3xl opacity-40 dark:opacity-20"
        style={{ background: 'radial-gradient(circle, #00B4D8 0%, transparent 72%)' }}
      />

      {BUBBLES.map((bubble, idx) => (
        <span
          key={idx}
          className={`animate-bubble absolute rounded-full border border-white/60 bg-[#C9DDF5]/45 backdrop-blur-[2px] dark:border-cyan/15 dark:bg-cyan/8 ${bubble.opacity}`}
          style={{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            top: bubble.top,
            bottom: bubble.bottom,
            left: bubble.left,
            right: bubble.right,
            animationDelay: bubble.delay,
            animationDuration: bubble.duration,
          }}
        />
      ))}
    </div>
  );
}
