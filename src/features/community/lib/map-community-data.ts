import type { CommunityMediaItem } from '@/data/community/media-items';
import type { Notice, SiteSettings } from '@/types/cms';

import type {
  CommunityBottomCtaViewModel,
  CommunityHeaderViewModel,
  CommunityMediaPageViewModel,
  CommunityNoticeDetailViewModel,
  CommunityNoticePageViewModel,
} from '../types';

function createReservationAction(reservationUrl?: string | null) {
  if (reservationUrl && reservationUrl.trim()) {
    return {
      label: '예약하기',
      href: reservationUrl,
      external: /^https?:\/\//.test(reservationUrl),
    } as const;
  }

  return {
    label: '이용안내 보기',
    href: '/info',
  } as const;
}

function createBottomCta(reservationUrl?: string | null): CommunityBottomCtaViewModel {
  return {
    title: '기록과 공지를 모두 확인한 뒤 다음 행동으로 자연스럽게 이어지게 정리합니다',
    description: '커뮤니티는 탐색의 끝이 아니라 예약과 이용안내로 연결되는 보조 허브 역할을 합니다.',
    primaryCta: createReservationAction(reservationUrl),
    secondaryCta: {
      label: '이용안내 보기',
      href: '/info',
    },
  };
}

function createMediaHeader(): CommunityHeaderViewModel {
  return {
    eyebrow: 'Community / Media',
    title: '미디어 속 이웃집수달',
    description: '방송, 협업, 외부 기록을 정리해 브랜드 신뢰를 차분하게 보여주는 아카이브입니다.',
    links: [
      { label: '공지사항 보기', href: '/community/notice' },
      { label: '메인으로 돌아가기', href: '/' },
    ],
  };
}

function createNoticeHeader(title = '공지사항', description = '최신 운영 소식과 중요한 안내를 빠르게 확인할 수 있는 허브입니다.'): CommunityHeaderViewModel {
  return {
    eyebrow: 'Community / Notice',
    title,
    description,
    links: [
      { label: '미디어 보기', href: '/community/media' },
      { label: '이용안내 보기', href: '/info' },
    ],
  };
}

export function mapCommunityMediaData({
  mediaItems,
  siteSettings,
}: {
  mediaItems: readonly CommunityMediaItem[];
  siteSettings: SiteSettings | null;
}): CommunityMediaPageViewModel {
  const featuredItem = mediaItems.find((item) => item.isFeatured) ?? mediaItems[0];
  const gridItems = mediaItems.filter((item) => item.id !== featuredItem?.id);

  return {
    header: createMediaHeader(),
    featuredMedia: {
      id: featuredItem.id,
      sourceName: featuredItem.sourceName,
      title: featuredItem.title,
      summary: featuredItem.summary,
      href: featuredItem.href,
      publishedLabel: featuredItem.publishedLabel,
      visualLabel: featuredItem.visualLabel,
      accentColor: featuredItem.accentColor,
    },
    mediaGrid: {
      items: gridItems.map((item) => ({
        id: item.id,
        sourceName: item.sourceName,
        title: item.title,
        summary: item.summary,
        href: item.href,
        publishedLabel: item.publishedLabel,
        visualLabel: item.visualLabel,
        accentColor: item.accentColor,
      })),
    },
    bottomCta: createBottomCta(siteSettings?.reservationUrl),
  };
}

function toNoticeListItem(notice: Notice) {
  return {
    id: notice.id,
    title: notice.title,
    summary: notice.summary?.trim() || notice.body.slice(0, 72),
    publishedAt: notice.publishedAt,
    href: `/community/notice/${notice.id}`,
    isPinned: notice.isPinned,
  };
}

function sortNotices(left: Notice, right: Notice): number {
  return new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime();
}

export function mapCommunityNoticeData({
  notices,
  reservationUrl,
}: {
  notices: readonly Notice[];
  reservationUrl?: string | null;
}): CommunityNoticePageViewModel {
  const visibleNotices = notices.filter((notice) => notice.isVisible).sort(sortNotices);
  const pinnedNotices = visibleNotices.filter((notice) => notice.isPinned).slice(0, 2).map(toNoticeListItem);
  const noticeList = visibleNotices.filter((notice) => !notice.isPinned).map(toNoticeListItem);

  return {
    header: createNoticeHeader(),
    pinnedNotices,
    noticeList,
    bottomCta: createBottomCta(reservationUrl),
  };
}

export function mapCommunityNoticeDetailData({
  notice,
  reservationUrl,
}: {
  notice: Notice;
  reservationUrl?: string | null;
}): CommunityNoticeDetailViewModel {
  return {
    header: createNoticeHeader('공지 상세', '운영 변경과 중요한 안내를 본문 중심으로 읽을 수 있게 정리합니다.'),
    article: {
      title: notice.title,
      summary: notice.summary ?? undefined,
      body: notice.body,
      publishedAt: notice.publishedAt,
      isPinned: notice.isPinned,
    },
    bottomCta: {
      title: '공지 상세를 확인한 뒤에도 다음 행동으로 자연스럽게 이동할 수 있게 정리합니다',
      description: '목록으로 돌아가거나 이용안내/예약으로 이어질 수 있는 CTA를 유지합니다.',
      primaryCta: createReservationAction(reservationUrl),
      secondaryCta: {
        label: '공지 목록으로 돌아가기',
        href: '/community/notice',
      },
    },
  };
}
