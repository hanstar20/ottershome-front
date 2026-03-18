import type { PropsWithChildren } from 'react';

interface InfoCardProps extends PropsWithChildren {
  readonly title: string;
  readonly eyebrow?: string;
}

export function InfoCard({ title, eyebrow, children }: InfoCardProps) {
  return (
    <article className="rounded-[28px] border border-white/70 bg-white/88 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.05)]">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="mt-2 font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </article>
  );
}
