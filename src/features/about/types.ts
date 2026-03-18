export interface LinkAction {
  readonly label: string;
  readonly href: string;
}

export interface AboutHeaderViewModel {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly pills: readonly string[];
}

export interface AboutPromiseCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutTeamMemberViewModel {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly summary: string;
  readonly philosophy: string;
  readonly photoLabel: string;
}

export interface AboutCareItemViewModel {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly photoLabel: string;
}

export interface AboutPageViewModel {
  readonly header: AboutHeaderViewModel;
  readonly story: {
    readonly eyebrow: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly photoLabel: string;
    readonly featuredQuote: string;
  };
  readonly promises: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AboutPromiseCard[];
  };
  readonly team: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly members: readonly AboutTeamMemberViewModel[];
    readonly emptyMessage: string;
  };
  readonly care: {
    readonly eyebrow: string;
    readonly title: string;
    readonly description: string;
    readonly items: readonly AboutCareItemViewModel[];
  };
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: LinkAction;
    readonly secondaryCta: LinkAction;
  };
}
