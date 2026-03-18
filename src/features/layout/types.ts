export interface LayoutLinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface NavigationChildItem extends LayoutLinkAction {
  readonly description?: string;
}

export interface NavigationItem {
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly NavigationChildItem[];
}

export interface NoticeBarViewModel {
  readonly label: string;
  readonly title: string;
  readonly href?: string;
}

export interface PopupNoticeViewModel {
  readonly enabled: boolean;
  readonly title?: string;
  readonly message?: string;
  readonly action?: LayoutLinkAction;
}

export interface HeaderViewModel {
  readonly brandName: string;
  readonly brandTagline: string;
  readonly homeHref: string;
  readonly navItems: readonly NavigationItem[];
  readonly primaryCta: LayoutLinkAction;
}

export interface FooterInfoItem {
  readonly label: string;
  readonly value: string;
}

export interface FooterViewModel {
  readonly brandLabel: string;
  readonly summary: string;
  readonly infoItems: readonly FooterInfoItem[];
  readonly quickLinks: readonly LayoutLinkAction[];
  readonly externalLinks: readonly LayoutLinkAction[];
}

export interface SiteLayoutViewModel {
  readonly noticeBar: NoticeBarViewModel | null;
  readonly popupNotice: PopupNoticeViewModel | null;
  readonly header: HeaderViewModel;
  readonly footer: FooterViewModel;
}
