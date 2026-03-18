import { ButtonLink } from '@/components/ui/button';

import type { FriendAccountDetailViewModel } from '../types';

interface AccountProfileHeaderProps {
  readonly profile: FriendAccountDetailViewModel['profile'];
  readonly bottomCta: FriendAccountDetailViewModel['bottomCta'];
}

export function AccountProfileHeader({ profile, bottomCta }: AccountProfileHeaderProps) {
  return (
    <section className="px-5 pt-6 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] rounded-[36px] bg-[linear-gradient(180deg,rgba(255,253,247,0.98),rgba(247,240,184,0.18),rgba(168,219,232,0.18))] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:items-center">
          <div className="flex aspect-square items-end justify-center rounded-full bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.98),rgba(244,154,163,0.18))] p-6 font-[var(--font-display)] text-5xl text-[var(--color-text-primary)] shadow-[var(--shadow-badge)]">
            {profile.profileImageLabel}
          </div>
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-secondary)]">{profile.category}</p>
              <h1 className="mt-3 font-[var(--font-display)] text-5xl leading-[0.98] text-[var(--color-text-primary)] sm:text-6xl">{profile.name}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">{profile.summary}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {profile.stats.map((stat) => (
                <div className="rounded-[22px] bg-white/88 px-4 py-4 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={stat.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{stat.label}</p>
                  <p className="mt-2 text-lg font-semibold text-[var(--color-text-primary)]">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={bottomCta.primaryCta.href} variant="primary">{bottomCta.primaryCta.label}</ButtonLink>
              <ButtonLink href={bottomCta.secondaryCta.href} variant="secondary">{bottomCta.secondaryCta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
