import { ExternalLinkChip } from '@/components/shared/external-link-chip';

import type { CommunityMediaCard } from '../types';

interface FeaturedMediaHighlightProps {
  readonly featuredMedia: CommunityMediaCard;
}

export function FeaturedMediaHighlight({ featuredMedia }: FeaturedMediaHighlightProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] overflow-hidden rounded-[36px] bg-white/88 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex min-h-[18rem] items-end justify-between p-6" style={{ background: `linear-gradient(135deg, ${featuredMedia.accentColor} 0%, rgba(255,253,247,0.96) 100%)` }}>
          <span className="rounded-full bg-white/88 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)]">{featuredMedia.publishedLabel}</span>
          <span className="font-[var(--font-display)] text-6xl text-[var(--color-text-primary)]/70">{featuredMedia.visualLabel}</span>
        </div>
        <div className="space-y-5 p-6 lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{featuredMedia.sourceName}</p>
          <h2 className="font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)]">{featuredMedia.title}</h2>
          <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{featuredMedia.summary}</p>
          <ExternalLinkChip href={featuredMedia.href} label="기록 보기" />
        </div>
      </div>
    </section>
  );
}
