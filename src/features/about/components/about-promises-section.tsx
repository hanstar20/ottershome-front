import { SectionHeading } from '@/components/ui/section-heading';

import type { AboutPageViewModel } from '../types';

interface AboutPromisesSectionProps {
  readonly promises: AboutPageViewModel['promises'];
}

export function AboutPromisesSection({ promises }: AboutPromisesSectionProps) {
  return (
    <section className="px-5 py-8 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading
          description={promises.description}
          eyebrow={promises.eyebrow}
          title={promises.title}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {promises.items.map((item) => (
            <article className="rounded-[28px] bg-white/92 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={item.id}>
              <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
