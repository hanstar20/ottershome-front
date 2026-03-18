import { Badge } from '@/components/ui/badge';

import type { InfoPageViewModel } from '../types';

interface InfoPageHeaderSectionProps {
  readonly header: InfoPageViewModel['header'];
}

export function InfoPageHeaderSection({ header }: InfoPageHeaderSectionProps) {
  return (
    <section className="px-5 pt-6 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,253,247,0.96),rgba(168,219,232,0.16))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">
            {header.eyebrow}
          </p>
          <h1 className="max-w-4xl font-[var(--font-display)] text-5xl leading-[0.98] text-[var(--color-text-primary)] sm:text-6xl">
            {header.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">
            {header.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {header.pills.map((pill) => (
              <Badge key={pill}>{pill}</Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
