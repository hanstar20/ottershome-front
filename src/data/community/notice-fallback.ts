import type { Notice } from '@/types/cms';

export const fallbackNotices: readonly Notice[] = [
  {
    id: 'notice-2026-spring',
    title: '봄 시즌 운영 안내',
    summary: '주말 운영시간과 예약 안내가 일부 조정됩니다.',
    body: '봄 시즌에는 방문객 수요에 맞춰 일부 프로그램 운영 시간이 조정될 수 있습니다. 방문 전 공지사항과 예약 페이지를 함께 확인해주세요.',
    publishedAt: '2026-03-18',
    isPinned: true,
    isVisible: true,
  },
  {
    id: 'notice-2026-parking',
    title: '주차 및 대중교통 안내',
    summary: '현장 주변 교통 상황에 따라 도착 시간이 달라질 수 있습니다.',
    body: '주차 공간이 제한될 수 있으므로, 방문 전 여유 있게 출발하거나 대중교통 이용을 검토해주세요.',
    publishedAt: '2026-03-12',
    isPinned: false,
    isVisible: true,
  },
  {
    id: 'notice-2026-holiday',
    title: '휴무일 공지 확인 안내',
    summary: null,
    body: '정기 휴무 또는 임시 휴무는 본 공지사항 게시판을 통해 우선 안내됩니다.',
    publishedAt: '2026-03-04',
    isPinned: false,
    isVisible: true,
  },
];
