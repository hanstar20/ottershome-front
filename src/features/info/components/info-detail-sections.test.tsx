import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { InfoPageViewModel } from '../types';
import { BusinessHoursSection } from './business-hours-section';
import { LocationSection } from './location-section';
import { VisitorRulesSection } from './visitor-rules-section';

const businessHours: InfoPageViewModel['businessHours'] = {
  items: [
    { label: '평일 운영시간', value: '11:00 - 19:00' },
    { label: '주말 운영시간', value: '10:30 - 19:30' },
    { label: '마지막 입장', value: '18:00' },
  ],
  holidayNotice: '매월 마지막 주 화요일 휴무',
};

const location: InfoPageViewModel['location'] = {
  address: '서울 근교 이웃집수달',
  phone: '010-1234-5678',
  transportNote: '방문 전 길찾기와 운영시간을 함께 확인해주세요.',
  mapEmbedUrl: null,
  primaryCta: {
    label: '예약하기',
    href: '/programs',
  },
  secondaryCta: {
    label: '전화 문의하기',
    href: 'tel:01012345678',
  },
};

const visitorRules: InfoPageViewModel['visitorRules'] = {
  warningTitle: '방문 전 꼭 확인해주세요',
  warnings: ['동물 보호와 안전을 위해 현장 안내에 따라 체험 동선이 조정될 수 있습니다.'],
  checklist: ['운영시간 확인', '예약 여부 확인', '교통 및 주차 정보 확인'],
};

describe('Info detail sections', () => {
  it('운영시간과 휴무 공지를 렌더링한다', () => {
    render(<BusinessHoursSection businessHours={businessHours} />);

    expect(screen.getByText('11:00 - 19:00')).toBeInTheDocument();
    expect(screen.getByText('매월 마지막 주 화요일 휴무')).toBeInTheDocument();
  });

  it('지도 없이도 위치와 CTA를 렌더링한다', () => {
    render(<LocationSection location={location} />);

    expect(screen.getByText('서울 근교 이웃집수달')).toBeInTheDocument();
    expect(screen.getByText('방문 전 길찾기와 운영시간을 함께 확인해주세요.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '예약하기' })).toHaveAttribute('href', '/programs');
  });

  it('경고 박스와 체크리스트를 함께 렌더링한다', () => {
    render(<VisitorRulesSection visitorRules={visitorRules} />);

    expect(screen.getByText('방문 전 꼭 확인해주세요')).toBeInTheDocument();
    expect(screen.getByText('운영시간 확인')).toBeInTheDocument();
  });
});
