import { describe, expect, it } from 'vitest';

import { animalAccounts } from '@/data/animals/animal-accounts';

import { mapFriendAccountDetailData } from './map-friend-account-detail-data';

describe('mapFriendAccountDetailData', () => {
  it('계정 상세 뷰모델을 프로필/하이라이트/멤버/갤러리/TMI 구조로 만든다', () => {
    const account = animalAccounts[0];
    if (!account) {
      throw new Error('animalAccounts seed is required');
    }

    const result = mapFriendAccountDetailData({ account });

    expect(result.profile.name).toBe(account.name);
    expect(result.highlightTags.length).toBeGreaterThan(0);
    expect(result.members.length).toBe(account.members.length);
    expect(result.gallery.items.length).toBeGreaterThan(0);
    expect(result.tmi.items.length).toBeGreaterThan(0);
    expect(result.bottomCta.primaryCta.href).toBe('/friends');
  });
});
