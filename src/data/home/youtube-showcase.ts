export interface YoutubeShowcaseItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly emphasis: 'featured' | 'supporting';
  readonly badge: string;
}

export const youtubeShowcaseItems: readonly YoutubeShowcaseItem[] = [
  {
    id: 'swim-day-highlight',
    title: '수달과 수영 하이라이트',
    summary: '체험의 분위기를 짧고 선명하게 전달하는 대표 영상 카드',
    href: 'https://www.youtube.com/',
    emphasis: 'featured',
    badge: 'Swim Day',
  },
  {
    id: 'otter-family-vlog',
    title: '수달 가족 브이로그',
    summary: '아이들이 좋아할 만한 일상 장면과 친근한 분위기 중심 영상',
    href: 'https://www.youtube.com/',
    emphasis: 'supporting',
    badge: 'Vlog',
  },
  {
    id: 'feeding-moment',
    title: '먹이주기 순간 모음',
    summary: '방문 전에 어떤 교감 포인트가 있는지 짧게 확인하는 영상',
    href: 'https://www.youtube.com/',
    emphasis: 'supporting',
    badge: 'Feeding',
  },
];

export const youtubeChannelLink = {
  label: '유튜브 채널 바로가기',
  href: 'https://www.youtube.com/',
  external: true,
} as const;
