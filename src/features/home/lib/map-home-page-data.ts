import { animalPreviewItems } from '@/data/home/animal-previews';
import { getCreatorSpotlightItems } from '@/data/home/creator-spotlight';
import { mediaSpotlightItems } from '@/data/home/media-spotlight';
import { youtubeChannelLink, youtubeShowcaseItems } from '@/data/home/youtube-showcase';
import type { SiteSettings } from '@/types/cms';

import type { HomePageViewModel, SpecialPointItem } from '../types';

const specialPoints: readonly SpecialPointItem[] = [
  {
    id: 'close-bonding',
    title: '직접 교감',
    description: '단순 관람보다 가까운 거리에서 동물과 만나는 체험 중심 공간',
    icon: '01',
  },
  {
    id: 'feeding-time',
    title: '먹이주기 체험',
    description: '아이들이 가장 빠르게 반응하는 대표 체험 포인트를 스캔성 있게 전달',
    icon: '02',
  },
  {
    id: 'swim-program',
    title: '수달과 수영',
    description: '예약 전환의 핵심이 되는 특별 체험을 메인에서도 먼저 강조',
    icon: '03',
  },
  {
    id: 'family-trip',
    title: '가족 방문 추천',
    description: '방문 전 정보와 감성 포인트를 함께 제공해 주말 나들이 동기를 만듭니다.',
    icon: '04',
  },
];

function getFallbackSiteSettings(): SiteSettings {
  return {
    businessHoursWeekday: '11:00 - 19:00',
    businessHoursWeekend: '10:30 - 19:30',
    lastEntryTime: '18:00',
    holidayNotice: '월 1회 휴무 공지는 공지사항에서 확인',
    address: '서울 근교 체험형 공간 예정 주소',
    phone: '010-0000-0000',
    mapEmbedUrl: null,
    reservationUrl: '/programs',
    visitorNotice: '방문 전 예약과 운영시간 확인을 권장합니다.',
  };
}

export function mapHomePageData(siteSettings: SiteSettings | null): HomePageViewModel {
  const settings = siteSettings ?? getFallbackSiteSettings();
  const creatorItems = getCreatorSpotlightItems().slice(0, 4);

  return {
    hero: {
      heading: {
        eyebrow: 'Otter Swim Club',
        title: '세상에서 가장 가까운 수달 친구를 만나는 곳',
        description:
          '교감과 체험이 먼저 기억되는 브랜드 랜딩으로 시작하고, 방문 전에 필요한 정보와 예약 흐름은 바로 이어지게 만듭니다.',
      },
      primaryCta: {
        label: '수달과 수영 예약하기',
        href: settings.reservationUrl,
        external: settings.reservationUrl.startsWith('http'),
      },
      secondaryCta: {
        label: '이용안내 바로가기',
        href: '/info',
      },
      metaPills: [
        {
          id: 'hours',
          label: '운영시간',
          value: `평일 ${settings.businessHoursWeekday}`,
        },
        {
          id: 'visit-mode',
          label: '방문 방식',
          value: '예약 중심 운영',
        },
        {
          id: 'address',
          label: '위치',
          value: settings.address,
        },
      ],
    },
    specialPoints: {
      heading: {
        eyebrow: 'Special Points',
        title: '왜 이웃집수달이 기억에 남는지, 첫 스크롤에서 바로 보여줍니다',
        description:
          '메인 페이지는 귀여움만 강조하지 않고, 방문 이유와 체험의 차별점을 빠르게 요약하는 구조를 우선합니다.',
      },
      items: specialPoints,
    },
    programHighlights: {
      heading: {
        eyebrow: 'Programs',
        title: '메인에서 먼저 체험의 위계를 보여주고 예약 판단을 돕습니다',
        description:
          '특별 체험과 기본 교감 체험을 같은 카드로 섞지 않고, 위계가 분명한 두 개의 카드로 나눠 보여줍니다.',
      },
      cards: [
        {
          id: 'special-swim',
          label: '대표 프로그램',
          title: '수달과 수영',
          description: '강한 감정 포인트와 실무 정보를 함께 전달하는 예약 전환 중심 프로그램',
          priceSummary: '가격은 Sanity 연동 예정',
          durationSummary: '체험 시간 별도 안내',
          cta: {
            label: '프로그램 자세히 보기',
            href: '/programs',
          },
          emphasis: 'high',
        },
        {
          id: 'basic-visit',
          label: '기본 체험',
          title: '입장 및 교감 체험',
          description: '가볍게 방문해도 충분히 즐길 수 있는 교감형 기본 프로그램',
          priceSummary: '운영 요금은 이용안내에서 확인',
          durationSummary: '당일 운영 정보 기준',
          cta: {
            label: '이용안내 보기',
            href: '/info',
          },
          emphasis: 'medium',
        },
      ],
    },
    youtubeShowcase: {
      heading: {
        eyebrow: 'YouTube',
        title: '온라인에서 먼저 반가워지고, 오프라인 방문 기대감으로 이어집니다',
        description:
          '영상 섹션은 팬덤 형성과 외부 채널 유입을 맡고, 지나치게 무거운 미디어 월처럼 보이지 않도록 정리합니다.',
      },
      videos: youtubeShowcaseItems,
      channelCta: youtubeChannelLink,
    },
    creatorSpotlight: {
      heading: {
        eyebrow: 'Creator Spotlight',
        title: '아이들이 익숙한 크리에이터와 함께한 장면은 보조 사회적 증거로만 사용합니다',
        description:
          '브랜드보다 크리에이터가 더 커 보이지 않게 제어하면서, 자연스러운 흥미 요소로 이어지게 배치합니다.',
      },
      items: creatorItems,
    },
    mediaSpotlight: {
      heading: {
        eyebrow: 'Media Spotlight',
        title: '공식 노출과 기록은 차분한 신뢰 톤으로 분리합니다',
        description:
          'Creator Spotlight가 흥미 유발이라면, Media Spotlight는 방송/언론 기록을 정리하는 신뢰 아카이브 역할입니다.',
      },
      items: mediaSpotlightItems.map((item) => ({
        id: item.id,
        sourceName: item.sourceName,
        title: item.title,
        summary: item.summary,
        href: item.href,
        publishedLabel: item.publishedLabel,
      })),
    },
    animalFriendsPreview: {
      heading: {
        eyebrow: 'Animal Friends',
        title: '수달 가족과 다른 친구들을 계정처럼 탐색하는 경험으로 이어집니다',
        description:
          '메인에서는 수달 우선 구조와 다른 동물 프리뷰만 간결하게 보여주고, 실제 계정형 탐색은 `/friends`에서 이어갑니다.',
      },
      items: animalPreviewItems,
      cta: {
        label: '더 많은 친구들 만나보기',
        href: '/friends',
      },
    },
    visitInfoSnapshot: {
      heading: {
        eyebrow: 'Visit Info',
        title: '운영시간, 연락처, 위치, 예약 링크를 푸터 전에 한 번 더 확인시킵니다',
        description:
          '정보성 카드 위주로 구성하고, CMS 실패 시에도 문의/이용안내 fallback으로 흐름이 끊기지 않게 만듭니다.',
      },
      items: [
        {
          id: 'visit-hours',
          label: '운영시간',
          value: `${settings.businessHoursWeekday} / ${settings.businessHoursWeekend}`,
          description: settings.lastEntryTime ? `마지막 입장 ${settings.lastEntryTime}` : undefined,
        },
        {
          id: 'visit-address',
          label: '주소',
          value: settings.address,
          description: '길찾기와 지도 정보는 이용안내에서 상세 확인',
        },
        {
          id: 'visit-phone',
          label: '연락처',
          value: settings.phone,
          description: settings.visitorNotice ?? '방문 전 문의가 필요하면 연락처를 이용해주세요.',
        },
        {
          id: 'visit-reservation',
          label: '예약',
          value: '프로그램 상세와 예약 방식을 확인한 뒤 이동',
          cta: {
            label: '예약/이용안내 보기',
            href: '/programs',
          },
        },
      ],
    },
  };
}
