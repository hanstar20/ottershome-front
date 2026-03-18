export interface AnimalPreviewItem {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly href: string;
  readonly category: 'otter' | 'other';
  readonly badge: string;
}

export const animalPreviewItems: readonly AnimalPreviewItem[] = [
  {
    id: 'otter-room-a',
    name: '수달방 A',
    summary: '장난꾸러기 멤버들이 함께 지내는 대표 사육방 계정',
    href: '/friends',
    category: 'otter',
    badge: 'OTTER ROOM',
  },
  {
    id: 'otter-room-b',
    name: '수달방 B',
    summary: '낮잠러와 수영왕이 함께 있는 차분한 팀',
    href: '/friends',
    category: 'otter',
    badge: 'OTTER ROOM',
  },
  {
    id: 'capybara-yard',
    name: '카피바라 친구들',
    summary: '온화한 매력으로 방문객에게 사랑받는 친구들',
    href: '/friends',
    category: 'other',
    badge: 'FRIENDS',
  },
  {
    id: 'meerkat-house',
    name: '미어캣 하우스',
    summary: '호기심 가득한 움직임을 가까이서 볼 수 있는 공간',
    href: '/friends',
    category: 'other',
    badge: 'FRIENDS',
  },
];
