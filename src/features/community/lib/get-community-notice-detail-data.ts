import { fallbackNotices } from '@/data/community/notice-fallback';
import { getNotices, getSiteSettings } from '@/lib/sanity/queries';

import type { CommunityNoticeDetailViewModel } from '../types';
import { mapCommunityNoticeDetailData } from './map-community-data';

export async function getCommunityNoticeDetailData(noticeId: string): Promise<CommunityNoticeDetailViewModel | null> {
  const [notices, siteSettings] = await Promise.all([getNotices(), getSiteSettings()]);
  const source = notices.length > 0 ? notices : fallbackNotices;
  const notice = source.find((item) => item.id === noticeId && item.isVisible);

  if (!notice) {
    return null;
  }

  return mapCommunityNoticeDetailData({
    notice,
    reservationUrl: siteSettings?.reservationUrl ?? '/programs',
  });
}
