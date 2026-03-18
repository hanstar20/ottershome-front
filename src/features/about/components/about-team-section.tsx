import { SectionHeading } from '@/components/ui/section-heading';

import type { AboutPageViewModel } from '../types';

interface AboutTeamSectionProps {
  readonly team: AboutPageViewModel['team'];
}

export function AboutTeamSection({ team }: AboutTeamSectionProps) {
  return (
    <section className="px-5 py-16 md:px-6 xl:px-8">
      <div className="mx-auto max-w-[var(--layout-wide-max-width)] space-y-8">
        <SectionHeading description={team.description} eyebrow={team.eyebrow} title={team.title} />
        {team.members.length === 0 ? (
          <div className="rounded-[28px] bg-white/88 px-5 py-6 text-sm leading-7 text-[var(--color-text-secondary)] shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]">
            {team.emptyMessage}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {team.members.map((member) => (
              <article className="rounded-[28px] bg-white/92 p-5 shadow-[var(--shadow-card)] ring-1 ring-[color:rgba(42,64,80,0.06)]" key={member.id}>
                <div className="flex h-40 items-end rounded-[24px] bg-[linear-gradient(135deg,rgba(168,219,232,0.2),rgba(255,253,247,0.96),rgba(247,240,184,0.36))] p-5 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">
                  {member.photoLabel}
                </div>
                <div className="mt-5 space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-secondary)]">{member.role}</p>
                    <h3 className="mt-2 font-[var(--font-display)] text-3xl text-[var(--color-text-primary)]">{member.name}</h3>
                  </div>
                  <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{member.summary}</p>
                  <p className="rounded-[22px] bg-[var(--color-surface-neutral)] px-4 py-3 text-sm leading-6 text-[var(--color-text-primary)]">
                    {member.philosophy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
