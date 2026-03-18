import type { AnimalAccount } from '@/data/animals/animal-accounts';

import type { FriendAccountDetailViewModel } from '../types';

export function mapFriendAccountDetailData({
  account,
}: {
  account: AnimalAccount;
}): FriendAccountDetailViewModel {
  return {
    header: {
      eyebrow: 'Friend Account',
      title: account.name,
      description: '한 계정의 세계관에 조금 더 깊게 몰입할 수 있도록 프로필, 멤버, 대표 순간을 나눠 보여줍니다.',
      pills: [account.category, `${account.members.length} members`],
    },
    profile: {
      name: account.name,
      category: account.category,
      summary: account.summary,
      profileImageLabel: account.profileImageLabel,
      stats: [
        { label: '멤버', value: String(account.members.length) },
        { label: '대표 순간', value: String(account.gallery.length) },
        { label: '성격 태그', value: String(account.highlightTags.length) },
      ],
    },
    highlightTags: account.highlightTags,
    members: account.members.map((member) => ({
      id: member.id,
      name: member.name,
      nickname: member.nickname,
      traits: member.traits,
      tmi: member.tmi,
      imageLabel: member.imageLabel,
    })),
    gallery: {
      items: account.gallery
        .slice()
        .sort((left, right) => left.sortOrder - right.sortOrder)
        .map((item) => ({
          id: item.id,
          imageLabel: item.imageLabel,
          caption: item.caption,
          tags: item.tags,
          seasonLabel: item.seasonLabel,
        })),
    },
    tmi: {
      items:
        account.members.length > 0
          ? account.members.map((member) => `${member.name}: ${member.tmi}`)
          : ['이 계정의 대표 순간과 분위기를 중심으로 먼저 탐색할 수 있습니다.'],
    },
    bottomCta: {
      title: '한 계정을 충분히 구경했다면 다른 친구들과 체험 정보로 자연스럽게 이어집니다',
      description: '상세 페이지에서는 여운을 유지하되, 디렉토리 복귀와 프로그램 이동을 함께 열어둡니다.',
      primaryCta: {
        label: '다른 친구들 보기',
        href: '/friends',
      },
      secondaryCta: {
        label: '체험 프로그램 보기',
        href: '/programs',
      },
    },
  };
}
