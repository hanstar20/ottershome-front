import type { FaqItem, PopupNotice, PricingSettings, SiteSettings } from '@/types/cms';
import type { Notice } from '@/types/cms';

import { isSanityConfigured } from './client';

export async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  return null;
}

export async function getPopupNotice(): Promise<PopupNotice | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  return null;
}

export async function getPricingSettings(): Promise<PricingSettings | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  return null;
}

export async function getFaqItems(): Promise<readonly FaqItem[]> {
  if (!isSanityConfigured()) {
    return [];
  }

  return [];
}

export async function getNotices(): Promise<readonly Notice[]> {
  if (!isSanityConfigured()) {
    return [];
  }

  return [];
}
