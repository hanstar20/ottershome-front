import { describe, expect, it } from 'vitest';

import type { Notice, SiteSettings } from '@/types/cms';

import { communityMediaItems } from '@/data/community/media-items';

import {
  mapCommunityMediaData,
  mapCommunityNoticeDetailData,
  mapCommunityNoticeData,
} from './map-community-data';

describe('community mappers', () => {
  it('미디어 페이지 데이터를 대표 미디어와 그리드로 분리한다', () => {
    const siteSettings: SiteSettings = {
      businessHoursWeekday: '11:00 - 19:00',
      businessHoursWeekend: '10:30 - 19:30',
      lastEntryTime: '18:00',
      holidayNotice: null,
      address: '서울 근교 이웃집수달',
      phone: '010-1234-5678',
      mapEmbedUrl: null,
      reservationUrl: 'https://booking.example.com',
      visitorNotice: null,
    };

    const result = mapCommunityMediaData({
      mediaItems: communityMediaItems,
      siteSettings,
    });

    expect(result.featuredMedia.title).toBeTruthy();
    expect(result.mediaGrid.items.length).toBeGreaterThan(1);
    expect(result.bottomCta.primaryCta.href).toBe('https://booking.example.com');
  });

  it('공지 데이터를 pinned와 일반 목록으로 분리하고 정렬한다', () => {
    const notices: readonly Notice[] = [
      {
        id: 'notice-1',
        title: '일반 공지',
        summary: null,
        body: '본문입니다.',
        publishedAt: '2026-03-10',
        isPinned: false,
        isVisible: true,
      },
      {
        id: 'notice-2',
        title: '고정 공지',
        summary: '중요 공지 요약',
        body: '중요 본문입니다.',
        publishedAt: '2026-03-18',
        isPinned: true,
        isVisible: true,
      },
      {
        id: 'notice-hidden',
        title: '숨김 공지',
        summary: '노출되면 안 됩니다.',
        body: '숨김 본문',
        publishedAt: '2026-03-19',
        isPinned: false,
        isVisible: false,
      },
    ];

    const result = mapCommunityNoticeData({
      notices,
      reservationUrl: '/programs',
    });

    expect(result.pinnedNotices).toHaveLength(1);
    expect(result.pinnedNotices[0]?.title).toBe('고정 공지');
    expect(result.noticeList[0]?.title).toBe('일반 공지');
    expect(result.noticeList[0]?.summary).toContain('본문');
  });

  it('공지 상세 데이터를 제목/본문/목록 복귀 CTA로 정규화한다', () => {
    const result = mapCommunityNoticeDetailData({
      notice: {
        id: 'notice-2',
        title: '고정 공지',
        summary: '중요 공지 요약',
        body: '중요 본문입니다.',
        publishedAt: '2026-03-18',
        isPinned: true,
        isVisible: true,
      },
      reservationUrl: '/programs',
    });

    expect(result.article.title).toBe('고정 공지');
    expect(result.article.body).toContain('중요 본문');
    expect(result.bottomCta.secondaryCta.href).toBe('/community/notice');
  });
});
