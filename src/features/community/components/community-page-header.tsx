import { ButtonLink } from '@/components/ui/button';

import type { CommunityHeaderViewModel } from '../types';

interface CommunityPageHeaderProps {
  readonly header: CommunityHeaderViewModel;
}

export function CommunityPageHeader({ header }: CommunityPageHeaderProps) {
  return (
    <section className="px-5 pt-6 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] overflow-hidden rounded-[36px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,253,247,0.98),rgba(247,240,184,0.18))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">{header.eyebrow}</p>
          <h1 className="max-w-4xl font-[var(--font-display)] text-5xl leading-[0.98] text-[var(--color-text-primary)] sm:text-6xl">{header.title}</h1>
          <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">{header.description}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {header.links.map((link, index) => (
              <ButtonLink external={link.external} href={link.href} key={link.href} variant={index === 0 ? 'primary' : 'secondary'}>
                {link.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
