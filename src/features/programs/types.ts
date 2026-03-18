export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface ProgramsHeroViewModel {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly badges: readonly string[];
  readonly primaryCta: LinkAction;
  readonly secondaryCta: LinkAction;
}

export interface ProgramOverviewCard {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly audience: string;
  readonly bookingMode: string;
  readonly cta: LinkAction;
  readonly emphasis: 'high' | 'medium';
}

export interface SpecialExperienceInfoCard {
  readonly title: string;
  readonly description: string;
}

export interface FaqViewModelItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ProgramsPageViewModel {
  readonly hero: ProgramsHeroViewModel;
  readonly overview: {
    readonly cards: readonly ProgramOverviewCard[];
  };
  readonly specialExperience: {
    readonly priceSummary: string;
    readonly flowSteps: readonly string[];
    readonly infoCards: readonly SpecialExperienceInfoCard[];
    readonly primaryCta: LinkAction;
  };
  readonly basicExperience: {
    readonly title: string;
    readonly description: string;
  };
  readonly comparison: {
    readonly rows: readonly {
      readonly label: string;
      readonly special: string;
      readonly basic: string;
    }[];
  };
  readonly bookingGuide: {
    readonly steps: readonly string[];
    readonly primaryCta: LinkAction;
    readonly secondaryCta?: LinkAction;
  };
  readonly rules: {
    readonly warnings: readonly string[];
    readonly checklist: readonly string[];
  };
  readonly faq: {
    readonly items: readonly FaqViewModelItem[];
  };
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: LinkAction;
    readonly secondaryCta: LinkAction;
  };
}
