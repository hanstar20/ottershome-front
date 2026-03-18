import { animalAccounts } from '@/data/animals/animal-accounts';

import type { FriendsDirectoryViewModel } from '../types';
import { mapFriendsDirectoryData } from './map-friends-directory-data';

export async function getFriendsDirectoryData(): Promise<FriendsDirectoryViewModel> {
  return mapFriendsDirectoryData({ accounts: animalAccounts });
}
