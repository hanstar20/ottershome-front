import Image from 'next/image';

import yellowBannerImage from '../../../../docs/image/Otters_Home_yellow01.jpg';

import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { HomePageViewModel } from '../types';

interface ProgramHighlightsSectionProps {
  readonly section: HomePageViewModel['programHighlights'];
}

export function ProgramHighlightsSection({ section }: ProgramHighlightsSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading
          description={section.heading.description}
          eyebrow={section.heading.eyebrow}
          title={section.heading.title}
        />
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          {section.cards.map((card) => {
            const highlighted = card.emphasis === 'high';

            return (
              <article
                className={`relative overflow-hidden rounded-[32px] p-6 shadow-[var(--shadow-card)] ${
                  highlighted
                    ? 'min-h-[23rem] bg-[var(--color-surface-secondary)]'
                    : 'border border-white/70 bg-white/86'
                }`}
                key={card.id}
              >
                {highlighted ? (
                  <>
                    <Image
                      alt="프로그램 강조 배너"
                      className="object-cover object-center opacity-40"
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      src={yellowBannerImage}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,253,247,0.88),rgba(247,240,184,0.82),rgba(244,154,163,0.28))]" />
                  </>
                ) : null}

                <div className="relative z-10 flex h-full flex-col justify-between gap-10">
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">
                      {card.label}
                    </p>
                    <div className="space-y-3">
                      <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)] sm:text-4xl">
                        {card.title}
                      </h3>
                      <p className="max-w-xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[22px] bg-white/82 px-4 py-3 ring-1 ring-[color:rgba(42,64,80,0.08)]">
                        <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">가격 요약</p>
                        <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">{card.priceSummary}</p>
                      </div>
                      <div className="rounded-[22px] bg-white/82 px-4 py-3 ring-1 ring-[color:rgba(42,64,80,0.08)]">
                        <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">운영 방식</p>
                        <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">{card.durationSummary}</p>
                      </div>
                    </div>
                    <ButtonLink href={card.cta.href} variant={highlighted ? 'primary' : 'secondary'}>
                      {card.cta.label}
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
