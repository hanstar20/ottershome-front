import { fallbackNotices } from '@/data/community/notice-fallback';
import { getNotices, getSiteSettings } from '@/lib/sanity/queries';

import type { CommunityNoticePageViewModel } from '../types';
import { mapCommunityNoticeData } from './map-community-data';

export async function getCommunityNoticePageData(): Promise<CommunityNoticePageViewModel> {
  const [notices, siteSettings] = await Promise.all([getNotices(), getSiteSettings()]);

  return mapCommunityNoticeData({
    notices: notices.length > 0 ? notices : fallbackNotices,
    reservationUrl: siteSettings?.reservationUrl ?? '/programs',
  });
}
