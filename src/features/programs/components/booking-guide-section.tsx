import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface BookingGuideSectionProps {
  readonly bookingGuide: ProgramsPageViewModel['bookingGuide'];
}

export function BookingGuideSection({ bookingGuide }: BookingGuideSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] rounded-[36px] bg-[linear-gradient(135deg,rgba(168,219,232,0.24),rgba(255,253,247,0.94),rgba(247,240,184,0.4))] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="space-y-8">
          <SectionHeading
            description="외부 예약으로 이동하기 전에 절차와 준비 흐름을 먼저 정리해 불안을 줄입니다."
            eyebrow="Booking Guide"
            title="예약 단계는 짧고 분명하게 설명하고, 외부 이동임을 명확히 알립니다"
          />
          <div className="grid gap-4 md:grid-cols-4">
            {bookingGuide.steps.map((step, index) => (
              <div
                className="rounded-[24px] bg-white/88 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]"
                key={step}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
                  Step {index + 1}
                </p>
                <p className="mt-3 text-sm font-semibold leading-6 text-[var(--color-text-primary)]">{step}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              external={bookingGuide.primaryCta.external}
              href={bookingGuide.primaryCta.href}
              variant="primary"
            >
              {bookingGuide.primaryCta.label}
            </ButtonLink>
            {bookingGuide.secondaryCta ? (
              <ButtonLink href={bookingGuide.secondaryCta.href} variant="secondary">
                {bookingGuide.secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
