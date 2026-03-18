import { Badge } from '@/components/ui/badge';

import type { NoticeBarViewModel } from '@/features/layout/types';

interface GlobalNoticeBarProps {
  readonly noticeBar: NoticeBarViewModel | null;
}

export function GlobalNoticeBar({ noticeBar }: GlobalNoticeBarProps) {
  if (!noticeBar) {
    return null;
  }

  const content = (
    <div className="mx-auto flex max-w-[var(--layout-wide-max-width)] items-center justify-center gap-3 px-5 py-3 text-center md:px-6 xl:px-8">
      <Badge className="bg-white/70">{noticeBar.label}</Badge>
      <span className="text-sm font-medium text-[var(--color-text-primary)]">{noticeBar.title}</span>
    </div>
  );

  return (
    <div className="border-b border-[color:rgba(42,64,80,0.08)] bg-[var(--color-surface-secondary)]/80 backdrop-blur">
      {noticeBar.href ? (
        <a className="block" href={noticeBar.href}>
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}
