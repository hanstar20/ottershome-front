import Link from 'next/link';

import type { CommunityNoticePageViewModel } from '../types';

interface PinnedNoticeBandProps {
  readonly pinnedNotices: CommunityNoticePageViewModel['pinnedNotices'];
}

export function PinnedNoticeBand({ pinnedNotices }: PinnedNoticeBandProps) {
  if (pinnedNotices.length === 0) {
    return null;
  }

  return (
    <section className="px-5 py-8 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-content-max-width)] space-y-4">
        {pinnedNotices.map((notice) => (
          <Link className="block rounded-[28px] border border-[rgba(244,154,163,0.22)] bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.98),rgba(244,154,163,0.18))] p-6 shadow-[var(--shadow-card)]" href={notice.href} key={notice.id}>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">Pinned Notice</p>
              <h2 className="font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)]">{notice.title}</h2>
              <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{notice.summary}</p>
              <p className="text-xs font-medium text-[var(--color-text-secondary)]">{notice.publishedAt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
