import { BusinessHoursSection } from './business-hours-section';
import { InfoBottomCtaSection } from './info-bottom-cta-section';
import { InfoFaqSection } from './info-faq-section';
import { InfoPageHeaderSection } from './info-page-header-section';
import { LocationSection } from './location-section';
import { PricingSection } from './pricing-section';
import { QuickInfoSummarySection } from './quick-info-summary-section';
import { VisitorRulesSection } from './visitor-rules-section';
import type { InfoPageViewModel } from '../types';

interface InfoPageContainerProps {
  readonly page: InfoPageViewModel;
}

export function InfoPageContainer({ page }: InfoPageContainerProps) {
  return (
    <>
      <InfoPageHeaderSection header={page.header} />
      <QuickInfoSummarySection quickInfo={page.quickInfo} />
      <PricingSection pricing={page.pricing} />
      <BusinessHoursSection businessHours={page.businessHours} />
      <LocationSection location={page.location} />
      <VisitorRulesSection visitorRules={page.visitorRules} />
      <InfoFaqSection faq={page.faq} />
      <InfoBottomCtaSection bottomCta={page.bottomCta} />
    </>
  );
}
