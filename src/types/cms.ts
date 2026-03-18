export interface SiteSettings {
  readonly businessHoursWeekday: string;
  readonly businessHoursWeekend: string;
  readonly lastEntryTime?: string | null;
  readonly holidayNotice?: string | null;
  readonly address: string;
  readonly phone: string;
  readonly mapEmbedUrl?: string | null;
  readonly reservationUrl: string;
  readonly visitorNotice?: string | null;
}

export interface PopupNotice {
  readonly enabled: boolean;
  readonly title?: string | null;
  readonly message?: string | null;
  readonly linkLabel?: string | null;
  readonly linkUrl?: string | null;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly sortOrder: number;
  readonly isVisible: boolean;
}

export interface ProgramPriceNote {
  readonly label: string;
  readonly value: string;
}

export interface PricingSettings {
  readonly adultPrice: number;
  readonly teenPrice?: number | null;
  readonly childPrice?: number | null;
  readonly groupPriceNote?: string | null;
  readonly programPriceNotes: readonly ProgramPriceNote[];
  readonly pricingNotice?: string | null;
}

export interface Notice {
  readonly id: string;
  readonly title: string;
  readonly summary?: string | null;
  readonly body: string;
  readonly publishedAt: string;
  readonly isPinned: boolean;
  readonly isVisible: boolean;
}
