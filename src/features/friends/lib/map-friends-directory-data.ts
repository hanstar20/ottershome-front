import type { AnimalAccount } from '@/data/animals/animal-accounts';

import type { FriendsDirectoryViewModel } from '../types';

function toDirectoryCard(account: AnimalAccount) {
  return {
    id: account.id,
    slug: account.slug,
    name: account.name,
    accountType: account.accountType,
    category: account.category,
    summary: account.summary,
    featuredLabel: account.featuredLabel,
    memberNames: account.members.map((member) => member.name).slice(0, 4),
    previewImages: account.gallery
      .slice()
      .sort((left, right) => left.sortOrder - right.sortOrder)
      .slice(0, 3)
      .map((item) => item.imageLabel),
  } as const;
}

export function mapFriendsDirectoryData({
  accounts,
}: {
  accounts: readonly AnimalAccount[];
}): FriendsDirectoryViewModel {
  const sortedAccounts = [...accounts].sort((left, right) => left.sortOrder - right.sortOrder);
  const featuredOtterRooms = sortedAccounts
    .filter((account) => account.accountType === 'otter-room')
    .map(toDirectoryCard);
  const otherAnimalAccounts = sortedAccounts
    .filter((account) => account.accountType !== 'otter-room')
    .map(toDirectoryCard);

  return {
    header: {
      eyebrow: 'Friends Directory',
      title: '우리의 동물 친구들',
      description: '방별 수달 가족과 다른 친구들의 일상을 계정처럼 탐색할 수 있는 디렉토리입니다.',
      pills: ['수달방 먼저 보기', '다른 친구들도 함께 탐색'],
    },
    featuredOtterRooms,
    otherAnimalAccounts,
    bottomCta: {
      title: '친구들을 구경하다가 마음이 생기면 다음 행동으로 자연스럽게 이어질 수 있게 정리합니다',
      description: '계정 탐색의 여운은 유지하되, 체험 프로그램과 메인으로 이동하는 길도 함께 열어둡니다.',
      primaryCta: {
        label: '체험 프로그램 보기',
        href: '/programs',
      },
      secondaryCta: {
        label: '메인으로 돌아가기',
        href: '/',
      },
    },
  };
}
