import { ButtonLink } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { InfoCard } from '@/components/shared/info-card';

import type { InfoPageViewModel } from '../types';

interface QuickInfoSummarySectionProps {
  readonly quickInfo: InfoPageViewModel['quickInfo'];
}

export function QuickInfoSummarySection({ quickInfo }: QuickInfoSummarySectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="가장 자주 찾는 정보를 첫 스크롤 안에서 바로 읽을 수 있게 4개 카드로 압축합니다."
          eyebrow="Quick Info"
          title="운영시간, 위치, 연락처, 예약 경로를 먼저 보여줍니다"
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickInfo.cards.map((card) => (
            <InfoCard eyebrow={card.label} key={card.id} title={card.value}>
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{card.description}</p>
              {card.cta ? (
                <div className="mt-4">
                  <ButtonLink external={card.cta.external} href={card.cta.href} variant="secondary">
                    {card.cta.label}
                  </ButtonLink>
                </div>
              ) : null}
            </InfoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
