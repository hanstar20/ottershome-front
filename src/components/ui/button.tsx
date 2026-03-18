import Link from 'next/link';
import type { ButtonHTMLAttributes, MouseEventHandler, PropsWithChildren } from 'react';

import { cn } from '@/lib/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface SharedButtonProps {
  readonly variant?: ButtonVariant;
  readonly className?: string;
}

interface ButtonLinkProps extends PropsWithChildren<SharedButtonProps> {
  readonly href: string;
  readonly external?: boolean;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & SharedButtonProps;

const variantClassNames: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent-primary)] text-[var(--color-text-primary)] shadow-[var(--shadow-badge)] hover:-translate-y-0.5 hover:brightness-[1.02]',
  secondary:
    'bg-white/90 text-[var(--color-text-primary)] ring-1 ring-[color:var(--color-border-soft)] hover:-translate-y-0.5 hover:bg-white',
  ghost:
    'bg-transparent text-[var(--color-text-primary)] ring-1 ring-[color:rgba(42,64,80,0.16)] hover:bg-white/70',
};

function getBaseClassName(variant: ButtonVariant, className?: string): string {
  return cn(
    'inline-flex min-h-11 items-center justify-center rounded-[var(--radius-button)] px-5 py-3 text-sm font-semibold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:ring-offset-2',
    variantClassNames[variant],
    className
  );
}

export function ButtonLink({
  href,
  external = false,
  variant = 'primary',
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  const finalClassName = getBaseClassName(variant, className);

  if (external) {
    return (
      <a
        className={finalClassName}
        href={href}
        onClick={onClick}
        rel="noreferrer noopener"
        target="_blank"
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={finalClassName} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}

export function Button({
  type = 'button',
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={getBaseClassName(variant, className)} type={type} {...props}>
      {children}
    </button>
  );
}
