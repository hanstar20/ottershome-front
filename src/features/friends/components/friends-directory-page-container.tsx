import type { FriendsDirectoryViewModel } from '../types';

import { AccountBottomCtaSection } from './account-bottom-cta-section';
import { FeaturedOtterRoomsSection } from './featured-otter-rooms-section';
import { FriendsPageHeader } from './friends-page-header';
import { OtherAnimalAccountsSection } from './other-animal-accounts-section';

interface FriendsDirectoryPageContainerProps {
  readonly page: FriendsDirectoryViewModel;
}

export function FriendsDirectoryPageContainer({ page }: FriendsDirectoryPageContainerProps) {
  return (
    <>
      <FriendsPageHeader header={page.header} />
      <FeaturedOtterRoomsSection accounts={page.featuredOtterRooms} />
      <OtherAnimalAccountsSection accounts={page.otherAnimalAccounts} />
      <AccountBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
