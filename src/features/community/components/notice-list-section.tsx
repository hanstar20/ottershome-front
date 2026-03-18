import Link from 'next/link';

import { SectionHeading } from '@/components/ui/section-heading';

import type { CommunityNoticePageViewModel } from '../types';

interface NoticeListSectionProps {
  readonly noticeList: CommunityNoticePageViewModel['noticeList'];
}

export function NoticeListSection({ noticeList }: NoticeListSectionProps) {
  return (
    <section className="px-5 py-8 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-8">
        <SectionHeading eyebrow="Notice List" title="최신 운영 공지는 리스트 가독성을 우선해 정리합니다" description="모바일에서도 카드보다 읽기 흐름이 먼저 보이도록 구분선형 리스트 구조를 유지합니다." />
        <div className="overflow-hidden rounded-[28px] bg-white/88 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
          {noticeList.map((notice, index) => (
            <Link className={`block px-5 py-5 transition hover:bg-[var(--color-surface-neutral)] ${index !== 0 ? 'border-t border-[color:rgba(42,64,80,0.06)]' : ''}`} href={notice.href} key={notice.id}>
              <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <h3 className="font-[var(--font-display)] text-3xl leading-tight text-[var(--color-text-primary)]">{notice.title}</h3>
                  <p className="max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)]">{notice.summary}</p>
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{notice.publishedAt}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
