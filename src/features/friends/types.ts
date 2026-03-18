import type { AnimalAccountType } from '@/data/animals/animal-accounts';

export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface FriendsHeaderViewModel {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly pills: readonly string[];
}

export interface FriendDirectoryCardViewModel {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly accountType: AnimalAccountType;
  readonly category: string;
  readonly summary: string;
  readonly featuredLabel?: string;
  readonly memberNames: readonly string[];
  readonly previewImages: readonly string[];
}

export interface FriendsDirectoryViewModel {
  readonly header: FriendsHeaderViewModel;
  readonly featuredOtterRooms: readonly FriendDirectoryCardViewModel[];
  readonly otherAnimalAccounts: readonly FriendDirectoryCardViewModel[];
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: LinkAction;
    readonly secondaryCta: LinkAction;
  };
}

export interface FriendAccountProfileViewModel {
  readonly name: string;
  readonly category: string;
  readonly summary: string;
  readonly profileImageLabel: string;
  readonly stats: readonly {
    readonly label: string;
    readonly value: string;
  }[];
}

export interface FriendAccountMemberViewModel {
  readonly id: string;
  readonly name: string;
  readonly nickname?: string;
  readonly traits: readonly string[];
  readonly tmi: string;
  readonly imageLabel: string;
}

export interface FriendAccountGalleryItemViewModel {
  readonly id: string;
  readonly imageLabel: string;
  readonly caption: string;
  readonly tags: readonly string[];
  readonly seasonLabel?: string;
}

export interface FriendAccountDetailViewModel {
  readonly header: FriendsHeaderViewModel;
  readonly profile: FriendAccountProfileViewModel;
  readonly highlightTags: readonly string[];
  readonly members: readonly FriendAccountMemberViewModel[];
  readonly gallery: {
    readonly items: readonly FriendAccountGalleryItemViewModel[];
  };
  readonly tmi: {
    readonly items: readonly string[];
  };
  readonly bottomCta: {
    readonly title: string;
    readonly description: string;
    readonly primaryCta: LinkAction;
    readonly secondaryCta: LinkAction;
  };
}
