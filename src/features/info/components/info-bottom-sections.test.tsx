import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mapInfoPageData } from '../lib/map-info-page-data';
import type { InfoPageViewModel } from '../types';
import { InfoBottomCtaSection } from './info-bottom-cta-section';
import { InfoFaqSection } from './info-faq-section';
import { InfoPageContainer } from './info-page-container';

const faq: InfoPageViewModel['faq'] = {
  items: [
    {
      id: 'faq-1',
      question: '예약 없이 방문 가능한가요?',
      answer: '운영 공지에 따라 달라질 수 있으므로 사전 확인을 권장합니다.',
    },
  ],
  emptyMessage: '아직 등록된 FAQ가 없어도 문의 경로로 이어집니다.',
};

const bottomCta: InfoPageViewModel['bottomCta'] = {
  title: '마지막으로 예약, 문의, 길찾기 중 다음 행동을 한 번 더 선택할 수 있게 정리합니다',
  description: '정보 확인이 끝난 뒤에도 한 화면에서 다음 행동을 결정할 수 있도록 utility CTA로 마무리합니다.',
  primaryCta: {
    label: '예약하기',
    href: '/programs',
  },
  secondaryCta: {
    label: '공지사항 보기',
    href: '/community/notice',
  },
};

describe('Info bottom sections', () => {
  it('FAQ 아코디언을 열 수 있다', () => {
    render(<InfoFaqSection faq={faq} />);

    const trigger = screen.getByRole('button', { name: '예약 없이 방문 가능한가요?' });

    fireEvent.click(trigger);

    expect(screen.getByText('운영 공지에 따라 달라질 수 있으므로 사전 확인을 권장합니다.')).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('하단 CTA 링크를 렌더링한다', () => {
    render(<InfoBottomCtaSection bottomCta={bottomCta} />);

    expect(screen.getByRole('heading', { name: bottomCta.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '예약하기' })).toHaveAttribute('href', '/programs');
  });

  it('전체 info 페이지 컨테이너를 렌더링한다', () => {
    const page = mapInfoPageData({
      siteSettings: {
        businessHoursWeekday: '11:00 - 19:00',
        businessHoursWeekend: '10:30 - 19:30',
        lastEntryTime: '18:00',
        holidayNotice: '매월 마지막 주 화요일 휴무',
        address: '서울 근교 이웃집수달',
        phone: '010-1234-5678',
        mapEmbedUrl: null,
        reservationUrl: 'https://booking.example.com',
        visitorNotice: '방문 전 예약 권장',
      },
      pricingSettings: null,
      faqs: [],
    });

    render(<InfoPageContainer page={page} />);

    expect(screen.getByRole('heading', { name: page.header.title })).toBeInTheDocument();
    expect(screen.getByText('운영시간')).toBeInTheDocument();
    expect(screen.getByText('위치')).toBeInTheDocument();
  });
});
