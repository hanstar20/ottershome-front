import { ButtonLink } from '@/components/ui/button';

import type { InfoPageViewModel } from '../types';

interface InfoBottomCtaSectionProps {
  readonly bottomCta: InfoPageViewModel['bottomCta'];
}

export function InfoBottomCtaSection({ bottomCta }: InfoBottomCtaSectionProps) {
  return (
    <section className="px-5 pb-16 pt-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,rgba(255,253,247,0.98),rgba(168,219,232,0.24),rgba(255,253,247,0.98))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">Next Action</p>
          <h2 className="font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)] sm:text-5xl">
            {bottomCta.title}
          </h2>
          <p className="text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">{bottomCta.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink external={bottomCta.primaryCta.external} href={bottomCta.primaryCta.href} variant="primary">
              {bottomCta.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={bottomCta.secondaryCta.href} variant="secondary">
              {bottomCta.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
