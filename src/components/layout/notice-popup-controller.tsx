'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { Button, ButtonLink } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

import type { PopupNoticeViewModel } from '@/features/layout/types';

interface NoticePopupControllerProps {
  readonly popupNotice: PopupNoticeViewModel | null;
}

const STORAGE_KEY = 'ottershome:notice-popup-dismissed-until';
const ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

function getDismissedUntil(): number {
  if (typeof window === 'undefined') {
    return 0;
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY);
  if (!storedValue) {
    return 0;
  }

  const parsedValue = Number(storedValue);

  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

export function NoticePopupController({ popupNotice }: NoticePopupControllerProps) {
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);
  const [canOpen, setCanOpen] = useState(false);
  const [manuallyClosed, setManuallyClosed] = useState(false);

  const shouldRender = useMemo(
    () => pathname === '/' && popupNotice?.enabled,
    [pathname, popupNotice?.enabled]
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsMounted(true);
      setCanOpen(Boolean(shouldRender && getDismissedUntil() < Date.now()));
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [shouldRender]);

  if (!shouldRender || !popupNotice) {
    return null;
  }

  const open = isMounted && canOpen && !manuallyClosed;

  return (
    <Modal
      className="max-w-lg bg-[linear-gradient(180deg,rgba(255,253,247,0.98),rgba(247,240,184,0.95))]"
      description={popupNotice.message}
      onClose={() => setManuallyClosed(true)}
      open={open}
      title={popupNotice.title ?? '공지'}
    >
      <div className="space-y-5">
        {popupNotice.message ? (
          <p className="rounded-[24px] bg-white/80 px-5 py-4 text-sm leading-6 text-[var(--color-text-secondary)] ring-1 ring-[color:rgba(42,64,80,0.08)]">
            {popupNotice.message}
          </p>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          {popupNotice.action ? (
            <ButtonLink
              external={popupNotice.action.external}
              href={popupNotice.action.href}
              variant="primary"
            >
              {popupNotice.action.label}
            </ButtonLink>
          ) : null}
          <Button
            onClick={() => {
              window.localStorage.setItem(
                STORAGE_KEY,
                String(Date.now() + ONE_DAY_IN_MILLISECONDS)
              );
              setManuallyClosed(true);
            }}
            variant="secondary"
          >
            오늘 하루 보지 않기
          </Button>
          <Button onClick={() => setManuallyClosed(true)} variant="ghost">
            닫기
          </Button>
        </div>
      </div>
    </Modal>
  );
}
