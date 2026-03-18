import { ExternalLinkChip } from '@/components/shared/external-link-chip';
import { SectionHeading } from '@/components/ui/section-heading';

import type { CommunityMediaPageViewModel } from '../types';

interface MediaGridSectionProps {
  readonly mediaGrid: CommunityMediaPageViewModel['mediaGrid'];
}

export function MediaGridSection({ mediaGrid }: MediaGridSectionProps) {
  return (
    <section className="px-5 py-4 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading eyebrow="Media Archive" title="대표 기록 이후에는 카드형 그리드로 차분하게 이어집니다" description="썸네일 벽처럼 보이지 않도록 제목, 출처, 보조 CTA 리듬을 유지합니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mediaGrid.items.map((item) => (
            <article className="rounded-[28px] bg-white/88 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={item.id}>
              <div className="flex h-36 items-end justify-between rounded-[24px] p-5" style={{ background: `linear-gradient(135deg, ${item.accentColor} 0%, rgba(255,253,247,0.96) 100%)` }}>
                <span className="rounded-full bg-white/88 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)]">{item.publishedLabel}</span>
                <span className="font-[var(--font-display)] text-4xl text-[var(--color-text-primary)]/70">{item.visualLabel}</span>
              </div>
              <div className="mt-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{item.sourceName}</p>
                <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">{item.title}</h3>
                <p className="text-sm leading-6 text-[var(--color-text-secondary)]">{item.summary}</p>
                <ExternalLinkChip href={item.href} label="외부 링크 열기" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
