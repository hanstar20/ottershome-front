import { CommunityBottomCtaSection } from './community-bottom-cta-section';
import { CommunityPageHeader } from './community-page-header';
import { NoticeListSection } from './notice-list-section';
import { PinnedNoticeBand } from './pinned-notice-band';
import type { CommunityNoticePageViewModel } from '../types';

interface CommunityNoticePageContainerProps {
  readonly page: CommunityNoticePageViewModel;
}

export function CommunityNoticePageContainer({ page }: CommunityNoticePageContainerProps) {
  return (
    <>
      <CommunityPageHeader header={page.header} />
      <PinnedNoticeBand pinnedNotices={page.pinnedNotices} />
      <NoticeListSection noticeList={page.noticeList} />
      <CommunityBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
