import { describe, expect, it } from 'vitest';

import { getAboutPageData } from './get-about-page-data';

describe('getAboutPageData', () => {
  it('소개 페이지에 필요한 최종 뷰모델을 반환한다', async () => {
    const result = await getAboutPageData();

    expect(result.header.title).toBeTruthy();
    expect(result.team.members.length).toBeGreaterThan(1);
  });
});
