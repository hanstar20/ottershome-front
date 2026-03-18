import { CommunityBottomCtaSection } from './community-bottom-cta-section';
import { CommunityPageHeader } from './community-page-header';
import { NoticeDetailArticle } from './notice-detail-article';
import type { CommunityNoticeDetailViewModel } from '../types';

interface CommunityNoticeDetailPageContainerProps {
  readonly page: CommunityNoticeDetailViewModel;
}

export function CommunityNoticeDetailPageContainer({ page }: CommunityNoticeDetailPageContainerProps) {
  return (
    <>
      <CommunityPageHeader header={page.header} />
      <NoticeDetailArticle article={page.article} />
      <CommunityBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
