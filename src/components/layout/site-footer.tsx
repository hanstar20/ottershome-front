import Link from 'next/link';

import { ExternalLinkChip } from '@/components/shared/external-link-chip';

import type { FooterViewModel } from '@/features/layout/types';

interface SiteFooterProps {
  readonly footer: FooterViewModel;
}

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="mt-16 border-t border-[color:rgba(42,64,80,0.08)] bg-[rgba(255,253,247,0.82)] px-5 py-10 backdrop-blur md:px-6 xl:px-8">
      <div className="mx-auto grid max-w-[var(--layout-wide-max-width)] gap-8 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <div>
            <p className="font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
              {footer.brandLabel}
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-[var(--color-text-secondary)]">
              {footer.summary}
            </p>
          </div>
          <div className="grid gap-3">
            {footer.infoItems.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm leading-6 text-[var(--color-text-primary)]">{item.value}</dd>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">
            Quick Links
          </p>
          <div className="grid gap-3">
            {footer.quickLinks.map((link) => (
              <Link
                className="text-sm font-medium text-[var(--color-text-primary)] transition hover:text-[var(--color-accent-secondary)]"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-secondary)]">
            External
          </p>
          <div className="flex flex-wrap gap-3">
            {footer.externalLinks.map((link) =>
              link.external ? (
                <ExternalLinkChip href={link.href} key={link.href} label={link.label} />
              ) : (
                <Link
                  className="inline-flex min-h-10 items-center rounded-full bg-white/75 px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.08)] transition hover:-translate-y-0.5 hover:bg-white"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
