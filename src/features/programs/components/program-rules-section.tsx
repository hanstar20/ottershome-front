import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface ProgramRulesSectionProps {
  readonly rules: ProgramsPageViewModel['rules'];
}

export function ProgramRulesSection({ rules }: ProgramRulesSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="경고성 정보는 색상에만 의존하지 않고, 별도 박스와 체크리스트로 나눠 읽기 흐름을 유지합니다."
          eyebrow="Rules"
          title="준비물, 참가 조건, 주의사항을 분절된 카드로 정리합니다"
        />
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] border border-[rgba(244,154,163,0.35)] bg-[rgba(244,154,163,0.14)] p-6 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
              Warning
            </p>
            <div className="mt-4 space-y-3">
              {rules.warnings.map((warning) => (
                <p className="text-sm leading-6 text-[var(--color-text-primary)]" key={warning}>
                  {warning}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-white/88 p-6 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">
              Checklist
            </p>
            <ul className="mt-4 space-y-3">
              {rules.checklist.map((item) => (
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
