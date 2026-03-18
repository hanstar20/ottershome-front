export type AnimalAccountType = 'otter-room' | 'species-group';

export interface AnimalMember {
  readonly id: string;
  readonly name: string;
  readonly nickname?: string;
  readonly traits: readonly string[];
  readonly tmi: string;
  readonly imageLabel: string;
}

export interface AnimalPost {
  readonly id: string;
  readonly imageLabel: string;
  readonly caption: string;
  readonly tags: readonly string[];
  readonly seasonLabel?: string;
  readonly sortOrder: number;
  readonly isFeatured?: boolean;
}

export interface AnimalAccount {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly accountType: AnimalAccountType;
  readonly category: string;
  readonly summary: string;
  readonly profileImageLabel: string;
  readonly featuredLabel?: string;
  readonly sortOrder: number;
  readonly highlightTags: readonly string[];
  readonly members: readonly AnimalMember[];
  readonly gallery: readonly AnimalPost[];
}

export const animalAccounts: readonly AnimalAccount[] = [
  {
    id: 'otter-room-a',
    slug: 'otter-room-a',
    name: '수달방 A',
    accountType: 'otter-room',
    category: '수달 가족',
    summary: '장난꾸러기 멤버들이 모여 있는 가장 활발한 수달방 계정',
    profileImageLabel: 'Room A',
    featuredLabel: '대표 수달방',
    sortOrder: 1,
    highlightTags: ['수영왕', '먹보', '낮잠러'],
    members: [
      {
        id: 'dori',
        name: '도리',
        nickname: '수영반장',
        traits: ['활발함', '호기심'],
        tmi: '물에 들어가면 제일 먼저 분위기를 띄우는 타입',
        imageLabel: '도리',
      },
      {
        id: 'moka',
        name: '모카',
        nickname: '낮잠러',
        traits: ['차분함', '애교'],
        tmi: '사람 손길보다 햇살 자리를 먼저 찾는 편',
        imageLabel: '모카',
      },
    ],
    gallery: [
      {
        id: 'room-a-1',
        imageLabel: '수영 타임',
        caption: '입수 직전 들뜬 분위기가 가장 잘 느껴지는 순간',
        tags: ['수달방A', '수영'],
        seasonLabel: 'Spring',
        sortOrder: 1,
        isFeatured: true,
      },
      {
        id: 'room-a-2',
        imageLabel: '낮잠 코너',
        caption: '낮잠과 장난이 번갈아 나타나는 대표 장면',
        tags: ['수달방A', '낮잠'],
        sortOrder: 2,
      },
      {
        id: 'room-a-3',
        imageLabel: '먹이 시간',
        caption: '방문객이 가장 반응하는 먹이 타임 포인트',
        tags: ['수달방A', '먹이주기'],
        sortOrder: 3,
      },
    ],
  },
  {
    id: 'otter-room-b',
    slug: 'otter-room-b',
    name: '수달방 B',
    accountType: 'otter-room',
    category: '수달 가족',
    summary: '차분하지만 가끔 폭발적으로 장난치는 반전 매력의 수달방',
    profileImageLabel: 'Room B',
    sortOrder: 2,
    highlightTags: ['호기심 대장', '반전 매력', '포토 타임'],
    members: [
      {
        id: 'bomi',
        name: '보미',
        nickname: '호기심 대장',
        traits: ['민첩함', '장난꾸러기'],
        tmi: '낯선 소리가 나면 제일 먼저 다가가 확인한다.',
        imageLabel: '보미',
      },
      {
        id: 'coco',
        name: '코코',
        nickname: '포토 담당',
        traits: ['차분함', '표정 부자'],
        tmi: '카메라 방향을 잘 아는 듯한 시선을 자주 준다.',
        imageLabel: '코코',
      },
    ],
    gallery: [
      {
        id: 'room-b-1',
        imageLabel: '물장난',
        caption: '수달방 B의 반전 매력이 보이는 장면',
        tags: ['수달방B', '물장난'],
        sortOrder: 1,
        isFeatured: true,
      },
      {
        id: 'room-b-2',
        imageLabel: '포토 타임',
        caption: '방문객이 제일 오래 머무는 시선 포인트',
        tags: ['수달방B', '포토'],
        sortOrder: 2,
      },
      {
        id: 'room-b-3',
        imageLabel: '휴식 시간',
        caption: '조용한 시간에도 표정이 살아 있는 계정',
        tags: ['수달방B', '휴식'],
        sortOrder: 3,
      },
    ],
  },
  {
    id: 'capybara-yard',
    slug: 'capybara-yard',
    name: '카피바라 친구들',
    accountType: 'species-group',
    category: '포근한 친구들',
    summary: '온화한 분위기와 느긋한 리듬이 매력인 친구들 계정',
    profileImageLabel: 'Capybara',
    sortOrder: 10,
    highlightTags: ['느긋함', '포근함'],
    members: [],
    gallery: [
      {
        id: 'capybara-1',
        imageLabel: '햇살 낮잠',
        caption: '햇살을 받으며 쉬는 대표 장면',
        tags: ['카피바라', '낮잠'],
        sortOrder: 1,
        isFeatured: true,
      },
      {
        id: 'capybara-2',
        imageLabel: '물가 산책',
        caption: '차분한 분위기를 좋아하는 방문객에게 인기 있는 포인트',
        tags: ['카피바라', '산책'],
        sortOrder: 2,
      },
    ],
  },
  {
    id: 'meerkat-house',
    slug: 'meerkat-house',
    name: '미어캣 하우스',
    accountType: 'species-group',
    category: '호기심 많은 친구들',
    summary: '작은 움직임과 빠른 반응이 재미있는 친구들 계정',
    profileImageLabel: 'Meerkat',
    sortOrder: 11,
    highlightTags: ['경계심', '빠른 반응'],
    members: [],
    gallery: [
      {
        id: 'meerkat-1',
        imageLabel: '주변 살피기',
        caption: '시선을 끄는 대표 포즈가 많은 계정',
        tags: ['미어캣', '관찰'],
        sortOrder: 1,
        isFeatured: true,
      },
      {
        id: 'meerkat-2',
        imageLabel: '단체 포즈',
        caption: '여럿이 함께 있어 더 재미있는 포인트',
        tags: ['미어캣', '무리'],
        sortOrder: 2,
      },
    ],
  },
];
