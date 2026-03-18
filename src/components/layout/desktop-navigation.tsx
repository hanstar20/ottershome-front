'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils/cn';

import type { NavigationItem } from '@/features/layout/types';

interface DesktopNavigationProps {
  readonly items: readonly NavigationItem[];
}

function isItemActive(pathname: string, href?: string, children?: readonly { href: string }[]): boolean {
  if (href) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return Boolean(children?.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`)));
}

export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="주요 메뉴" className="hidden items-center gap-1 lg:flex">
      {items.map((item) => {
        const active = isItemActive(pathname, item.href, item.children);

        if (item.children && item.children.length > 0) {
          return (
            <div className="group relative" key={item.label}>
              <button
                aria-expanded={active}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition',
                  active
                    ? 'bg-white text-[var(--color-text-primary)] shadow-[var(--shadow-card)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-white/70 hover:text-[var(--color-text-primary)]'
                )}
                type="button"
              >
                {item.label}
              </button>
              <div className="invisible absolute left-1/2 top-full z-30 mt-3 w-80 -translate-x-1/2 rounded-[24px] border border-white/70 bg-white/95 p-3 opacity-0 shadow-[var(--shadow-floating)] transition duration-200 ease-out group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="space-y-2">
                  {item.children.map((child) => {
                    const childActive = pathname === child.href || pathname.startsWith(`${child.href}/`);

                    return (
                      <Link
                        className={cn(
                          'block rounded-[18px] px-4 py-3 transition',
                          childActive
                            ? 'bg-[var(--color-surface-primary)]/35 text-[var(--color-text-primary)]'
                            : 'hover:bg-[var(--color-surface-neutral)] text-[var(--color-text-primary)]'
                        )}
                        href={child.href}
                        key={child.href}
                      >
                        <div className="text-sm font-semibold">{child.label}</div>
                        {child.description ? (
                          <p className="mt-1 text-xs leading-5 text-[var(--color-text-secondary)]">
                            {child.description}
                          </p>
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        }

        return (
          <Link
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition',
              active
                ? 'bg-white text-[var(--color-text-primary)] shadow-[var(--shadow-card)]'
                : 'text-[var(--color-text-secondary)] hover:bg-white/70 hover:text-[var(--color-text-primary)]'
            )}
            href={item.href ?? '/'}
            key={item.label}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
