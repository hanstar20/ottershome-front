import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface SpecialPointsSectionProps {
  readonly section: HomePageViewModel['specialPoints'];
}

export function SpecialPointsSection({ section }: SpecialPointsSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description={section.heading.description}
          eyebrow={section.heading.eyebrow}
          title={section.heading.title}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {section.items.map((item) => (
            <article
              className="group rounded-[28px] border border-white/70 bg-white/82 p-5 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-floating)]"
              key={item.id}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(168,219,232,0.95),rgba(247,240,184,0.95))] font-[var(--font-display)] text-lg text-[var(--color-text-primary)] shadow-[var(--shadow-card)]">
                {item.icon}
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
