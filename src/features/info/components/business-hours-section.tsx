import { SectionHeading } from '@/components/ui/section-heading';
import { InfoCard } from '@/components/shared/info-card';

import type { InfoPageViewModel } from '../types';

interface BusinessHoursSectionProps {
  readonly businessHours: InfoPageViewModel['businessHours'];
}

export function BusinessHoursSection({ businessHours }: BusinessHoursSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="운영시간과 마지막 입장 정보를 숫자가 먼저 읽히도록 분리된 카드로 보여줍니다."
          eyebrow="Hours"
          title="운영시간과 휴무 공지를 따로 보여줘 방문 계획을 쉽게 세울 수 있게 합니다"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {businessHours.items.map((item) => (
            <InfoCard eyebrow={item.label} key={item.label} title={item.value}>
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">방문 전에 다시 확인 권장</p>
            </InfoCard>
          ))}
        </div>
        <div className="rounded-[28px] border border-[rgba(244,154,163,0.25)] bg-[rgba(244,154,163,0.12)] px-5 py-4 text-sm leading-7 text-[var(--color-text-primary)]">
          {businessHours.holidayNotice}
        </div>
      </div>
    </section>
  );
}
