import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface AnimalFriendsPreviewSectionProps {
  readonly section: HomePageViewModel['animalFriendsPreview'];
}

export function AnimalFriendsPreviewSection({ section }: AnimalFriendsPreviewSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description={section.heading.description}
            eyebrow={section.heading.eyebrow}
            title={section.heading.title}
          />
          <ButtonLink href={section.cta.href} variant="secondary">
            {section.cta.label}
          </ButtonLink>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {section.items.map((item, index) => (
            <Link
              className="group rounded-[28px] border border-white/70 bg-white/86 p-5 shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-floating)]"
              href={item.href}
              key={item.id}
            >
              <div
                className={`flex h-40 items-end rounded-[24px] p-5 ${
                  item.category === 'otter'
                    ? 'bg-[linear-gradient(135deg,rgba(168,219,232,0.92),rgba(255,253,247,0.92),rgba(244,154,163,0.3))]'
                    : 'bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.92),rgba(111,148,166,0.26))]'
                }`}
              >
                <div className="rounded-full bg-white/86 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
                  {item.badge}
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
                    {item.name}
                  </h3>
                  <span className="rounded-full bg-[var(--color-surface-neutral)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-secondary)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
