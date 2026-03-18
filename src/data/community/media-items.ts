export interface CommunityMediaItem {
  readonly id: string;
  readonly sourceName: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly publishedLabel: string;
  readonly visualLabel: string;
  readonly accentColor: string;
  readonly isFeatured?: boolean;
}

export const communityMediaItems: readonly CommunityMediaItem[] = [
  {
    id: 'media-kids-tv',
    sourceName: 'KIDS TV',
    title: '아이들과 함께 가기 좋은 체험 공간으로 소개된 이웃집수달',
    summary: '교감형 콘텐츠와 가족 방문 경험을 중심으로 브랜드를 설명한 대표 미디어 기록입니다.',
    href: 'https://www.youtube.com/',
    publishedLabel: '방송 소개',
    visualLabel: 'KIDS',
    accentColor: '#F7F0B8',
    isFeatured: true,
  },
  {
    id: 'media-family-pick',
    sourceName: 'Family Pick',
    title: '주말 나들이 추천 공간 큐레이션',
    summary: '운영 정보와 방문 경험을 함께 정리한 미디어 카드입니다.',
    href: 'https://www.youtube.com/',
    publishedLabel: '매거진',
    visualLabel: 'FP',
    accentColor: '#A8DBE8',
  },
  {
    id: 'media-animal-weekly',
    sourceName: 'Animal Weekly',
    title: '동물과 교감하는 특별한 체험 장소',
    summary: '체험형 콘텐츠와 팬덤 포인트를 함께 다룬 외부 기록입니다.',
    href: 'https://www.youtube.com/',
    publishedLabel: '아카이브',
    visualLabel: 'AW',
    accentColor: '#F49AA3',
  },
  {
    id: 'media-youtube-collab',
    sourceName: 'YouTube',
    title: '크리에이터 협업으로 다시 주목받은 장면',
    summary: '대표 협업 콘텐츠와 커뮤니티 관심 포인트를 모아둔 카드입니다.',
    href: 'https://www.youtube.com/',
    publishedLabel: '협업 콘텐츠',
    visualLabel: 'YT',
    accentColor: '#6F94A6',
  },
];
