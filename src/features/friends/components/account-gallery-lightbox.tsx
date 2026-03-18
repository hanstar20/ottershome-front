'use client';

import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

import type { FriendAccountDetailViewModel } from '../types';

interface AccountGalleryLightboxProps {
  readonly items: FriendAccountDetailViewModel['gallery']['items'];
}

export function AccountGalleryLightbox({ items }: AccountGalleryLightboxProps) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeItemId) ?? null,
    [activeItemId, items]
  );

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article className="overflow-hidden rounded-[28px] bg-white/92 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={item.id}>
            <button
              aria-label={`${item.imageLabel} 보기`}
              className="block w-full text-left"
              onClick={() => setActiveItemId(item.id)}
              type="button"
            >
              <div className="flex aspect-square items-end rounded-t-[28px] bg-[linear-gradient(135deg,rgba(168,219,232,0.84),rgba(255,253,247,0.98))] p-4 text-sm font-semibold text-[var(--color-text-primary)] transition hover:brightness-[1.02]">
                {item.imageLabel}
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">{item.caption}</h3>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span className="rounded-full bg-[var(--color-surface-neutral)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      <Modal
        className="max-w-2xl"
        description={activeItem?.caption}
        onClose={() => setActiveItemId(null)}
        open={activeItem !== null}
        title={activeItem?.imageLabel ?? '대표 순간'}
      >
        {activeItem ? (
          <div className="space-y-5">
            <div className="flex min-h-[20rem] items-end rounded-[28px] bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.98),rgba(168,219,232,0.24))] p-6 text-lg font-semibold text-[var(--color-text-primary)]">
              {activeItem.imageLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeItem.tags.map((tag) => (
                <span className="rounded-full bg-[var(--color-surface-neutral)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setActiveItemId(null)} variant="secondary">
                닫기
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
