import { getPopupNotice, getSiteSettings } from '@/lib/sanity/queries';

import type { SiteLayoutViewModel } from '../types';
import { mapLayoutData } from './map-layout-data';

export async function getLayoutData(): Promise<SiteLayoutViewModel> {
  const [siteSettings, popupNotice] = await Promise.all([
    getSiteSettings(),
    getPopupNotice(),
  ]);

  return mapLayoutData({ siteSettings, popupNotice });
}
