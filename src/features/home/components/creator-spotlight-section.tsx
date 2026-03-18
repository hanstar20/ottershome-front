import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface CreatorSpotlightSectionProps {
  readonly section: HomePageViewModel['creatorSpotlight'];
}

export function CreatorSpotlightSection({ section }: CreatorSpotlightSectionProps) {
  const highlightedItem = section.items.find((item) => item.metrics.isHighlighted);
  const supportingItems = section.items.filter((item) => !item.metrics.isHighlighted);

  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] rounded-[40px] bg-[linear-gradient(135deg,rgba(255,253,247,0.98),rgba(247,240,184,0.76),rgba(255,253,247,0.98))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="space-y-8">
          <SectionHeading
            description={section.heading.description}
            eyebrow={section.heading.eyebrow}
            title={section.heading.title}
          />

          {highlightedItem ? (
            <article className="grid gap-5 overflow-hidden rounded-[32px] bg-white/88 shadow-[var(--shadow-card)] lg:grid-cols-[0.95fr_1.05fr]">
              <div
                className="flex min-h-[18rem] items-end justify-between p-6"
                style={{
                  background: `linear-gradient(135deg, ${highlightedItem.accentColor} 0%, rgba(255,253,247,0.92) 100%)`,
                }}
              >
                <div className="rounded-full bg-white/86 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
                  {highlightedItem.publishedLabel}
                </div>
                <div className="font-[var(--font-display)] text-6xl text-[var(--color-text-primary)]/75">
                  {highlightedItem.visualLabel}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 lg:p-8">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                      {highlightedItem.channelName}
                    </p>
                    <h3 className="mt-2 font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)]">
                      {highlightedItem.creatorName}
                    </h3>
                  </div>
                  <p className="text-base leading-7 text-[var(--color-text-secondary)]">
                    {highlightedItem.summary}
                  </p>
                  {highlightedItem.featuredQuote ? (
                    <p className="rounded-[24px] bg-[var(--color-surface-neutral)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.08)]">
                      “{highlightedItem.featuredQuote}”
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {highlightedItem.tags.map((tag) => (
                      <span
                        className="rounded-full bg-[var(--color-surface-primary)]/35 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ButtonLink external href={highlightedItem.link.href} variant="primary">
                    {highlightedItem.link.label}
                  </ButtonLink>
                </div>
              </div>
            </article>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {supportingItems.map((item) => (
              <article
                className="rounded-[28px] border border-white/70 bg-white/88 p-5 shadow-[var(--shadow-card)]"
                key={item.id}
              >
                <div
                  className="flex h-40 items-end justify-between rounded-[24px] p-5"
                  style={{
                    background: `linear-gradient(135deg, ${item.accentColor} 0%, rgba(255,253,247,0.96) 100%)`,
                  }}
                >
                  <span className="rounded-full bg-white/88 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
                    {item.publishedLabel}
                  </span>
                  <span className="font-[var(--font-display)] text-4xl text-[var(--color-text-primary)]/75">
                    {item.visualLabel}
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                      {item.channelName}
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
                      {item.creatorName}
                    </h3>
                  </div>
                  <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{item.summary}</p>
                  <ButtonLink external href={item.link.href} variant="secondary">
                    {item.link.label}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
