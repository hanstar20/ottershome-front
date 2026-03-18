import { BasicExperienceSection } from './basic-experience-section';
import { BookingGuideSection } from './booking-guide-section';
import { ProgramBottomCtaSection } from './program-bottom-cta-section';
import { ProgramComparisonSection } from './program-comparison-section';
import { ProgramFaqSection } from './program-faq-section';
import { ProgramOverviewSection } from './program-overview-section';
import { ProgramRulesSection } from './program-rules-section';
import { ProgramsHeroSection } from './programs-hero-section';
import { SpecialExperienceSection } from './special-experience-section';
import type { ProgramsPageViewModel } from '../types';

interface ProgramsPageContainerProps {
  readonly page: ProgramsPageViewModel;
}

export function ProgramsPageContainer({ page }: ProgramsPageContainerProps) {
  return (
    <>
      <ProgramsHeroSection hero={page.hero} />
      <ProgramOverviewSection overview={page.overview} />
      <SpecialExperienceSection specialExperience={page.specialExperience} />
      <BasicExperienceSection basicExperience={page.basicExperience} />
      <ProgramComparisonSection comparison={page.comparison} />
      <BookingGuideSection bookingGuide={page.bookingGuide} />
      <ProgramRulesSection rules={page.rules} />
      <ProgramFaqSection faq={page.faq} />
      <ProgramBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
