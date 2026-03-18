export interface MediaSpotlightItem {
  readonly id: string;
  readonly sourceName: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly publishedLabel: string;
  readonly isFeatured?: boolean;
}

export const mediaSpotlightItems: readonly MediaSpotlightItem[] = [
  {
    id: 'kids-channel-feature',
    sourceName: 'KIDS TV',
    title: '아이들과 함께 가기 좋은 체험 공간으로 소개된 이웃집수달',
    summary: '교감형 콘텐츠와 가족 방문 경험을 중심으로 브랜드를 설명한 노출 사례',
    href: 'https://www.youtube.com/',
    publishedLabel: '방송 소개',
    isFeatured: true,
  },
  {
    id: 'family-magazine',
    sourceName: 'Family Pick',
    title: '주말 나들이 추천 공간 큐레이션',
    summary: '운영 정보와 방문 경험을 함께 정리한 미디어 카드',
    href: 'https://www.youtube.com/',
    publishedLabel: '매거진',
  },
  {
    id: 'animal-special',
    sourceName: 'Animal Weekly',
    title: '동물과 교감하는 특별한 체험 장소',
    summary: '체험형 콘텐츠와 팬덤 포인트를 함께 다룬 외부 기록',
    href: 'https://www.youtube.com/',
    publishedLabel: '아카이브',
  },
];
