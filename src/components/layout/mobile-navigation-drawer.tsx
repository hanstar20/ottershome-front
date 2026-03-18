'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { ButtonLink } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

import type { HeaderViewModel } from '@/features/layout/types';

interface MobileNavigationDrawerProps {
  readonly header: HeaderViewModel;
}

export function MobileNavigationDrawer({ header }: MobileNavigationDrawerProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        aria-controls="mobile-navigation-drawer"
        aria-expanded={open}
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/80 text-[var(--color-text-primary)] shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.08)] transition hover:bg-white lg:hidden"
        onClick={() => setOpen(true)}
        type="button"
      >
        <span className="sr-only">메뉴</span>
        <span className="flex flex-col gap-1.5" aria-hidden="true">
          <span className="block h-0.5 w-5 rounded-full bg-current" />
          <span className="block h-0.5 w-5 rounded-full bg-current" />
          <span className="block h-0.5 w-5 rounded-full bg-current" />
        </span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            aria-label="메뉴 닫기"
            className="absolute inset-0 bg-[rgba(42,64,80,0.38)]"
            onClick={() => setOpen(false)}
            type="button"
          />
          <aside
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-[var(--color-surface-neutral)] px-5 pb-6 pt-5 shadow-[var(--shadow-floating)]"
            id="mobile-navigation-drawer"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[color:rgba(42,64,80,0.08)] pb-5">
              <div>
                <p className="font-[var(--font-display)] text-2xl text-[var(--color-text-primary)]">
                  {header.brandName}
                </p>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{header.brandTagline}</p>
              </div>
              <button
                aria-label="메뉴 닫기"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.08)]"
                onClick={() => setOpen(false)}
                type="button"
              >
                ✕
              </button>
            </div>

            <nav aria-label="모바일 메뉴" className="flex-1 py-6">
              <div className="space-y-3">
                {header.navItems.map((item) => {
                  const active = item.href
                    ? pathname === item.href || pathname.startsWith(`${item.href}/`)
                    : Boolean(
                        item.children?.some(
                          (child) => pathname === child.href || pathname.startsWith(`${child.href}/`)
                        )
                      );

                  if (item.children) {
                    return (
                      <div
                        className="rounded-[24px] border border-[color:rgba(42,64,80,0.08)] bg-white/70 p-2"
                        key={item.label}
                      >
                        <button
                          aria-expanded={communityOpen}
                          className={cn(
                            'flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left text-base font-semibold transition',
                            active ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'
                          )}
                          onClick={() => setCommunityOpen((current) => !current)}
                          type="button"
                        >
                          <span>{item.label}</span>
                          <span aria-hidden="true">{communityOpen ? '−' : '+'}</span>
                        </button>
                        {communityOpen ? (
                          <div className="space-y-2 px-2 pb-2">
                            {item.children.map((child) => {
                              const childActive = pathname === child.href || pathname.startsWith(`${child.href}/`);

                              return (
                                <Link
                                  className={cn(
                                    'block rounded-[18px] px-4 py-3 transition',
                                    childActive
                                      ? 'bg-[var(--color-surface-primary)]/30 text-[var(--color-text-primary)]'
                                      : 'bg-[var(--color-surface-neutral)] text-[var(--color-text-primary)]'
                                  )}
                                  href={child.href}
                                  key={child.href}
                                  onClick={() => setOpen(false)}
                                >
                                  <span className="block text-sm font-semibold">{child.label}</span>
                                  {child.description ? (
                                    <span className="mt-1 block text-xs leading-5 text-[var(--color-text-secondary)]">
                                      {child.description}
                                    </span>
                                  ) : null}
                                </Link>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  }

                  return (
                    <Link
                      className={cn(
                        'flex min-h-14 items-center rounded-[24px] border px-5 text-base font-semibold transition',
                        active
                          ? 'border-[color:rgba(42,64,80,0.08)] bg-white text-[var(--color-text-primary)] shadow-[var(--shadow-card)]'
                          : 'border-transparent bg-white/70 text-[var(--color-text-secondary)]'
                      )}
                      href={item.href ?? '/'}
                      key={item.label}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </nav>

            <div className="space-y-3 border-t border-[color:rgba(42,64,80,0.08)] pt-5">
              <ButtonLink
                external={header.primaryCta.external}
                href={header.primaryCta.href}
                onClick={() => setOpen(false)}
                variant="primary"
              >
                {header.primaryCta.label}
              </ButtonLink>
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                방문 전에 운영시간과 예약 방식을 먼저 확인할 수 있게 공통 레이아웃을 구성했습니다.
              </p>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
