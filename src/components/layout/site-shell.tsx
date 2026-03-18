import type { PropsWithChildren } from 'react';

import type { SiteLayoutViewModel } from '@/features/layout/types';

import { GlobalNoticeBar } from './global-notice-bar';
import { NoticePopupController } from './notice-popup-controller';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

interface SiteShellProps extends PropsWithChildren {
  readonly layout: SiteLayoutViewModel;
}

export function SiteShell({ layout, children }: SiteShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-surface-neutral)] text-[var(--color-text-primary)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(circle_at_top_left,rgba(168,219,232,0.62),transparent_48%),radial-gradient(circle_at_top_right,rgba(247,240,184,0.78),transparent_42%),linear-gradient(180deg,rgba(255,253,247,0.9),rgba(255,253,247,0.96))]" />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-text-primary)] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        href="#main-content"
      >
        본문 바로가기
      </a>
      <GlobalNoticeBar noticeBar={layout.noticeBar} />
      <SiteHeader header={layout.header} />
      <NoticePopupController popupNotice={layout.popupNotice} />
      <main id="main-content">{children}</main>
      <SiteFooter footer={layout.footer} />
    </div>
  );
}
