import type { CreatorSpotlightItem } from './creator-spotlight';

export type MainPageSectionId =
  | 'hero'
  | 'specialPoints'
  | 'programHighlights'
  | 'youtubeShowcase'
  | 'creatorSpotlight'
  | 'mediaSpotlight'
  | 'animalFriendsPreview'
  | 'visitInfoSnapshot';

export type MainPageAsyncState = 'loading' | 'ready' | 'empty' | 'error';

export type DataOwner = 'cms' | 'code' | 'mixed';

export interface LinkAction {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SectionHeading {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
}

export interface HeroMetaPill {
  readonly id: string;
  readonly label: string;
  readonly value: string;
}

export interface HomeHeroSectionProps {
  readonly heading: SectionHeading;
  readonly primaryCta: LinkAction;
  readonly secondaryCta: LinkAction;
  readonly metaPills: readonly HeroMetaPill[];
  readonly backgroundAssetId: 'brand-water-banner';
}

export interface SpecialPointItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly iconKey: string;
}

export interface SpecialPointsSectionProps {
  readonly heading: SectionHeading;
  readonly items: readonly SpecialPointItem[];
}

export interface ProgramHighlightCard {
  readonly id: string;
  readonly label?: string;
  readonly title: string;
  readonly description: string;
  readonly priceSummary?: string;
  readonly durationSummary?: string;
  readonly cta: LinkAction;
  readonly emphasis: 'high' | 'medium';
}

export interface ProgramHighlightsSectionProps {
  readonly heading: SectionHeading;
  readonly cards: readonly ProgramHighlightCard[];
}

export interface VideoHighlightCard {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly thumbnailImage: string;
  readonly thumbnailAlt: string;
  readonly href: string;
  readonly emphasis: 'featured' | 'supporting';
}

export interface YouTubeShowcaseSectionProps {
  readonly heading: SectionHeading;
  readonly featuredVideo: VideoHighlightCard;
  readonly supportingVideos: readonly VideoHighlightCard[];
  readonly channelCta: LinkAction;
}

export interface CreatorSpotlightSectionProps {
  readonly heading: SectionHeading;
  readonly items: readonly CreatorSpotlightItem[];
}

export interface MediaSpotlightCard {
  readonly id: string;
  readonly sourceName: string;
  readonly title: string;
  readonly summary?: string;
  readonly thumbnailImage?: string;
  readonly href?: string;
  readonly publishedLabel?: string;
}

export interface MediaSpotlightSectionProps {
  readonly heading: SectionHeading;
  readonly items: readonly MediaSpotlightCard[];
}

export interface AnimalPreviewCard {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
  readonly image: string;
  readonly href: string;
  readonly category: 'otter' | 'other';
}

export interface AnimalFriendsPreviewSectionProps {
  readonly heading: SectionHeading;
  readonly items: readonly AnimalPreviewCard[];
  readonly cta: LinkAction;
}

export interface VisitInfoCard {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description?: string;
  readonly cta?: LinkAction;
}

export interface VisitInfoSnapshotSectionProps {
  readonly heading: SectionHeading;
  readonly items: readonly VisitInfoCard[];
}

export interface MainPageViewModel {
  readonly hero: HomeHeroSectionProps;
  readonly specialPoints: SpecialPointsSectionProps;
  readonly programHighlights: ProgramHighlightsSectionProps;
  readonly youtubeShowcase: YouTubeShowcaseSectionProps;
  readonly creatorSpotlight: CreatorSpotlightSectionProps;
  readonly mediaSpotlight: MediaSpotlightSectionProps;
  readonly animalFriendsPreview: AnimalFriendsPreviewSectionProps;
  readonly visitInfoSnapshot: VisitInfoSnapshotSectionProps;
}

export interface MainPageSectionContract {
  readonly id: MainPageSectionId;
  readonly componentName: string;
  readonly dataOwner: DataOwner;
  readonly purpose: string;
  readonly emptyBehavior: string;
  readonly errorBehavior: string;
}

export interface ComponentFileSpec {
  readonly componentName: string;
  readonly suggestedPath: string;
  readonly responsibility: string;
  readonly runtime: 'server' | 'client' | 'shared';
}

export const mainPageSectionOrder: readonly MainPageSectionId[] = [
  'hero',
  'specialPoints',
  'programHighlights',
  'youtubeShowcase',
  'creatorSpotlight',
  'mediaSpotlight',
  'animalFriendsPreview',
  'visitInfoSnapshot',
];

export const mainPageSectionContracts: readonly MainPageSectionContract[] = [
  {
    id: 'hero',
    componentName: 'HomeHeroSection',
    dataOwner: 'mixed',
    purpose: '브랜드 첫인상 형성과 최우선 예약 CTA 제공',
    emptyBehavior: '브랜드 토큰 기반 fallback hero 사용',
    errorBehavior: '배경 자산 없이 텍스트 hero만 유지',
  },
  {
    id: 'specialPoints',
    componentName: 'SpecialPointsSection',
    dataOwner: 'code',
    purpose: '방문 이유를 빠르게 요약',
    emptyBehavior: '섹션 미노출 대신 다음 섹션과 자연스럽게 연결',
    errorBehavior: '고정 카드 데이터로 대체 가능',
  },
  {
    id: 'programHighlights',
    componentName: 'ProgramHighlightsSection',
    dataOwner: 'mixed',
    purpose: '프로그램 위계 설명과 예약 전환 유도',
    emptyBehavior: '기본 교감 체험 카드만 유지',
    errorBehavior: '가격 없는 설명형 카드로 축소',
  },
  {
    id: 'youtubeShowcase',
    componentName: 'YouTubeShowcaseSection',
    dataOwner: 'code',
    purpose: '온라인 팬덤 및 외부 채널 유입 유도',
    emptyBehavior: '채널 CTA만 유지 가능',
    errorBehavior: '섹션 미노출 가능',
  },
  {
    id: 'creatorSpotlight',
    componentName: 'CreatorSpotlightSection',
    dataOwner: 'code',
    purpose: '부담 없는 보조 사회적 증거와 흥미 유발',
    emptyBehavior: '섹션 미노출 후 media spotlight 유지',
    errorBehavior: '메인 흐름 유지, 섹션만 숨김',
  },
  {
    id: 'mediaSpotlight',
    componentName: 'MediaSpotlightSection',
    dataOwner: 'code',
    purpose: '방송/언론 중심 신뢰 요소 노출',
    emptyBehavior: '로고 스트립 없이 카드만 유지 가능',
    errorBehavior: '섹션 미노출 가능',
  },
  {
    id: 'animalFriendsPreview',
    componentName: 'AnimalFriendsPreviewSection',
    dataOwner: 'code',
    purpose: '동물 친구들 페이지 탐색 유도',
    emptyBehavior: '섹션 헤딩과 CTA만 유지 가능',
    errorBehavior: '메인 흐름 유지, 섹션 축소',
  },
  {
    id: 'visitInfoSnapshot',
    componentName: 'VisitInfoSnapshotSection',
    dataOwner: 'cms',
    purpose: '운영시간, 위치, 예약 링크를 빠르게 재확인',
    emptyBehavior: '핵심 연락처만 남긴 축소 카드 사용',
    errorBehavior: '문의 유도형 fallback 카드 표시',
  },
];

export const mainPageSuggestedFiles: readonly ComponentFileSpec[] = [
  {
    componentName: 'MainPageContainer',
    suggestedPath: 'src/app/(site)/page.tsx',
    responsibility: '메인 페이지 서버 조립과 섹션 순서 관리',
    runtime: 'server',
  },
  {
    componentName: 'HomeHeroSection',
    suggestedPath: 'src/features/home/components/home-hero-section.tsx',
    responsibility: 'hero 비주얼, 카피, CTA, 메타 pill 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'SpecialPointsSection',
    suggestedPath: 'src/features/home/components/special-points-section.tsx',
    responsibility: '4개 핵심 가치 카드 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'ProgramHighlightsSection',
    suggestedPath: 'src/features/home/components/program-highlights-section.tsx',
    responsibility: '특별 체험과 기본 체험 위계 카드 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'YouTubeShowcaseSection',
    suggestedPath: 'src/features/home/components/youtube-showcase-section.tsx',
    responsibility: '대표 영상과 보조 영상 카드 구성',
    runtime: 'shared',
  },
  {
    componentName: 'CreatorSpotlightSection',
    suggestedPath: 'src/features/home/components/creator-spotlight-section.tsx',
    responsibility: '크리에이터 협업 카드와 보조 사회적 증거 위계 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'MediaSpotlightSection',
    suggestedPath: 'src/features/home/components/media-spotlight-section.tsx',
    responsibility: '공식 미디어 노출 카드와 로고 스트립 구성',
    runtime: 'shared',
  },
  {
    componentName: 'AnimalFriendsPreviewSection',
    suggestedPath: 'src/features/home/components/animal-friends-preview-section.tsx',
    responsibility: '수달/다른 동물 프리뷰 카드 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'VisitInfoSnapshotSection',
    suggestedPath: 'src/features/home/components/visit-info-snapshot-section.tsx',
    responsibility: '운영시간, 주소, 연락처, 예약 CTA 카드 렌더링',
    runtime: 'shared',
  },
  {
    componentName: 'NoticePopupController',
    suggestedPath: 'src/components/layout/notice-popup-controller.tsx',
    responsibility: '공통 팝업 공지 상태와 오늘 하루 보지 않기 처리',
    runtime: 'client',
  },
  {
    componentName: 'mapMainPageDataToViewModel',
    suggestedPath: 'src/features/home/lib/map-main-page-data-to-view-model.ts',
    responsibility: 'CMS, 코드 데이터, 정적 데이터를 메인 페이지 뷰 모델로 조합',
    runtime: 'server',
  },
];
