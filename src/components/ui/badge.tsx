import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils/cn';

interface BadgeProps extends PropsWithChildren {
  readonly className?: string;
}

export function Badge({ className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-secondary)] ring-1 ring-[color:rgba(111,148,166,0.18)] backdrop-blur',
        className
      )}
    >
      {children}
    </span>
  );
}
