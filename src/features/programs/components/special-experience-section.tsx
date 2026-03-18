import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface SpecialExperienceSectionProps {
  readonly specialExperience: ProgramsPageViewModel['specialExperience'];
}

export function SpecialExperienceSection({ specialExperience }: SpecialExperienceSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8" id="special-experience">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[40px] bg-[linear-gradient(135deg,rgba(247,240,184,0.95),rgba(255,253,247,0.98),rgba(244,154,163,0.18))] p-6 shadow-[var(--shadow-floating)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              description="가장 강한 감성 포인트와 예약 판단 정보를 한 섹션 안에 함께 담아, 프로그램 페이지의 중심 장면으로 사용합니다."
              eyebrow="Special Experience"
              title="수달과 수영"
            />
            <div className="rounded-[28px] bg-white/86 p-5 shadow-[var(--shadow-card)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                가격 요약
              </p>
              <p className="mt-3 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
                {specialExperience.priceSummary}
              </p>
            </div>
            <ButtonLink
              external={specialExperience.primaryCta.external}
              href={specialExperience.primaryCta.href}
              variant="primary"
            >
              {specialExperience.primaryCta.label}
            </ButtonLink>
          </div>

          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {specialExperience.flowSteps.map((step, index) => (
                <div
                  className="rounded-[26px] bg-white/88 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]"
                  key={step}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                    Step {index + 1}
                  </p>
                  <p className="mt-3 text-base font-semibold leading-6 text-[var(--color-text-primary)]">{step}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {specialExperience.infoCards.map((card) => (
                <article
                  className="rounded-[26px] bg-[var(--color-surface-neutral)] p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]"
                  key={card.title}
                >
                  <h3 className="font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
