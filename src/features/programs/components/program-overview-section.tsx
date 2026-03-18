import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface ProgramOverviewSectionProps {
  readonly overview: ProgramsPageViewModel['overview'];
}

export function ProgramOverviewSection({ overview }: ProgramOverviewSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="특별 체험과 기본 체험을 한눈에 비교할 수 있도록 카드 2개로 먼저 구조를 압축합니다."
          eyebrow="Program Overview"
          title="페이지 전체를 읽기 전에 어떤 체험이 있는지 먼저 요약합니다"
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {overview.cards.map((card) => {
            const highlighted = card.emphasis === 'high';

            return (
              <article
                className={`rounded-[32px] p-6 shadow-[var(--shadow-card)] ${
                  highlighted
                    ? 'bg-[linear-gradient(135deg,rgba(247,240,184,0.95),rgba(255,253,247,0.96),rgba(244,154,163,0.22))]'
                    : 'border border-white/70 bg-white/88'
                }`}
                key={card.id}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                        {card.label}
                      </p>
                      <h2 className="mt-2 font-[var(--font-display)] text-4xl text-[var(--color-text-primary)]">
                        {card.title}
                      </h2>
                    </div>
                    <span className="rounded-full bg-white/82 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-card)]">
                      {card.bookingMode}
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{card.description}</p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[22px] bg-white/78 px-4 py-3 ring-1 ring-[color:rgba(42,64,80,0.08)]">
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">추천 대상</p>
                      <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">{card.audience}</p>
                    </div>
                    <div className="rounded-[22px] bg-white/78 px-4 py-3 ring-1 ring-[color:rgba(42,64,80,0.08)]">
                      <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">예약 방식</p>
                      <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)]">{card.bookingMode}</p>
                    </div>
                  </div>

                  <ButtonLink href={card.cta.href} variant={highlighted ? 'primary' : 'secondary'}>
                    {card.cta.label}
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
