export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface CommunityHeaderViewModel {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly links: readonly LinkAction[];
}

export interface CommunityMediaCard {
  readonly id: string;
  readonly sourceName: string;
  readonly title: string;
  readonly summary: string;
  readonly href: string;
  readonly publishedLabel: string;
  readonly visualLabel: string;
  readonly accentColor: string;
}

export interface CommunityNoticeListItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly href: string;
  readonly isPinned: boolean;
}

export interface CommunityBottomCtaViewModel {
  readonly title: string;
  readonly description: string;
  readonly primaryCta: LinkAction;
  readonly secondaryCta: LinkAction;
}

export interface CommunityMediaPageViewModel {
  readonly header: CommunityHeaderViewModel;
  readonly featuredMedia: CommunityMediaCard;
  readonly mediaGrid: {
    readonly items: readonly CommunityMediaCard[];
  };
  readonly bottomCta: CommunityBottomCtaViewModel;
}

export interface CommunityNoticePageViewModel {
  readonly header: CommunityHeaderViewModel;
  readonly pinnedNotices: readonly CommunityNoticeListItem[];
  readonly noticeList: readonly CommunityNoticeListItem[];
  readonly bottomCta: CommunityBottomCtaViewModel;
}

export interface CommunityNoticeDetailViewModel {
  readonly header: CommunityHeaderViewModel;
  readonly article: {
    readonly title: string;
    readonly summary?: string;
    readonly body: string;
    readonly publishedAt: string;
    readonly isPinned: boolean;
  };
  readonly bottomCta: CommunityBottomCtaViewModel;
}
