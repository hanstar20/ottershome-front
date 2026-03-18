export interface StaticNavigationChildItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface StaticNavigationItem {
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly StaticNavigationChildItem[];
}

export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export const primaryNavigationItems: readonly StaticNavigationItem[] = [
  { label: '소개', href: '/about' },
  { label: '동물 친구들', href: '/friends' },
  { label: '체험 프로그램', href: '/programs' },
  { label: '이용 안내', href: '/info' },
  {
    label: '커뮤니티',
    children: [
      {
        label: '미디어 속 이웃집수달',
        href: '/community/media',
        description: '방송과 협업 콘텐츠를 아카이브로 모아둔 공간',
      },
      {
        label: '공지사항',
        href: '/community/notice',
        description: '운영 소식과 중요한 안내를 확인하는 공간',
      },
    ],
  },
];

export const footerQuickLinks: readonly FooterLinkItem[] = [
  { label: '소개', href: '/about' },
  { label: '체험 프로그램', href: '/programs' },
  { label: '이용 안내', href: '/info' },
  { label: '공지사항', href: '/community/notice' },
];

export const footerExternalLinks: readonly FooterLinkItem[] = [
  { label: '네이버 예약', href: '/programs' },
  { label: '유튜브', href: 'https://www.youtube.com/', external: true },
];
