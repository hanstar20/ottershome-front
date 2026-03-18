import type { CreatorSpotlightItem } from '@/data/home/creator-spotlight';

export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SectionHeadingModel {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
}

export interface HeroMetaPill {
  readonly id: string;
  readonly label: string;
  readonly value: string;
}

export interface HomeHeroViewModel {
  readonly heading: SectionHeadingModel;
  readonly primaryCta: LinkAction;
  readonly secondaryCta: LinkAction;
  readonly metaPills: readonly HeroMetaPill[];
}

export interface SpecialPointItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

export interface ProgramHighlightCard {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly priceSummary: string;
  readonly durationSummary: string;
  readonly cta: LinkAction;
  readonly emphasis: 'high' | 'medium';
}

export interface VideoHighlightCard {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly emphasis: 'featured' | 'supporting';
  readonly badge: string;
}

export interface MediaSpotlightCard {
  readonly id: string;
  readonly sourceName: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly publishedLabel: string;
}

export interface AnimalPreviewCard {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly href: string;
  readonly category: 'otter' | 'other';
  readonly badge: string;
}

export interface VisitInfoCard {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description?: string;
  readonly cta?: LinkAction;
}

export interface HomePageViewModel {
  readonly hero: HomeHeroViewModel;
  readonly specialPoints: {
    readonly heading: SectionHeadingModel;
    readonly items: readonly SpecialPointItem[];
  };
  readonly programHighlights: {
    readonly heading: SectionHeadingModel;
    readonly cards: readonly ProgramHighlightCard[];
  };
  readonly youtubeShowcase: {
    readonly heading: SectionHeadingModel;
    readonly videos: readonly VideoHighlightCard[];
    readonly channelCta: LinkAction;
  };
  readonly creatorSpotlight: {
    readonly heading: SectionHeadingModel;
    readonly items: readonly CreatorSpotlightItem[];
  };
  readonly mediaSpotlight: {
    readonly heading: SectionHeadingModel;
    readonly items: readonly MediaSpotlightCard[];
  };
  readonly animalFriendsPreview: {
    readonly heading: SectionHeadingModel;
    readonly items: readonly AnimalPreviewCard[];
    readonly cta: LinkAction;
  };
  readonly visitInfoSnapshot: {
    readonly heading: SectionHeadingModel;
    readonly items: readonly VisitInfoCard[];
  };
}
