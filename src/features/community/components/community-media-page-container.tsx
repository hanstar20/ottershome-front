import { CommunityBottomCtaSection } from './community-bottom-cta-section';
import { CommunityPageHeader } from './community-page-header';
import { FeaturedMediaHighlight } from './featured-media-highlight';
import { MediaGridSection } from './media-grid-section';
import type { CommunityMediaPageViewModel } from '../types';

interface CommunityMediaPageContainerProps {
  readonly page: CommunityMediaPageViewModel;
}

export function CommunityMediaPageContainer({ page }: CommunityMediaPageContainerProps) {
  return (
    <>
      <CommunityPageHeader header={page.header} />
      <FeaturedMediaHighlight featuredMedia={page.featuredMedia} />
      <MediaGridSection mediaGrid={page.mediaGrid} />
      <CommunityBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
