import { SectionHeading } from '@/components/ui/section-heading';

import type { AboutPageViewModel } from '../types';

interface AboutCareSectionProps {
  readonly care: AboutPageViewModel['care'];
}

export function AboutCareSection({ care }: AboutCareSectionProps) {
  return (
    <section className="px-5 py-8 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading description={care.description} eyebrow={care.eyebrow} title={care.title} />
        <div className="grid gap-4 md:grid-cols-3">
          {care.items.map((item) => (
            <article className="overflow-hidden rounded-[28px] bg-white/92 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={item.id}>
              <div className="flex h-40 items-end rounded-t-[28px] bg-[linear-gradient(135deg,rgba(247,240,184,0.82),rgba(255,253,247,0.98),rgba(168,219,232,0.18))] p-5 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
                {item.photoLabel}
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">{item.title}</h3>
                <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
