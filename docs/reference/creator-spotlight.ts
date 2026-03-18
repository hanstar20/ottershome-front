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
  readonly thumbnailImage: string;
  readonly thumbnailAlt: string;
  readonly summary: string;
  readonly featuredQuote?: string;
  readonly publishedLabel?: string;
  readonly tone: CreatorSpotlightTone;
  readonly metrics: CreatorSpotlightMetrics;
  readonly link: CreatorSpotlightLink;
  readonly tags: readonly string[];
}

export interface CreatorSpotlightSectionCopy {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly emptyMessage: string;
}

export interface CreatorSpotlightSectionConfig {
  readonly maxItems: number;
  readonly desktopColumns: 2 | 3 | 4;
  readonly tabletColumns: 2;
  readonly mobileLayout: 'stack' | 'swipe';
  readonly copy: CreatorSpotlightSectionCopy;
}

export const creatorSpotlightSectionConfig: CreatorSpotlightSectionConfig = {
  maxItems: 4,
  desktopColumns: 3,
  tabletColumns: 2,
  mobileLayout: 'swipe',
  copy: {
    eyebrow: 'Creator Spotlight',
    title: '아이들이 익숙한 크리에이터들과 함께한 순간',
    description:
      '과한 홍보보다, 자연스럽게 흥미를 주는 협업 콘텐츠만 골라 보여줍니다.',
    emptyMessage: '아직 공개할 크리에이터 협업 콘텐츠가 없습니다.',
  },
};

export const creatorSpotlightItems: readonly CreatorSpotlightItem[] = [
  {
    id: 'egg-doctor-otters-home',
    creatorName: '에그박사',
    channelName: '에그박사 Egg&Bugs',
    thumbnailImage: '/images/creator-spotlight/egg-doctor.jpg',
    thumbnailAlt: '에그박사와 이웃집수달 협업 콘텐츠 썸네일',
    summary:
      '아이들이 익숙한 생물 크리에이터와 함께한 영상으로 이웃집수달의 분위기를 가볍게 소개합니다.',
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
  },
  {
    id: 'jung-bre-otters-home',
    creatorName: '정브르',
    channelName: '정브르',
    thumbnailImage: '/images/creator-spotlight/jung-bre.jpg',
    thumbnailAlt: '정브르와 이웃집수달 협업 콘텐츠 썸네일',
    summary:
      '동물과 생물을 좋아하는 아이들이 흥미를 느낄 수 있는 협업 장면을 큐레이션합니다.',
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
  },
  {
    id: 'dahheug-otters-home',
    creatorName: '다흑',
    channelName: '다흑',
    thumbnailImage: '/images/creator-spotlight/dahheug.jpg',
    thumbnailAlt: '다흑과 이웃집수달 협업 콘텐츠 썸네일',
    summary:
      '이웃집수달의 특별한 분위기를 외부 콘텐츠를 통해 자연스럽게 느낄 수 있는 카드입니다.',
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
  },
];

export function getCreatorSpotlightItems(): readonly CreatorSpotlightItem[] {
  return [...creatorSpotlightItems].sort(
    (left: CreatorSpotlightItem, right: CreatorSpotlightItem) =>
      left.metrics.priority - right.metrics.priority
  );
}

export function getHighlightedCreatorSpotlightItem():
  | CreatorSpotlightItem
  | undefined {
  return getCreatorSpotlightItems().find(
    (item: CreatorSpotlightItem) => item.metrics.isHighlighted
  );
}
