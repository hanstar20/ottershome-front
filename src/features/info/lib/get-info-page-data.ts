import { getFaqItems, getPricingSettings, getSiteSettings } from '@/lib/sanity/queries';

import type { InfoPageViewModel } from '../types';
import { mapInfoPageData } from './map-info-page-data';

function getFallbackSiteSettings() {
  return {
    businessHoursWeekday: '11:00 - 19:00',
    businessHoursWeekend: '10:30 - 19:30',
    lastEntryTime: '18:00',
    holidayNotice: '휴무 공지는 공지사항에서 확인해주세요.',
    address: '서울 근교 체험 공간 예정 주소',
    phone: '010-0000-0000',
    mapEmbedUrl: null,
    reservationUrl: '/programs',
    visitorNotice: '방문 전 예약과 운영시간을 먼저 확인해주세요.',
  } as const;
}

export async function getInfoPageData(): Promise<InfoPageViewModel> {
  const [siteSettings, pricingSettings, faqs] = await Promise.all([
    getSiteSettings(),
    getPricingSettings(),
    getFaqItems(),
  ]);

  return mapInfoPageData({
    siteSettings: siteSettings ?? getFallbackSiteSettings(),
    pricingSettings,
    faqs,
  });
}
