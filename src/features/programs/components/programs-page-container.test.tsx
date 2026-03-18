import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mapProgramPageData } from '../lib/map-program-page-data';
import { ProgramBottomCtaSection } from './program-bottom-cta-section';
import { ProgramsPageContainer } from './programs-page-container';

const pageData = mapProgramPageData({
  siteSettings: {
    businessHoursWeekday: '11:00 - 19:00',
    businessHoursWeekend: '10:30 - 19:30',
    lastEntryTime: '18:00',
    holidayNotice: null,
    address: '서울 근교 이웃집수달',
    phone: '010-1234-5678',
    mapEmbedUrl: null,
    reservationUrl: 'https://booking.example.com',
    visitorNotice: '방문 전 예약 권장',
  },
  pricingSettings: {
    adultPrice: 32000,
    teenPrice: 28000,
    childPrice: 24000,
    groupPriceNote: '단체 방문은 별도 문의',
    programPriceNotes: [
      { label: '수달과 수영', value: '추가 비용 별도 안내' },
      { label: '기본 체험', value: '입장료 포함' },
    ],
    pricingNotice: '프로그램별 상세 요금은 예약 단계에서 다시 확인됩니다.',
  },
  faqs: [
    {
      id: 'faq-1',
      question: '비가 와도 운영하나요?',
      answer: '운영 상황에 따라 일부 체험 방식이 조정될 수 있습니다.',
      sortOrder: 1,
      isVisible: true,
    },
  ],
});

describe('ProgramBottomCtaSection', () => {
  it('하단 CTA 제목과 링크를 렌더링한다', () => {
    render(<ProgramBottomCtaSection bottomCta={pageData.bottomCta} />);

    expect(screen.getByText(pageData.bottomCta.title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: pageData.bottomCta.primaryCta.label })).toHaveAttribute(
      'href',
      pageData.bottomCta.primaryCta.href
    );
  });
});

describe('ProgramsPageContainer', () => {
  it('프로그램 페이지 핵심 섹션을 순서대로 렌더링한다', () => {
    render(<ProgramsPageContainer page={pageData} />);

    expect(screen.getByRole('heading', { name: pageData.hero.title })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: '수달과 수영' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('heading', { name: pageData.bottomCta.title }).length).toBeGreaterThan(0);
  });
});
