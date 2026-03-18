import { describe, expect, it } from 'vitest';

import type { FaqItem, SiteSettings } from '@/types/cms';

import { mapProgramPageData } from './map-program-page-data';

interface PricingSettings {
  readonly adultPrice: number;
  readonly teenPrice?: number | null;
  readonly childPrice?: number | null;
  readonly groupPriceNote?: string | null;
  readonly programPriceNotes: Array<{ label: string; value: string }>;
  readonly pricingNotice?: string | null;
}

describe('mapProgramPageData', () => {
  it('CMS 데이터와 코드 구조를 합쳐 프로그램 페이지 뷰모델을 만든다', () => {
    const siteSettings: SiteSettings = {
      businessHoursWeekday: '11:00 - 19:00',
      businessHoursWeekend: '10:30 - 19:30',
      lastEntryTime: '18:00',
      holidayNotice: '휴무일은 공지사항에서 확인',
      address: '서울 근교 이웃집수달',
      phone: '010-1234-5678',
      mapEmbedUrl: null,
      reservationUrl: 'https://booking.example.com',
      visitorNotice: '방문 전 예약 권장',
    };

    const pricingSettings: PricingSettings = {
      adultPrice: 32000,
      teenPrice: 28000,
      childPrice: 24000,
      groupPriceNote: '단체 방문은 별도 문의',
      programPriceNotes: [
        { label: '수달과 수영', value: '추가 비용 별도 안내' },
        { label: '기본 체험', value: '입장료 포함' },
      ],
      pricingNotice: '프로그램별 상세 요금은 예약 단계에서 다시 확인됩니다.',
    };

    const faqs: readonly FaqItem[] = [
      {
        id: 'faq-1',
        question: '비가 와도 운영하나요?',
        answer: '운영 상황에 따라 일부 체험 방식이 조정될 수 있습니다.',
        sortOrder: 2,
        isVisible: true,
      },
      {
        id: 'faq-2',
        question: '준비물은 무엇인가요?',
        answer: '수영 체험 시 필요한 준비물은 예약 후 다시 안내됩니다.',
        sortOrder: 1,
        isVisible: true,
      },
      {
        id: 'faq-hidden',
        question: '숨김 FAQ',
        answer: '보이면 안 됩니다.',
        sortOrder: 3,
        isVisible: false,
      },
    ];

    const result = mapProgramPageData({
      faqs,
      pricingSettings,
      siteSettings,
    });

    expect(result.hero.primaryCta.href).toBe('https://booking.example.com');
    expect(result.overview.cards).toHaveLength(2);
    expect(result.specialExperience.flowSteps).toHaveLength(6);
    expect(
      result.specialExperience.infoCards.some((card: { title: string }) => card.title === '참가 조건')
    ).toBe(true);
    expect(result.faq.items.map((item: { question: string }) => item.question)).toEqual([
      '준비물은 무엇인가요?',
      '비가 와도 운영하나요?',
    ]);
    expect(result.bottomCta.primaryCta.external).toBe(true);
  });

  it('예약 링크와 가격 정보가 부족할 때 fallback 문구를 만든다', () => {
    const result = mapProgramPageData({
      faqs: [],
      pricingSettings: null,
      siteSettings: {
        businessHoursWeekday: '11:00 - 19:00',
        businessHoursWeekend: '10:30 - 19:30',
        lastEntryTime: null,
        holidayNotice: null,
        address: '주소 업데이트 예정',
        phone: '연락처 업데이트 예정',
        mapEmbedUrl: null,
        reservationUrl: '',
        visitorNotice: null,
      },
    });

    expect(result.hero.primaryCta.href).toBe('/info');
    expect(result.hero.primaryCta.label).toBe('예약 준비 상태 확인하기');
    expect(result.specialExperience.priceSummary).toContain('문의');
    expect(result.faq.items).toHaveLength(0);
    expect(result.bookingGuide.secondaryCta?.label).toBe('전화 문의하기');
  });
});
