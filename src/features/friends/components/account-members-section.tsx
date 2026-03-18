import { SectionHeading } from '@/components/ui/section-heading';

import type { FriendAccountDetailViewModel } from '../types';

interface AccountMembersSectionProps {
  readonly members: FriendAccountDetailViewModel['members'];
}

export function AccountMembersSection({ members }: AccountMembersSectionProps) {
  return (
    <section className="px-5 py-12 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading eyebrow="Members" title="같은 계정 안의 멤버들을 compact card로 소개합니다" description="멤버 카드는 별도 클릭 확장 없이 이름, 성격, 한 줄 TMI만으로 이해되게 구성합니다." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <article className="rounded-[28px] bg-white/92 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={member.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{member.nickname ?? 'Member'}</p>
                  <h3 className="mt-2 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">{member.name}</h3>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(247,240,184,0.92),rgba(255,253,247,0.98),rgba(168,219,232,0.22))] text-sm font-semibold text-[var(--color-text-primary)]">
                  {member.imageLabel}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {member.traits.map((trait) => (
                  <span className="rounded-full bg-[var(--color-surface-neutral)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)]" key={trait}>
                    {trait}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">{member.tmi}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
