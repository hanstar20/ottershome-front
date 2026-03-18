'use client';

import { useEffect, useRef } from 'react';
import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils/cn';

interface ModalProps extends PropsWithChildren {
  readonly open: boolean;
  readonly title: string;
  readonly description?: string;
  readonly onClose: () => void;
  readonly className?: string;
}

const FOCUSABLE_SELECTORS = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function Modal({
  open,
  title,
  description,
  onClose,
  className,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    const focusableElements = dialog?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
    const firstFocusableElement = focusableElements?.[0] ?? dialog;

    firstFocusableElement?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (!dialog) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const elements = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS);
      if (elements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      }

      if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:px-6">
      <button
        aria-label="팝업 닫기"
        className="absolute inset-0 bg-[rgba(42,64,80,0.42)] backdrop-blur-sm"
        onClick={onClose}
        type="button"
      />
      <div
        aria-describedby={description ? 'modal-description' : undefined}
        aria-labelledby="modal-title"
        aria-modal="true"
        className={cn(
          'relative z-10 w-full max-w-xl rounded-[32px] bg-[var(--color-surface-neutral)] p-6 shadow-[var(--shadow-floating)] ring-1 ring-[color:rgba(42,64,80,0.08)] sm:p-8',
          className
        )}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <div className="space-y-3">
          <div className="space-y-2 pr-10">
            <h2
              className="font-[var(--font-display)] text-2xl leading-tight text-[var(--color-text-primary)]"
              id="modal-title"
            >
              {title}
            </h2>
            {description ? (
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]" id="modal-description">
                {description}
              </p>
            ) : null}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
