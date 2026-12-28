import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-12 flex flex-col gap-6 ${
        isCentered
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-2xl'}>
        <div
          className={`mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-accent ${
            isCentered ? 'mx-auto' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
