import { describe, expect, it } from 'vitest';

import { getFriendsDirectoryData } from './get-friends-directory-data';

describe('getFriendsDirectoryData', () => {
  it('디렉토리 페이지에 필요한 뷰모델을 반환한다', async () => {
    const result = await getFriendsDirectoryData();

    expect(result.header.title).toBe('우리의 동물 친구들');
    expect(result.featuredOtterRooms.length).toBeGreaterThan(0);
  });
});
