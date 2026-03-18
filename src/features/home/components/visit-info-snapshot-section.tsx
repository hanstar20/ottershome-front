import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface VisitInfoSnapshotSectionProps {
  readonly section: HomePageViewModel['visitInfoSnapshot'];
}

export function VisitInfoSnapshotSection({ section }: VisitInfoSnapshotSectionProps) {
  return (
    <section className="px-5 pb-16 pt-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,rgba(255,253,247,0.96),rgba(168,219,232,0.36),rgba(255,253,247,0.98))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="space-y-8">
          <SectionHeading
            description={section.heading.description}
            eyebrow={section.heading.eyebrow}
            title={section.heading.title}
          />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {section.items.map((item) => (
              <article
                className="rounded-[28px] bg-white/88 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]"
                key={item.id}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                  {item.label}
                </p>
                <p className="mt-3 font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">
                  {item.value}
                </p>
                {item.description ? (
                  <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">{item.description}</p>
                ) : null}
                {item.cta ? (
                  <div className="mt-5">
                    <ButtonLink href={item.cta.href} variant="secondary">
                      {item.cta.label}
                    </ButtonLink>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
