import Link from 'next/link';

import type { FriendDirectoryCardViewModel } from '../types';

interface AnimalAccountCardProps {
  readonly account: FriendDirectoryCardViewModel;
  readonly emphasis?: 'featured' | 'normal';
}

export function AnimalAccountCard({ account, emphasis = 'normal' }: AnimalAccountCardProps) {
  const isFeatured = emphasis === 'featured';

  return (
    <Link
      className={`group block overflow-hidden rounded-[32px] shadow-[var(--shadow-card)] transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-floating)] ${
        isFeatured
          ? 'bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.98),rgba(244,154,163,0.18))]'
          : 'bg-white/90 ring-1 ring-[color:rgba(42,64,80,0.06)]'
      }`}
      href={`/friends/${account.slug}`}
    >
      <div className="space-y-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{account.category}</p>
            <h3 className="mt-2 font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)]">{account.name}</h3>
          </div>
          {account.featuredLabel ? (
            <span className="rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-card)]">
              {account.featuredLabel}
            </span>
          ) : null}
        </div>

        <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{account.summary}</p>

        <div className="flex flex-wrap gap-2">
          {account.memberNames.map((memberName) => (
            <span className="rounded-full bg-[var(--color-surface-neutral)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={memberName}>
              {memberName}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {account.previewImages.map((previewImage) => (
            <div className="flex aspect-square items-end rounded-[20px] bg-[linear-gradient(135deg,rgba(168,219,232,0.85),rgba(255,253,247,0.96))] p-3 text-xs font-semibold text-[var(--color-text-primary)]" key={previewImage}>
              {previewImage}
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
