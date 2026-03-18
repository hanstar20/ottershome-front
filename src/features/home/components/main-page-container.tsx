import { AnimalFriendsPreviewSection } from './animal-friends-preview-section';
import { CreatorSpotlightSection } from './creator-spotlight-section';
import { HomeHeroSection } from './home-hero-section';
import { MediaSpotlightSection } from './media-spotlight-section';
import { ProgramHighlightsSection } from './program-highlights-section';
import { SpecialPointsSection } from './special-points-section';
import { VisitInfoSnapshotSection } from './visit-info-snapshot-section';
import { YouTubeShowcaseSection } from './youtube-showcase-section';
import type { HomePageViewModel } from '../types';

interface MainPageContainerProps {
  readonly page: HomePageViewModel;
}

export function MainPageContainer({ page }: MainPageContainerProps) {
  return (
    <>
      <HomeHeroSection hero={page.hero} />
      <SpecialPointsSection section={page.specialPoints} />
      <ProgramHighlightsSection section={page.programHighlights} />
      <YouTubeShowcaseSection section={page.youtubeShowcase} />
      <CreatorSpotlightSection section={page.creatorSpotlight} />
      <MediaSpotlightSection section={page.mediaSpotlight} />
      <AnimalFriendsPreviewSection section={page.animalFriendsPreview} />
      <VisitInfoSnapshotSection section={page.visitInfoSnapshot} />
    </>
  );
}
