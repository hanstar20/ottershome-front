import { SectionHeading } from '@/components/ui/section-heading';

interface AccountHighlightTagsProps {
  readonly tags: readonly string[];
}

export function AccountHighlightTags({ tags }: AccountHighlightTagsProps) {
  return (
    <section className="px-5 py-12 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-6">
        <SectionHeading eyebrow="Highlights" title="계정의 세계관을 먼저 보여주는 하이라이트 태그" description="실제 스토리 기능 대신, 성격과 매력을 빠르게 이해할 수 있는 배지형 하이라이트만 사용합니다." />
        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span className="inline-flex min-h-16 items-center rounded-full bg-white/92 px-5 py-3 text-sm font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-badge)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
