import type { AboutPageViewModel } from '../types';

import { AboutBottomCtaSection } from './about-bottom-cta-section';
import { AboutCareSection } from './about-care-section';
import { AboutPageHeaderSection } from './about-page-header-section';
import { AboutPromisesSection } from './about-promises-section';
import { AboutStorySection } from './about-story-section';
import { AboutTeamSection } from './about-team-section';

interface AboutPageContainerProps {
  readonly page: AboutPageViewModel;
}

export function AboutPageContainer({ page }: AboutPageContainerProps) {
  return (
    <>
      <AboutPageHeaderSection header={page.header} />
      <AboutStorySection story={page.story} />
      <AboutPromisesSection promises={page.promises} />
      <AboutTeamSection team={page.team} />
      <AboutCareSection care={page.care} />
      <AboutBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
