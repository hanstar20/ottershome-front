export interface AboutStoryBlock {
  readonly eyebrow: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly photoLabel: string;
  readonly featuredQuote: string;
}

export interface AboutPromiseItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutTeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly summary: string;
  readonly philosophy: string;
  readonly photoLabel: string;
}

export interface AboutCareItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly photoLabel: string;
}

export interface AboutPageContent {
  readonly header: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly pills: readonly string[];
  };
  readonly story: AboutStoryBlock;
  readonly promises: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AboutPromiseItem[];
  };
  readonly team: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly members: readonly AboutTeamMember[];
  };
  readonly care: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AboutCareItem[];
  };
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: {
      readonly label: string;
      readonly href: string;
    };
    readonly secondaryCta: {
      readonly label: string;
      readonly href: string;
    };
  };
}

export const aboutPageContent: AboutPageContent = {
  header: {
    eyebrow: 'About Otters Home',
    title: '우리가 동물을 돌보는 태도와 공간을 대하는 마음을 먼저 보여주는 소개 페이지',
    description:
      '이웃집수달은 단순한 체험 공간이 아니라, 동물과 사람이 함께 편안할 수 있는 리듬을 꾸준히 고민하는 팀의 기록입니다.',
    pills: ['행복한 동물이 사람에게도 행복을 줍니다', '과장보다 신뢰'],
  },
  story: {
    eyebrow: 'Our Story',
    title: '처음부터 더 가까이 보는 것보다 더 잘 돌보는 것을 먼저 생각했습니다',
    paragraphs: [
      '이웃집수달은 귀여움을 보여주는 공간이 아니라, 동물의 일상과 감정을 해치지 않으면서 사람도 따뜻함을 느낄 수 있는 공간을 만들고 싶다는 마음에서 시작했습니다.',
      '그래서 우리는 체험이라는 단어를 사용할 때에도 늘 운영 방식, 휴식 시간, 동물의 컨디션 같은 실제 기준을 먼저 이야기하려고 합니다.',
      '누군가에게는 짧은 나들이일 수 있지만, 우리에게는 매일 마주하는 생명들의 일상이기 때문입니다.',
    ],
    photoLabel: '운영자 기록 사진',
    featuredQuote: '행복한 동물이 사람에게도 행복을 준다는 믿음으로 운영합니다.',
  },
  promises: {
    eyebrow: 'Promises',
    title: '우리가 지키고 싶은 약속은 귀여움보다 먼저 설명되어야 합니다',
    description: '소개 페이지의 핵심은 홍보보다 운영 원칙을 분명하게 보여주는 일이라고 생각합니다.',
    items: [
      {
        id: 'promise-rest',
        title: '충분한 휴식',
        description: '동물의 컨디션과 휴식 리듬을 해치지 않는 범위 안에서만 체험이 운영됩니다.',
      },
      {
        id: 'promise-clean',
        title: '청결한 환경',
        description: '공간 위생과 생활 환경 관리는 기본 운영의 일부로 꾸준히 점검합니다.',
      },
      {
        id: 'promise-care',
        title: '무리하지 않는 교감',
        description: '사람 중심의 재미보다 동물이 편안한 거리와 방식이 먼저 고려됩니다.',
      },
      {
        id: 'promise-health',
        title: '건강 체크',
        description: '상태 변화에 예민하게 반응하고, 필요한 관리가 바로 이어질 수 있는 루틴을 유지합니다.',
      },
    ],
  },
  team: {
    eyebrow: 'Team',
    title: '사람의 얼굴이 보이는 운영이 결국 가장 큰 신뢰가 된다고 믿습니다',
    description: '운영자와 사육사는 동물을 소개하는 사람이기 전에 먼저 돌보는 사람입니다.',
    members: [
      {
        id: 'founder',
        name: '김연서',
        role: '운영자',
        summary: '공간의 톤과 방문 경험 전체를 설계하며, 동물과 사람 모두가 편안한 리듬을 고민합니다.',
        philosophy: '보여주기보다 오래 사랑받을 수 있는 운영을 목표로 합니다.',
        photoLabel: '운영자',
      },
      {
        id: 'keeper-1',
        name: '박지후',
        role: '사육사',
        summary: '수달 가족의 컨디션과 생활 리듬을 가장 가까이에서 살피는 역할을 맡고 있습니다.',
        philosophy: '교감은 재미보다 신뢰가 먼저 쌓일 때 더 오래갑니다.',
        photoLabel: '사육사 1',
      },
      {
        id: 'keeper-2',
        name: '최은하',
        role: '케어 매니저',
        summary: '공간 관리와 운영 안내 문구까지 실제 돌봄 원칙과 어긋나지 않게 조율합니다.',
        philosophy: '작은 안내 하나도 동물에게는 환경의 일부라고 생각합니다.',
        photoLabel: '케어 매니저',
      },
    ],
  },
  care: {
    eyebrow: 'Care',
    title: '공간을 설명할 때도 결국은 돌봄 방식이 함께 보여야 합니다',
    description: '추상적인 철학을 실제 운영 장면과 연결해 이해할 수 있도록 짧은 블록으로 정리합니다.',
    items: [
      {
        id: 'care-space',
        title: '공간 관리',
        description: '사람이 보기 좋은 공간보다 동물이 오래 머물기 편한 환경을 우선해 다듬습니다.',
        photoLabel: '공간 관리',
      },
      {
        id: 'care-distance',
        title: '거리의 원칙',
        description: '교감은 가까움 자체보다 안전하고 편안한 거리 안에서만 의미가 있다고 생각합니다.',
        photoLabel: '거리 유지',
      },
      {
        id: 'care-routine',
        title: '운영 루틴',
        description: '청결, 식사, 휴식, 안내 문구까지 모두 하나의 돌봄 루틴 안에서 함께 관리합니다.',
        photoLabel: '운영 루틴',
      },
    ],
  },
  bottomCta: {
    title: '이웃집수달이 어떤 곳인지 충분히 읽었다면, 이제 실제 방문 흐름으로 이어질 수 있습니다',
    description: '철학과 사람을 먼저 이해한 뒤 프로그램과 이용안내로 이동할 수 있도록 따뜻한 톤의 CTA로 마무리합니다.',
    primaryCta: {
      label: '체험 프로그램 보기',
      href: '/programs',
    },
    secondaryCta: {
      label: '이용안내 보기',
      href: '/info',
    },
  },
};
