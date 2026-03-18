import type { FaqItem, PricingSettings, SiteSettings } from '@/types/cms';

import type { InfoPageViewModel } from '../types';

interface MapInfoPageDataInput {
  readonly siteSettings: SiteSettings;
  readonly pricingSettings: PricingSettings | null;
  readonly faqs: readonly FaqItem[];
}

function formatPrice(price?: number | null): string {
  if (typeof price !== 'number') {
    return '문의 바랍니다';
  }

  return `${price.toLocaleString('ko-KR')}원`;
}

function createReservationAction(siteSettings: SiteSettings) {
  if (siteSettings.reservationUrl.trim()) {
    return {
      label: '예약하기',
      href: siteSettings.reservationUrl,
      external: /^https?:\/\//.test(siteSettings.reservationUrl),
    } as const;
  }

  return {
    label: '예약 정보 확인하기',
    href: '/programs',
    external: false,
  } as const;
}

export function mapInfoPageData({
  siteSettings,
  pricingSettings,
  faqs,
}: MapInfoPageDataInput): InfoPageViewModel {
  const reservationAction = createReservationAction(siteSettings);
  const address = siteSettings.address.trim() || '주소는 공지사항 또는 문의를 통해 확인해주세요.';
  const phone = siteSettings.phone.trim() || '연락처 업데이트 예정';
  const weekdayHours = siteSettings.businessHoursWeekday.trim() || '운영시간 확인 필요';
  const weekendHours = siteSettings.businessHoursWeekend.trim() || '운영시간 확인 필요';

  return {
    header: {
      eyebrow: 'Visit Info',
      title: '방문 전에 꼭 필요한 정보를 한 번에 정리한 안내 허브',
      description:
        '운영시간, 요금, 위치, FAQ를 별도 문의 없이 빠르게 확인할 수 있도록 차분한 정보 위계로 구성합니다.',
      pills: ['예약제 운영', '운영시간 확인 권장'],
    },
    quickInfo: {
      cards: [
        {
          id: 'hours',
          label: '운영시간',
          value: weekdayHours,
          description: `주말 ${weekendHours}`,
        },
        {
          id: 'location',
          label: '위치',
          value: address,
          description: '오시는 길과 교통 정보는 아래에서 상세 확인',
        },
        {
          id: 'phone',
          label: '연락처',
          value: phone,
          description: '운영 공지나 문의가 필요할 때 바로 사용할 수 있습니다.',
        },
        {
          id: 'reservation',
          label: '예약',
          value: reservationAction.label,
          description: '프로그램 페이지 또는 예약 링크로 바로 이동',
          cta: reservationAction,
        },
      ],
    },
    pricing: {
      cards: [
        {
          id: 'adult',
          label: '성인',
          price: formatPrice(pricingSettings?.adultPrice),
          description: '기본 입장 기준',
        },
        {
          id: 'teen',
          label: '청소년',
          price: formatPrice(pricingSettings?.teenPrice),
          description: '연령 기준 운영 정책에 따라 달라질 수 있습니다.',
        },
        {
          id: 'child',
          label: '어린이',
          price: formatPrice(pricingSettings?.childPrice),
          description: pricingSettings?.groupPriceNote ?? '단체/추가 비용은 별도 안내될 수 있습니다.',
        },
      ],
      notice:
        pricingSettings?.pricingNotice ?? '요금 정보가 확정되지 않았거나 일부 조정될 수 있어 문의를 권장합니다.',
    },
    businessHours: {
      items: [
        { label: '평일 운영시간', value: weekdayHours },
        { label: '주말 운영시간', value: weekendHours },
        { label: '마지막 입장', value: siteSettings.lastEntryTime?.trim() || '현장 공지 기준' },
      ],
      holidayNotice: siteSettings.holidayNotice?.trim() || '휴무 공지는 공지사항을 통해 안내됩니다.',
    },
    location: {
      address,
      phone,
      transportNote: siteSettings.visitorNotice?.trim() || '방문 전 길찾기와 운영시간을 함께 확인해주세요.',
      mapEmbedUrl: siteSettings.mapEmbedUrl ?? null,
      primaryCta: reservationAction,
      secondaryCta: {
        label: '전화 문의하기',
        href: phone === '연락처 업데이트 예정' ? '/community/notice' : `tel:${phone.replace(/[^\d+]/g, '')}`,
      },
    },
    visitorRules: {
      warningTitle: '방문 전 꼭 확인해주세요',
      warnings: [
        '동물 보호와 안전을 위해 현장 안내에 따라 체험 동선이 조정될 수 있습니다.',
        '준비물과 복장은 예약 또는 공지 기준으로 다시 확인하는 것을 권장합니다.',
      ],
      checklist: [
        '운영시간 확인',
        '예약 여부 확인',
        '교통 및 주차 정보 확인',
      ],
    },
    faq: {
      items: faqs
        .filter((item) => item.isVisible)
        .sort((left, right) => left.sortOrder - right.sortOrder)
        .map((item) => ({
          id: item.id,
          question: item.question,
          answer: item.answer,
        })),
      emptyMessage: '아직 등록된 FAQ가 없어도 문의 또는 공지사항 경로로 바로 이어질 수 있게 구성합니다.',
    },
    bottomCta: {
      title: '마지막으로 예약, 문의, 길찾기 중 다음 행동을 한 번 더 선택할 수 있게 정리합니다',
      description: '정보 확인이 끝난 뒤에도 한 화면에서 다음 행동을 결정할 수 있도록 utility CTA로 마무리합니다.',
      primaryCta: reservationAction,
      secondaryCta: {
        label: '공지사항 보기',
        href: '/community/notice',
      },
    },
  };
}
