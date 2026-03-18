import type { FaqItem, PricingSettings, SiteSettings } from '@/types/cms';

import type { ProgramsPageViewModel } from '../types';

interface MapProgramPageDataInput {
  readonly siteSettings: SiteSettings;
  readonly pricingSettings: PricingSettings | null;
  readonly faqs: readonly FaqItem[];
}

function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function getReservationAction(siteSettings: SiteSettings) {
  if (siteSettings.reservationUrl.trim().length > 0) {
    return {
      label: '지금 바로 예약하기',
      href: siteSettings.reservationUrl,
      external: isExternalUrl(siteSettings.reservationUrl),
    } as const;
  }

  return {
    label: '예약 준비 상태 확인하기',
    href: '/info',
    external: false,
  } as const;
}

export function mapProgramPageData({
  siteSettings,
  pricingSettings,
  faqs,
}: MapProgramPageDataInput): ProgramsPageViewModel {
  const reservationAction = getReservationAction(siteSettings);

  return {
    hero: {
      eyebrow: 'Otter Swim Program',
      title: '크림 밴드 위에서 먼저 기대감을 만들고, 아래에서 실무 정보를 정리합니다',
      description:
        '프로그램 구조와 예약 흐름을 한 번에 이해할 수 있도록, 상단은 포스터처럼 강하게 보여주고 하단은 읽기 쉬운 정보 카드로 정리합니다.',
      badges: ['100% 예약 중심 운영', '특별 체험 우선 안내'],
      primaryCta: reservationAction,
      secondaryCta: {
        label: '이용안내 보기',
        href: '/info',
      },
    },
    overview: {
      cards: [
        {
          id: 'special-program',
          label: '대표 체험',
          title: '수달과 수영',
          description: '가장 강한 기억 포인트와 예약 전환을 담당하는 특별 체험입니다.',
          audience: '체험 중심 방문객',
          bookingMode: '사전 예약 필수',
          cta: {
            label: '특별 체험 보기',
            href: '#special-experience',
          },
          emphasis: 'high',
        },
        {
          id: 'basic-program',
          label: '기본 체험',
          title: '입장 및 교감 체험',
          description: '기본 방문 흐름과 교감 포인트를 정리하는 기본 프로그램입니다.',
          audience: '가족/일반 방문객',
          bookingMode: '운영 정보 확인 권장',
          cta: {
            label: '기본 체험 보기',
            href: '#basic-experience',
          },
          emphasis: 'medium',
        },
      ],
    },
    specialExperience: {
      priceSummary:
        pricingSettings?.programPriceNotes.find((note) => note.label === '수달과 수영')?.value ??
        '가격 정보는 문의 바랍니다.',
      flowSteps: [
        '도착 및 간단한 안내',
        '준비 / 주의사항 확인',
        '수달과 친해지기',
        '입수 및 교감 체험',
        '자유 교감 / 포토 타임',
        '마무리 안내',
      ],
      infoCards: [
        {
          title: '포함 안내',
          description: '체험 흐름과 준비 안내를 카드 단위로 나눠 확인할 수 있습니다.',
        },
        {
          title: '준비물',
          description: '예약 후 별도 안내를 기본으로 하고, 페이지에서는 핵심만 먼저 설명합니다.',
        },
        {
          title: '참가 조건',
          description: siteSettings.visitorNotice ?? '방문 전 예약과 운영 안내를 먼저 확인해주세요.',
        },
      ],
      primaryCta: reservationAction,
    },
    basicExperience: {
      title: '기본 입장 및 교감 체험',
      description: '과도한 프로모션보다 정보형 카드 중심으로 읽히는 기본 체험 안내를 제공합니다.',
    },
    comparison: {
      rows: [
        {
          label: '예약 필요 여부',
          special: '사전 예약 중심',
          basic: '운영 정보 확인 권장',
        },
        {
          label: '체험 강도',
          special: '특별 체험 중심',
          basic: '가벼운 교감 중심',
        },
      ],
    },
    bookingGuide: {
      steps: ['날짜와 시간 선택', '인원 및 옵션 확인', '결제 진행', '예약 완료 후 방문 준비'],
      primaryCta: reservationAction,
      secondaryCta:
        reservationAction.href === '/info'
          ? {
              label: '전화 문의하기',
              href: `tel:${siteSettings.phone.replace(/[^\d+]/g, '')}`,
              external: false,
            }
          : undefined,
    },
    rules: {
      warnings: ['건강과 안전 관련 안내는 방문 전 다시 확인해주세요.'],
      checklist: ['준비물 확인', '예약 시간 재확인', '운영 공지 확인'],
    },
    faq: {
      items: faqs
        .filter((faq) => faq.isVisible)
        .sort((left, right) => left.sortOrder - right.sortOrder)
        .map((faq) => ({
          id: faq.id,
          question: faq.question,
          answer: faq.answer,
        })),
    },
    bottomCta: {
      title: '마지막 확인을 마쳤다면 바로 예약 단계로 넘어갈 수 있게 정리합니다',
      description:
        pricingSettings?.pricingNotice ?? '프로그램별 세부 조건은 예약 단계에서 다시 확인할 수 있도록 구성합니다.',
      primaryCta: reservationAction,
      secondaryCta: {
        label: '이용안내 다시 보기',
        href: '/info',
      },
    },
  };
}
