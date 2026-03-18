export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface InfoHeaderViewModel {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly pills: readonly string[];
}

export interface QuickInfoCard {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description: string;
  readonly cta?: LinkAction;
}

export interface PricingCard {
  readonly id: string;
  readonly label: string;
  readonly price: string;
  readonly description?: string;
}

export interface BusinessHoursItem {
  readonly label: string;
  readonly value: string;
}

export interface FaqItemViewModel {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface InfoPageViewModel {
  readonly header: InfoHeaderViewModel;
  readonly quickInfo: {
    readonly cards: readonly QuickInfoCard[];
  };
  readonly pricing: {
    readonly cards: readonly PricingCard[];
    readonly notice: string;
  };
  readonly businessHours: {
    readonly items: readonly BusinessHoursItem[];
    readonly holidayNotice: string;
  };
  readonly location: {
    readonly address: string;
    readonly phone: string;
    readonly transportNote: string;
    readonly mapEmbedUrl?: string | null;
    readonly primaryCta: LinkAction;
    readonly secondaryCta?: LinkAction;
  };
  readonly visitorRules: {
    readonly warningTitle: string;
    readonly warnings: readonly string[];
    readonly checklist: readonly string[];
  };
  readonly faq: {
    readonly items: readonly FaqItemViewModel[];
    readonly emptyMessage: string;
  };
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: LinkAction;
    readonly secondaryCta: LinkAction;
  };
}
