import { animalAccounts } from '@/data/animals/animal-accounts';

import type { FriendAccountDetailViewModel } from '../types';
import { mapFriendAccountDetailData } from './map-friend-account-detail-data';

export async function getFriendAccountDetailData(
  slug: string
): Promise<FriendAccountDetailViewModel | null> {
  const account = animalAccounts.find((item) => item.slug === slug);

  if (!account) {
    return null;
  }

  return mapFriendAccountDetailData({ account });
}
