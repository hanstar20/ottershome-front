'use client';

import { useState } from 'react';

import { SectionHeading } from '@/components/ui/section-heading';

import type { InfoPageViewModel } from '../types';

interface InfoFaqSectionProps {
  readonly faq: InfoPageViewModel['faq'];
}

export function InfoFaqSection({ faq }: InfoFaqSectionProps) {
  const [openIds, setOpenIds] = useState<ReadonlyArray<string>>([]);

  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading
          description="예약과 방문 직전 가장 많이 반복되는 질문을 빠르게 열어볼 수 있게 정리합니다."
          eyebrow="FAQ"
          title="자주 묻는 질문을 마지막 의문 해소 구간으로 배치합니다"
        />
        {faq.items.length === 0 ? (
          <div className="rounded-[28px] bg-white/88 px-5 py-6 text-sm leading-7 text-[var(--color-text-secondary)] shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
            {faq.emptyMessage}
          </div>
        ) : (
          <div className="space-y-3">
            {faq.items.map((item) => {
              const isOpen = openIds.includes(item.id);

              return (
                <div className="overflow-hidden rounded-[24px] border border-white/70 bg-white/88 shadow-[var(--shadow-card)]" key={item.id}>
                  <button
                    aria-controls={`${item.id}-panel`}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => {
                      setOpenIds((current) =>
                        current.includes(item.id)
                          ? current.filter((id) => id !== item.id)
                          : [...current, item.id]
                      );
                    }}
                    type="button"
                  >
                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">{item.question}</span>
                    <span aria-hidden="true" className="text-lg text-[var(--color-accent-secondary)]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="border-t border-[color:rgba(42,64,80,0.06)] px-5 py-4" id={`${item.id}-panel`}>
                      <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{item.answer}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
