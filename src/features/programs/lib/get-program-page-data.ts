import { getFaqItems, getPricingSettings, getSiteSettings } from '@/lib/sanity/queries';

import type { ProgramsPageViewModel } from '../types';
import { mapProgramPageData } from './map-program-page-data';

function getFallbackSiteSettings() {
  return {
    businessHoursWeekday: '11:00 - 19:00',
    businessHoursWeekend: '10:30 - 19:30',
    lastEntryTime: '18:00',
    holidayNotice: '휴무 공지는 공지사항에서 확인해주세요.',
    address: '서울 근교 체험 공간 예정 주소',
    phone: '010-0000-0000',
    mapEmbedUrl: null,
    reservationUrl: '/info',
    visitorNotice: '예약 링크가 준비 중이면 이용안내와 문의를 먼저 확인해주세요.',
  } as const;
}

export async function getProgramPageData(): Promise<ProgramsPageViewModel> {
  const [siteSettings, pricingSettings, faqs] = await Promise.all([
    getSiteSettings(),
    getPricingSettings(),
    getFaqItems(),
  ]);

  return mapProgramPageData({
    siteSettings: siteSettings ?? getFallbackSiteSettings(),
    pricingSettings,
    faqs,
  });
}
