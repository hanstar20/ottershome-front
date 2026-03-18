import { describe, expect, it } from 'vitest';

import type { FaqItem, PricingSettings, SiteSettings } from '@/types/cms';

import { mapInfoPageData } from './map-info-page-data';

describe('mapInfoPageData', () => {
  it('site/pricing/faq 데이터를 이용 안내 뷰모델로 정규화한다', () => {
    const siteSettings: SiteSettings = {
      businessHoursWeekday: '11:00 - 19:00',
      businessHoursWeekend: '10:30 - 19:30',
      lastEntryTime: '18:00',
      holidayNotice: '매월 마지막 주 화요일 휴무',
      address: '서울 근교 이웃집수달',
      phone: '010-1234-5678',
      mapEmbedUrl: 'https://maps.example.com/embed',
      reservationUrl: 'https://booking.example.com',
      visitorNotice: '방문 전 예약과 운영시간 확인을 권장합니다.',
    };

    const pricingSettings: PricingSettings = {
      adultPrice: 32000,
      teenPrice: 28000,
      childPrice: 24000,
      groupPriceNote: '단체 방문은 사전 문의',
      programPriceNotes: [{ label: '기본 체험', value: '입장료 포함' }],
      pricingNotice: '세부 요금은 현장 운영에 따라 달라질 수 있습니다.',
    };

    const faqs: readonly FaqItem[] = [
      {
        id: 'faq-2',
        question: '주차가 가능한가요?',
        answer: '현장 상황에 따라 안내가 달라질 수 있습니다.',
        sortOrder: 2,
        isVisible: true,
      },
      {
        id: 'faq-1',
        question: '예약 없이 방문 가능한가요?',
        answer: '운영 공지에 따라 달라질 수 있으므로 사전 확인을 권장합니다.',
        sortOrder: 1,
        isVisible: true,
      },
      {
        id: 'faq-hidden',
        question: '숨김 질문',
        answer: '노출되면 안 됩니다.',
        sortOrder: 3,
        isVisible: false,
      },
    ];

    const result = mapInfoPageData({ faqs, pricingSettings, siteSettings });

    expect(result.quickInfo.cards).toHaveLength(4);
    expect(result.pricing.cards[0]?.price).toContain('32,000');
    expect(result.businessHours.items).toHaveLength(3);
    expect(result.location.mapEmbedUrl).toBe('https://maps.example.com/embed');
    expect(result.faq.items.map((item: { question: string }) => item.question)).toEqual([
      '예약 없이 방문 가능한가요?',
      '주차가 가능한가요?',
    ]);
    expect(result.bottomCta.primaryCta.href).toBe('https://booking.example.com');
  });

  it('지도/예약/요금/FAQ 누락 시 fallback 구조를 만든다', () => {
    const result = mapInfoPageData({
      faqs: [],
      pricingSettings: null,
      siteSettings: {
        businessHoursWeekday: '',
        businessHoursWeekend: '',
        lastEntryTime: null,
        holidayNotice: null,
        address: '',
        phone: '',
        mapEmbedUrl: null,
        reservationUrl: '',
        visitorNotice: null,
      },
    });

    expect(result.quickInfo.cards[0]?.value).toContain('확인');
    expect(result.pricing.cards[0]?.price).toContain('문의');
    expect(result.location.mapEmbedUrl).toBeNull();
    expect(result.location.primaryCta.href).toBe('/programs');
    expect(result.faq.emptyMessage).toContain('문의');
    expect(result.bottomCta.primaryCta.label).toBe('예약 정보 확인하기');
  });
});
