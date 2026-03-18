import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface ProgramComparisonSectionProps {
  readonly comparison: ProgramsPageViewModel['comparison'];
}

export function ProgramComparisonSection({ comparison }: ProgramComparisonSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="데스크톱에서는 표처럼 읽히고, 모바일에서는 카드형으로도 무리 없는 비교 구조를 유지합니다."
          eyebrow="Comparison"
          title="두 프로그램의 차이를 짧고 빠르게 비교합니다"
        />
        <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/88 shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] gap-px bg-[rgba(42,64,80,0.08)]">
            <div className="bg-[var(--color-surface-neutral)] px-5 py-4 text-sm font-semibold text-[var(--color-text-primary)]">
              비교 항목
            </div>
            <div className="bg-[var(--color-surface-secondary)] px-5 py-4 text-sm font-semibold text-[var(--color-text-primary)]">
              수달과 수영
            </div>
            <div className="bg-[var(--color-surface-neutral)] px-5 py-4 text-sm font-semibold text-[var(--color-text-primary)]">
              기본 체험
            </div>

            {comparison.rows.flatMap((row) => [
              <div className="bg-white px-5 py-4 text-sm font-semibold text-[var(--color-text-primary)]" key={`${row.label}-label`}>
                {row.label}
              </div>,
              <div className="bg-white px-5 py-4 text-sm text-[var(--color-text-secondary)]" key={`${row.label}-special`}>
                {row.special}
              </div>,
              <div className="bg-white px-5 py-4 text-sm text-[var(--color-text-secondary)]" key={`${row.label}-basic`}>
                {row.basic}
              </div>,
            ])}
          </div>
        </div>
      </div>
    </section>
  );
}
