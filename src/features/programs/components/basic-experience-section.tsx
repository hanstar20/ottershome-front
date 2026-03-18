import { SectionHeading } from '@/components/ui/section-heading';

import type { ProgramsPageViewModel } from '../types';

interface BasicExperienceSectionProps {
  readonly basicExperience: ProgramsPageViewModel['basicExperience'];
}

export function BasicExperienceSection({ basicExperience }: BasicExperienceSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8" id="basic-experience">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] rounded-[36px] border border-white/70 bg-white/88 p-6 shadow-[var(--shadow-card)] sm:p-8">
        <SectionHeading
          description={basicExperience.description}
          eyebrow="Basic Experience"
          title={basicExperience.title}
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {['기본 입장', '교감 포인트', '현장 안내'].map((label) => (
            <article
              className="rounded-[24px] bg-[var(--color-surface-neutral)] p-5 ring-1 ring-[color:rgba(42,64,80,0.06)]"
              key={label}
            >
              <h3 className="font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">{label}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">
                기본 방문객이 빠르게 이해해야 하는 핵심 정보만 카드 단위로 먼저 제공합니다.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
