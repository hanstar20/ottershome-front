import type { Metadata } from 'next';

import { Badge } from '@/components/ui/badge';
import { ButtonLink } from '@/components/ui/button';

interface PagePlaceholderAction {
  readonly label: string;
  readonly href: string;
  readonly variant?: 'primary' | 'secondary';
}

interface PagePlaceholderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly notes: readonly string[];
  readonly actions?: readonly PagePlaceholderAction[];
}

export function createPageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
  };
}

export function PagePlaceholder({
  eyebrow,
  title,
  description,
  notes,
  actions = [],
}: PagePlaceholderProps) {
  return (
    <section className="mx-auto max-w-[var(--layout-content-max-width)] py-8 sm:py-12">
      <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[var(--shadow-card)] backdrop-blur sm:p-10">
        <div className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(135deg,rgba(168,219,232,0.35),rgba(247,240,184,0.28),rgba(244,154,163,0.18))]" />
        <div className="relative space-y-6">
          <Badge>{eyebrow}</Badge>
          <div className="max-w-3xl space-y-3">
            <h1 className="font-[var(--font-display)] text-4xl leading-tight text-[var(--color-text-primary)] sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">
              {description}
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {notes.map((note) => (
              <div
                key={note}
                className="rounded-[24px] bg-[var(--color-surface-neutral)] px-5 py-4 text-sm leading-6 text-[var(--color-text-secondary)] ring-1 ring-[color:rgba(42,64,80,0.06)]"
              >
                {note}
              </div>
            ))}
          </div>
          {actions.length > 0 ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              {actions.map((action) => (
                <ButtonLink
                  key={`${action.label}-${action.href}`}
                  href={action.href}
                  variant={action.variant ?? 'primary'}
                >
                  {action.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
