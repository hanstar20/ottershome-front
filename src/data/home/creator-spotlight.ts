export type CreatorSpotlightTone = 'soft-trust' | 'fun-interest';

export type CreatorSpotlightLinkType = 'video' | 'channel' | 'playlist';

export interface CreatorSpotlightLink {
  readonly href: string;
  readonly label: string;
  readonly type: CreatorSpotlightLinkType;
  readonly opensInNewTab: boolean;
}

export interface CreatorSpotlightMetrics {
  readonly priority: number;
  readonly isHighlighted: boolean;
}

export interface CreatorSpotlightItem {
  readonly id: string;
  readonly creatorName: string;
  readonly channelName?: string;
  readonly summary: string;
  readonly featuredQuote?: string;
  readonly publishedLabel?: string;
  readonly tone: CreatorSpotlightTone;
  readonly metrics: CreatorSpotlightMetrics;
  readonly link: CreatorSpotlightLink;
  readonly tags: readonly string[];
  readonly visualLabel: string;
  readonly accentColor: string;
}

export const creatorSpotlightItems: readonly CreatorSpotlightItem[] = [
  {
    id: 'egg-doctor-otters-home',
    creatorName: '에그박사',
    channelName: '에그박사 Egg&Bugs',
    summary:
      '아이들이 익숙한 생물 크리에이터와 함께한 영상으로 이웃집수달의 분위기를 자연스럽게 소개합니다.',
    featuredQuote: '아이들이 먼저 알아보고 반가워할 수 있는 콘텐츠',
    publishedLabel: '대표 협업 영상',
    tone: 'fun-interest',
    metrics: {
      priority: 1,
      isHighlighted: true,
    },
    link: {
      href: 'https://www.youtube.com/',
      label: '영상 보기',
      type: 'video',
      opensInNewTab: true,
    },
    tags: ['생물 크리에이터', '아이 친화', '대표 순간'],
    visualLabel: 'EGG',
    accentColor: '#F49AA3',
  },
  {
    id: 'jung-bre-otters-home',
    creatorName: '정브르',
    channelName: '정브르',
    summary: '동물과 생물을 좋아하는 아이들이 흥미를 느낄 수 있는 협업 장면을 큐레이션합니다.',
    publishedLabel: '함께한 콘텐츠',
    tone: 'soft-trust',
    metrics: {
      priority: 2,
      isHighlighted: false,
    },
    link: {
      href: 'https://www.youtube.com/',
      label: '관련 콘텐츠 보기',
      type: 'video',
      opensInNewTab: true,
    },
    tags: ['동물 콘텐츠', '가족 방문', '흥미 유발'],
    visualLabel: 'JB',
    accentColor: '#6F94A6',
  },
  {
    id: 'dahheug-otters-home',
    creatorName: '다흑',
    channelName: '다흑',
    summary: '이웃집수달의 특별한 분위기를 외부 콘텐츠를 통해 가볍게 느낄 수 있는 카드입니다.',
    publishedLabel: '방문 콘텐츠',
    tone: 'fun-interest',
    metrics: {
      priority: 3,
      isHighlighted: false,
    },
    link: {
      href: 'https://www.youtube.com/',
      label: '채널에서 보기',
      type: 'channel',
      opensInNewTab: true,
    },
    tags: ['동물 채널', '보조 사회적 증거'],
    visualLabel: 'DH',
    accentColor: '#9B7B6A',
  },
];

export function getCreatorSpotlightItems(): readonly CreatorSpotlightItem[] {
  return [...creatorSpotlightItems].sort(
    (left: CreatorSpotlightItem, right: CreatorSpotlightItem) =>
      left.metrics.priority - right.metrics.priority
  );
}
