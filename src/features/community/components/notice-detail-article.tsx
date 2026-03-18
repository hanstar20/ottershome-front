import Link from 'next/link';

import type { CommunityNoticeDetailViewModel } from '../types';

interface NoticeDetailArticleProps {
  readonly article: CommunityNoticeDetailViewModel['article'];
}

export function NoticeDetailArticle({ article }: NoticeDetailArticleProps) {
  return (
    <article className="px-5 py-12 md:px-6 xl:px-8">
      <div className="mx-auto max-w-3xl rounded-[32px] bg-white/92 p-6 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)] sm:p-8 lg:p-10">
        <div className="space-y-4 border-b border-[color:rgba(42,64,80,0.06)] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{article.publishedAt}</p>
          <h2 className="font-[var(--font-display)] text-5xl leading-[1.02] text-[var(--color-text-primary)]">{article.title}</h2>
          {article.summary ? <p className="text-base leading-7 text-[var(--color-text-secondary)]">{article.summary}</p> : null}
        </div>
        <div className="space-y-6 py-8 text-base leading-8 text-[var(--color-text-primary)]">
          <p>{article.body}</p>
        </div>
        <Link className="inline-flex rounded-full bg-[var(--color-surface-neutral)] px-4 py-3 text-sm font-semibold text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.08)]" href="/community/notice">
          목록으로 돌아가기
        </Link>
      </div>
    </article>
  );
}
