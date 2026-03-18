import { cn } from '@/lib/utils/cn';

interface ExternalLinkChipProps {
  readonly label: string;
  readonly href: string;
  readonly className?: string;
}

export function ExternalLinkChip({ label, href, className }: ExternalLinkChipProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-10 items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.08)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:ring-offset-2',
        className
      )}
      href={href}
      rel="noreferrer noopener"
      target="_blank"
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
