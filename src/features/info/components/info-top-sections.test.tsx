import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { InfoPageViewModel } from '../types';
import { InfoPageHeaderSection } from './info-page-header-section';
import { PricingSection } from './pricing-section';
import { QuickInfoSummarySection } from './quick-info-summary-section';

const pageData: InfoPageViewModel = {
  header: {
    eyebrow: 'Visit Info',
    title: '방문 전에 꼭 필요한 정보를 한 번에 정리한 안내 허브',
    description: '운영시간과 요금, 위치, FAQ를 빠르게 확인할 수 있는 페이지입니다.',
    pills: ['예약제 운영', '운영시간 확인 권장'],
  },
  quickInfo: {
    cards: [
      {
        id: 'hours',
        label: '운영시간',
        value: '11:00 - 19:00',
        description: '주말 10:30 - 19:30',
      },
      {
        id: 'location',
        label: '위치',
        value: '서울 근교 이웃집수달',
        description: '오시는 길은 아래에서 상세 확인',
      },
      {
        id: 'phone',
        label: '연락처',
        value: '010-1234-5678',
        description: '문의가 필요할 때 바로 확인 가능',
      },
      {
        id: 'reservation',
        label: '예약',
        value: '예약하기',
        description: '프로그램 페이지 또는 외부 예약 링크로 이동',
        cta: {
          label: '예약하기',
          href: 'https://booking.example.com',
          external: true,
        },
      },
    ],
  },
  pricing: {
    cards: [
      {
        id: 'adult',
        label: '성인',
        price: '32,000원',
        description: '기본 입장 기준',
      },
      {
        id: 'teen',
        label: '청소년',
        price: '28,000원',
        description: '연령 기준 운영 정책 적용',
      },
    ],
    notice: '세부 요금은 현장 운영에 따라 달라질 수 있습니다.',
  },
  businessHours: {
    items: [],
    holidayNotice: '',
  },
  location: {
    address: '',
    phone: '',
    transportNote: '',
    mapEmbedUrl: null,
    primaryCta: { label: '예약하기', href: '/programs' },
  },
  visitorRules: {
    warningTitle: '',
    warnings: [],
    checklist: [],
  },
  faq: {
    items: [],
    emptyMessage: '',
  },
  bottomCta: {
    title: '',
    description: '',
    primaryCta: { label: '예약하기', href: '/programs' },
    secondaryCta: { label: '공지사항 보기', href: '/community/notice' },
  },
};

describe('Info top sections', () => {
  it('헤더에서 제목과 요약 pill을 렌더링한다', () => {
    render(<InfoPageHeaderSection header={pageData.header} />);

    expect(screen.getByRole('heading', { name: pageData.header.title })).toBeInTheDocument();
    expect(screen.getByText('예약제 운영')).toBeInTheDocument();
  });

  it('quick info 카드 4개를 렌더링한다', () => {
    render(<QuickInfoSummarySection quickInfo={pageData.quickInfo} />);

    expect(screen.getByText('운영시간')).toBeInTheDocument();
    expect(screen.getByText('서울 근교 이웃집수달')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '예약하기' })).toHaveAttribute(
      'href',
      'https://booking.example.com'
    );
  });

  it('요금 카드와 공지 문구를 렌더링한다', () => {
    render(<PricingSection pricing={pageData.pricing} />);

    expect(screen.getByText('32,000원')).toBeInTheDocument();
    expect(screen.getByText('연령 기준 운영 정책 적용')).toBeInTheDocument();
    expect(screen.getByText(pageData.pricing.notice)).toBeInTheDocument();
  });
});
