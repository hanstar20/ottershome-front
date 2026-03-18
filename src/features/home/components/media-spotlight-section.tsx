import { ExternalLinkChip } from '@/components/shared/external-link-chip';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface MediaSpotlightSectionProps {
  readonly section: HomePageViewModel['mediaSpotlight'];
}

export function MediaSpotlightSection({ section }: MediaSpotlightSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description={section.heading.description}
          eyebrow={section.heading.eyebrow}
          title={section.heading.title}
        />

        <div className="flex flex-wrap gap-3">
          {section.items.map((item) => (
            <span
              className="rounded-full border border-[color:rgba(42,64,80,0.08)] bg-white/82 px-4 py-2 text-sm font-semibold tracking-[0.08em] text-[var(--color-text-primary)] shadow-[var(--shadow-card)]"
              key={`${item.id}-source`}
            >
              {item.sourceName}
            </span>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {section.items.map((item) => (
            <article
              className="rounded-[28px] border border-[color:rgba(42,64,80,0.08)] bg-white/82 p-5 shadow-[var(--shadow-card)]"
              key={item.id}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                    {item.publishedLabel}
                  </p>
                  <h3 className="mt-2 font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                </div>
                <span className="rounded-full bg-[var(--color-surface-primary)]/35 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]">
                  {item.sourceName}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--color-text-secondary)]">{item.summary}</p>
              <div className="mt-5">
                <ExternalLinkChip href={item.href} label="기록 보기" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
