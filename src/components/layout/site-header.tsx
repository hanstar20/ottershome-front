import Link from 'next/link';

import { ButtonLink } from '@/components/ui/button';

import type { HeaderViewModel } from '@/features/layout/types';

import { DesktopNavigation } from './desktop-navigation';
import { MobileNavigationDrawer } from './mobile-navigation-drawer';

interface SiteHeaderProps {
  readonly header: HeaderViewModel;
}

export function SiteHeader({ header }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 px-5 py-4 md:px-6 xl:px-8">
      <div className="mx-auto flex max-w-[var(--layout-wide-max-width)] items-center justify-between gap-4 rounded-[28px] border border-white/70 bg-[rgba(255,253,247,0.82)] px-4 py-3 shadow-[var(--shadow-floating)] backdrop-blur xl:px-6">
        <Link className="min-w-0" href={header.homeHref}>
          <span className="block font-[var(--font-display)] text-2xl leading-none text-[var(--color-text-primary)] sm:text-3xl">
            {header.brandName}
          </span>
          <span className="mt-1 hidden text-xs uppercase tracking-[0.18em] text-[var(--color-accent-secondary)] sm:block">
            {header.brandTagline}
          </span>
        </Link>

        <DesktopNavigation items={header.navItems} />

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <ButtonLink
              external={header.primaryCta.external}
              href={header.primaryCta.href}
              variant="primary"
            >
              {header.primaryCta.label}
            </ButtonLink>
          </div>
          <MobileNavigationDrawer header={header} />
        </div>
      </div>
    </header>
  );
}
