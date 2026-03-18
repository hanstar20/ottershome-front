import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mapCommunityMediaData } from '../lib/map-community-data';
import { CommunityMediaPageContainer } from './community-media-page-container';

const pageData = mapCommunityMediaData({
  mediaItems: [
    {
      id: 'featured',
      sourceName: 'KIDS TV',
      title: '대표 미디어 타이틀',
      summary: '대표 미디어 요약',
      href: 'https://example.com/featured',
      publishedLabel: '방송 소개',
      visualLabel: 'KIDS',
      accentColor: '#F7F0B8',
      isFeatured: true,
    },
    {
      id: 'grid-1',
      sourceName: 'Family Pick',
      title: '그리드 카드 1',
      summary: '그리드 요약 1',
      href: 'https://example.com/grid-1',
      publishedLabel: '매거진',
      visualLabel: 'FP',
      accentColor: '#A8DBE8',
    },
  ],
  siteSettings: {
    businessHoursWeekday: '11:00 - 19:00',
    businessHoursWeekend: '10:30 - 19:30',
    lastEntryTime: '18:00',
    holidayNotice: null,
    address: '서울 근교',
    phone: '010-1234-5678',
    mapEmbedUrl: null,
    reservationUrl: 'https://booking.example.com',
    visitorNotice: null,
  },
});

describe('CommunityMediaPageContainer', () => {
  it('대표 미디어, 그리드, 보조 CTA를 렌더링한다', () => {
    render(<CommunityMediaPageContainer page={pageData} />);

    expect(screen.getByRole('heading', { name: '미디어 속 이웃집수달' })).toBeInTheDocument();
    expect(screen.getByText('대표 미디어 타이틀')).toBeInTheDocument();
    expect(screen.getByText('그리드 카드 1')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '예약하기' })).toHaveAttribute(
      'href',
      'https://booking.example.com'
    );
  });
});
