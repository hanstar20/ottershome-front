import Image from 'next/image';

import yellowBannerImage from '../../../../docs/image/Otters_Home_yellow01.jpg';

import { ButtonLink } from '@/components/ui/button';

import type { ProgramsHeroViewModel } from '../types';

interface ProgramsHeroSectionProps {
  readonly hero: ProgramsHeroViewModel;
}

export function ProgramsHeroSection({ hero }: ProgramsHeroSectionProps) {
  return (
    <section className="px-5 pt-6 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[40px] shadow-[var(--shadow-floating)]">
        <div className="relative min-h-[34rem] overflow-hidden bg-[var(--color-surface-secondary)]">
          <Image
            alt="체험 프로그램 프로모션 배너"
            className="object-cover object-center opacity-45"
            fill
            priority
            sizes="100vw"
            src={yellowBannerImage}
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,253,247,0.94)_0%,rgba(247,240,184,0.86)_45%,rgba(244,154,163,0.18)_100%)]" />

          <div className="relative z-10 flex min-h-[34rem] items-end px-6 pb-8 pt-20 sm:px-8 sm:pb-10 lg:items-center lg:px-12 xl:px-16">
            <div className="max-w-3xl rounded-[32px] bg-white/74 p-6 shadow-[var(--shadow-card)] backdrop-blur-md ring-1 ring-white/60 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">
                {hero.eyebrow}
              </p>
              <h1 className="mt-4 font-[var(--font-display)] text-5xl leading-[0.98] text-[var(--color-text-primary)] sm:text-6xl">
                {hero.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">
                {hero.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {hero.badges.map((badge) => (
                  <span
                    className="rounded-full bg-[var(--color-text-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink external={hero.primaryCta.external} href={hero.primaryCta.href} variant="primary">
                  {hero.primaryCta.label}
                </ButtonLink>
                <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
