import Image from 'next/image';

import waterBannerImage from '../../../../docs/image/Otters_Home_water_banner01.jpg';

import { ButtonLink } from '@/components/ui/button';

import type { HomeHeroViewModel } from '../types';

interface HomeHeroSectionProps {
  readonly hero: HomeHeroViewModel;
}

export function HomeHeroSection({ hero }: HomeHeroSectionProps) {
  return (
    <section className="px-5 pt-6 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[40px] shadow-[var(--shadow-floating)]">
        <div className="relative min-h-[38rem] overflow-hidden bg-[var(--color-surface-primary)] sm:min-h-[44rem]">
          <Image
            alt="이웃집수달 메인 브랜드 배너"
            className="object-cover object-center"
            fill
            priority
            sizes="100vw"
            src={waterBannerImage}
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(42,64,80,0.66)_0%,rgba(42,64,80,0.24)_40%,rgba(42,64,80,0.14)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(180deg,rgba(255,253,247,0)_0%,rgba(255,253,247,0.42)_100%)]" />

          <div className="relative z-10 flex min-h-[38rem] items-end px-6 pb-8 pt-24 sm:min-h-[44rem] sm:px-8 sm:pb-10 lg:items-center lg:px-12 lg:pt-16 xl:px-16">
            <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,24rem)] lg:items-end">
              <div className="max-w-3xl rounded-[32px] bg-[rgba(42,64,80,0.38)] p-6 backdrop-blur-md ring-1 ring-white/15 sm:p-8">
                {hero.heading.eyebrow ? (
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-surface-secondary)]">
                    {hero.heading.eyebrow}
                  </p>
                ) : null}
                <h1 className="mt-4 font-[var(--font-display)] text-5xl leading-[0.98] text-white sm:text-6xl xl:text-7xl">
                  {hero.heading.title}
                </h1>
                {hero.heading.description ? (
                  <p className="mt-5 max-w-2xl text-base leading-7 text-white/84 sm:text-lg">
                    {hero.heading.description}
                  </p>
                ) : null}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    external={hero.primaryCta.external}
                    href={hero.primaryCta.href}
                    variant="primary"
                  >
                    {hero.primaryCta.label}
                  </ButtonLink>
                  <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                    {hero.secondaryCta.label}
                  </ButtonLink>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {hero.metaPills.map((pill) => (
                  <div
                    className="rounded-[24px] bg-[rgba(255,253,247,0.84)] p-4 shadow-[var(--shadow-card)] ring-1 ring-white/60 backdrop-blur"
                    key={pill.id}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                      {pill.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-[var(--color-text-primary)] sm:text-base">
                      {pill.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
