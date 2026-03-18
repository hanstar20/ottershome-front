import { SectionHeading } from '@/components/ui/section-heading';
import { InfoCard } from '@/components/shared/info-card';

import type { InfoPageViewModel } from '../types';

interface PricingSectionProps {
  readonly pricing: InfoPageViewModel['pricing'];
}

export function PricingSection({ pricing }: PricingSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="모바일에서는 카드형으로 바로 읽히고, 긴 요금 문구는 별도 안내 블록으로 분리합니다."
          eyebrow="Pricing"
          title="방문 비용을 빠르게 비교할 수 있도록 단순한 카드 구조로 정리합니다"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {pricing.cards.map((card) => (
            <InfoCard eyebrow={card.label} key={card.id} title={card.price}>
              {card.description ? (
                <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{card.description}</p>
              ) : null}
            </InfoCard>
          ))}
        </div>
        <div className="rounded-[28px] bg-[var(--color-surface-neutral)] px-5 py-4 text-sm leading-7 text-[var(--color-text-secondary)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
          {pricing.notice}
        </div>
      </div>
    </section>
  );
}
