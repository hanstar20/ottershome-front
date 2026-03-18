import { describe, expect, it } from 'vitest';

import { aboutPageContent } from '@/data/about/about-page-content';

import { mapAboutPageData } from './map-about-page-data';

describe('mapAboutPageData', () => {
  it('코드 고정 콘텐츠를 소개 페이지 뷰모델로 정규화한다', () => {
    const result = mapAboutPageData({ content: aboutPageContent });

    expect(result.header.title).toBeTruthy();
    expect(result.story.paragraphs.length).toBeGreaterThan(1);
    expect(result.promises.items.length).toBeGreaterThan(2);
    expect(result.team.members.length).toBeGreaterThan(1);
    expect(result.care.items.length).toBeGreaterThan(2);
    expect(result.bottomCta.primaryCta.href).toBe('/programs');
  });

  it('팀 정보가 비어도 페이지 구조를 유지한다', () => {
    const result = mapAboutPageData({
      content: {
        ...aboutPageContent,
        team: {
          ...aboutPageContent.team,
          members: [],
        },
      },
    });

    expect(result.team.members).toHaveLength(0);
    expect(result.team.emptyMessage).toContain('돌봄');
  });
});
