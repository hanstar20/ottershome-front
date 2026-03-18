import { SectionHeading } from '@/components/ui/section-heading';

import type { InfoPageViewModel } from '../types';

interface VisitorRulesSectionProps {
  readonly visitorRules: InfoPageViewModel['visitorRules'];
}

export function VisitorRulesSection({ visitorRules }: VisitorRulesSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="과도하게 위협적이지 않으면서도 필요한 경고와 체크리스트를 분명하게 구분합니다."
          eyebrow="Visitor Rules"
          title="방문 전 꼭 알아야 할 주의사항과 운영 가이드를 정리합니다"
        />
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[28px] border border-[rgba(244,154,163,0.28)] bg-[rgba(244,154,163,0.12)] p-6 shadow-[var(--shadow-card)]">
            <h3 className="font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">{visitorRules.warningTitle}</h3>
            <div className="mt-4 space-y-3">
              {visitorRules.warnings.map((warning) => (
                <p className="text-sm leading-7 text-[var(--color-text-primary)]" key={warning}>
                  {warning}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-white/88 p-6 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
            <ul className="space-y-3">
              {visitorRules.checklist.map((item) => (
                <li className="rounded-[18px] bg-[var(--color-surface-neutral)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)]" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
