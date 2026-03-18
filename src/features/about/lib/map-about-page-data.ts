import type { AboutPageContent } from '@/data/about/about-page-content';

import type { AboutPageViewModel } from '../types';

export function mapAboutPageData({
  content,
}: {
  content: AboutPageContent;
}): AboutPageViewModel {
  return {
    header: content.header,
    story: content.story,
    promises: {
      eyebrow: content.promises.eyebrow,
      title: content.promises.title,
      description: content.promises.description,
      items: content.promises.items,
    },
    team: {
      eyebrow: content.team.eyebrow,
      title: content.team.title,
      description: content.team.description,
      members: content.team.members,
      emptyMessage: '함께 돌보는 사람들의 이야기는 계속 정리 중이지만, 페이지의 신뢰는 돌봄 원칙과 운영 태도로 먼저 전달됩니다.',
    },
    care: {
      eyebrow: content.care.eyebrow,
      title: content.care.title,
      description: content.care.description,
      items: content.care.items,
    },
    bottomCta: content.bottomCta,
  };
}
