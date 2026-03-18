import type { FriendAccountDetailViewModel } from '../types';

import { AccountBottomCtaSection } from './account-bottom-cta-section';
import { AccountGallerySection } from './account-gallery-section';
import { AccountHighlightTags } from './account-highlight-tags';
import { AccountMembersSection } from './account-members-section';
import { AccountProfileHeader } from './account-profile-header';
import { AccountTmiSection } from './account-tmi-section';

interface FriendAccountPageContainerProps {
  readonly page: FriendAccountDetailViewModel;
}

export function FriendAccountPageContainer({ page }: FriendAccountPageContainerProps) {
  return (
    <>
      <AccountProfileHeader bottomCta={page.bottomCta} profile={page.profile} />
      <AccountHighlightTags tags={page.highlightTags} />
      <AccountMembersSection members={page.members} />
      <AccountGallerySection gallery={page.gallery} />
      <AccountTmiSection tmi={page.tmi} />
      <AccountBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
