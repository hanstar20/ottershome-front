import { describe, expect, it } from 'vitest';

import { animalAccounts } from '@/data/animals/animal-accounts';

import { mapFriendsDirectoryData } from './map-friends-directory-data';

describe('mapFriendsDirectoryData', () => {
  it('수달 방 계정과 다른 동물 계정을 분리하고 정렬한다', () => {
    const result = mapFriendsDirectoryData({ accounts: animalAccounts });

    expect(result.featuredOtterRooms.length).toBeGreaterThan(0);
    expect(result.otherAnimalAccounts.length).toBeGreaterThan(0);
    expect(result.featuredOtterRooms[0]?.accountType).toBe('otter-room');
    expect(result.featuredOtterRooms[0]?.previewImages.length).toBeGreaterThan(0);
    expect(result.otherAnimalAccounts[0]?.accountType).toBe('species-group');
  });

  it('디렉토리 CTA와 헤더 문구를 생성한다', () => {
    const result = mapFriendsDirectoryData({ accounts: animalAccounts });

    expect(result.header.title).toBe('우리의 동물 친구들');
    expect(result.bottomCta.primaryCta.href).toBe('/programs');
    expect(result.bottomCta.secondaryCta.href).toBe('/');
  });
});
