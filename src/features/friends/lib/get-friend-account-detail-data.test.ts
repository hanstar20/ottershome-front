import { describe, expect, it } from 'vitest';

import { getFriendAccountDetailData } from './get-friend-account-detail-data';

describe('getFriendAccountDetailData', () => {
  it('유효한 slug면 계정 상세 데이터를 반환한다', async () => {
    const result = await getFriendAccountDetailData('otter-room-a');

    expect(result?.profile.name).toBe('수달방 A');
  });

  it('잘못된 slug면 null을 반환한다', async () => {
    const result = await getFriendAccountDetailData('missing-account');

    expect(result).toBeNull();
  });
});
