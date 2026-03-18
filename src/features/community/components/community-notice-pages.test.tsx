import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { mapCommunityNoticeData, mapCommunityNoticeDetailData } from '../lib/map-community-data';
import { CommunityNoticeDetailPageContainer } from './community-notice-detail-page-container';
import { CommunityNoticePageContainer } from './community-notice-page-container';

const noticeListPage = mapCommunityNoticeData({
  notices: [
    {
      id: 'notice-1',
      title: '봄 시즌 운영 안내',
      summary: '주말 운영시간과 예약 안내가 일부 조정됩니다.',
      body: '본문 1',
      publishedAt: '2026-03-18',
      isPinned: true,
      isVisible: true,
    },
    {
      id: 'notice-2',
      title: '주차 및 대중교통 안내',
      summary: null,
      body: '본문 2',
      publishedAt: '2026-03-12',
      isPinned: false,
      isVisible: true,
    },
  ],
  reservationUrl: '/programs',
});

const noticeDetailPage = mapCommunityNoticeDetailData({
  notice: {
    id: 'notice-1',
    title: '봄 시즌 운영 안내',
    summary: '주말 운영시간과 예약 안내가 일부 조정됩니다.',
    body: '상세 본문입니다.',
    publishedAt: '2026-03-18',
    isPinned: true,
    isVisible: true,
  },
  reservationUrl: '/programs',
});

describe('Community notice pages', () => {
  it('공지 목록 페이지에서 pinned와 일반 공지를 렌더링한다', () => {
    render(<CommunityNoticePageContainer page={noticeListPage} />);

    expect(screen.getByRole('heading', { name: '공지사항' })).toBeInTheDocument();
    expect(screen.getByText('봄 시즌 운영 안내')).toBeInTheDocument();
    expect(screen.getByText('주차 및 대중교통 안내')).toBeInTheDocument();
  });

  it('공지 상세 페이지에서 제목과 본문, 목록 복귀 CTA를 렌더링한다', () => {
    render(<CommunityNoticeDetailPageContainer page={noticeDetailPage} />);

    expect(screen.getByText('상세 본문입니다.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '공지 목록으로 돌아가기' })).toHaveAttribute(
      'href',
      '/community/notice'
    );
  });
});
