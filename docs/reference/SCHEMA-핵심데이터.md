# SCHEMA-핵심데이터

## 문서 정보
- 상태: draft
- 목적: 이웃집수달 프로젝트 전반에서 사용하는 핵심 데이터 엔티티, 필드 규칙, 소유권, 사용 페이지를 한 곳에서 고정한다.
- 기준 문서
  - `docs/prd/PRD-이웃집수달.md`
  - `docs/specs/SPEC-메인페이지.md`
  - `docs/specs/SPEC-이용안내페이지.md`
  - `docs/specs/SPEC-커뮤니티페이지.md`
  - `docs/specs/SPEC-동물친구들페이지.md`
  - `docs/reference/creator-spotlight.ts`
  - `docs/reference/brand-assets.ts`

## 1. 목적과 사용 방식
- 이 문서는 구현 전 `필드명`, `소유권`, `nullable 여부`, `사용 위치`를 통일하기 위한 기준 문서다.
- 타입 정의, mock data, Sanity 스키마, mapper 작성 시 이 문서를 우선 참조한다.
- 같은 의미의 데이터가 문서마다 다른 이름으로 흩어지는 것을 방지한다.

## 2. 데이터 소유권 분류

### 2.1 `Sanity CMS`
- `siteSettings`
- `pricingSettings`
- `faqItem`
- `notice`
- `popupNotice`

### 2.2 `개발자 관리 코드/JSON`
- `creatorSpotlightItem`
- `mediaSpotlightItem`
- `youtubeShowcaseItem`
- `animalAccount`
- `animalMember`
- `animalPost`
- `brandAsset`

### 2.3 `혼합`
- 메인 Hero 메타 정보
- 프로그램 페이지 가격/링크 혼합 구조

## 3. 공통 필드 규칙

### 3.1 식별 필드
- `id: string`
  - 시스템 내부 식별용
- `slug: string`
  - 라우트 기반 상세 페이지가 필요할 때 사용

### 3.2 노출 제어 필드
- `isVisible: boolean`
  - 공개 페이지 노출 여부
- `isPinned: boolean`
  - 공지/강조 항목 우선 노출 여부
- `sortOrder: number`
  - 수동 정렬용

### 3.3 텍스트 필드
- `title`
  - 가장 먼저 읽히는 제목
- `summary`
  - 카드/리스트용 짧은 설명
- `body`
  - 상세 본문
- `description`
  - 구조적 설명 또는 보조 문구

규칙
- 카드 요약은 `summary`
- 긴 상세 본문은 `body`
- 프로필/도메인 설명은 `description` 또는 `summary`로 구분해 사용한다.

### 3.4 이미지 필드
- `image: string`
- `thumbnailImage: string`
- `profileImage: string`
- `gallery: string[] | animalPost[]`
- 모든 의미 있는 이미지에는 대체 텍스트 또는 대체 설명이 필요하다.

### 3.5 링크 필드
- `href: string`
- `reservationUrl: string`
- `externalUrl?: string | null`
- `mapEmbedUrl?: string | null`

규칙
- 외부 링크는 가능하면 `external` 의미를 UI에서 드러낸다.
- 링크가 필수인데 값이 없으면 fallback CTA 또는 섹션 축소가 필요하다.

## 4. 핵심 페이지별 데이터 맵

| 페이지 | 주요 데이터 | 소유권 |
| --- | --- | --- |
| `/` | `siteSettings`, `popupNotice`, `creatorSpotlightItem`, `mediaSpotlightItem`, `youtubeShowcaseItem`, `animalAccount` preview | 혼합 |
| `/programs` | `siteSettings`, `pricingSettings`, FAQ 일부 | 혼합 |
| `/info` | `siteSettings`, `pricingSettings`, `faqItem` | Sanity |
| `/community/media` | `mediaSpotlightItem` | 코드/JSON |
| `/community/notice` | `notice` | Sanity |
| `/friends` | `animalAccount` | 코드/JSON |
| `/friends/[slug]` | `animalAccount`, `animalMember`, `animalPost` | 코드/JSON |
| `/about` | 소개용 텍스트/프로필 데이터 | 코드/JSON |

## 5. Sanity CMS 스키마

### 5.1 `siteSettings`

목적
- 운영 정보와 공용 연락/위치/예약 정보를 제공한다.

필드
```ts
interface SiteSettings {
  businessHoursWeekday: string;
  businessHoursWeekend: string;
  lastEntryTime?: string | null;
  holidayNotice?: string | null;
  address: string;
  phone: string;
  mapEmbedUrl?: string | null;
  reservationUrl: string;
  visitorNotice?: string | null;
}
```

사용 페이지
- `/`
- `/programs`
- `/info`
- 공통 푸터

검증 규칙
- `address`, `phone`, `reservationUrl`는 사실상 필수
- `reservationUrl`은 유효 URL이어야 함

### 5.2 `pricingSettings`

목적
- 입장료와 프로그램 관련 비용 정보를 제공한다.

필드
```ts
interface ProgramPriceNote {
  label: string;
  value: string;
}

interface PricingSettings {
  adultPrice: number;
  teenPrice?: number | null;
  childPrice?: number | null;
  groupPriceNote?: string | null;
  programPriceNotes: ProgramPriceNote[];
  pricingNotice?: string | null;
}
```

사용 페이지
- `/programs`
- `/info`

검증 규칙
- 금액은 0 이상
- `programPriceNotes`는 빈 배열 허용

### 5.3 `faqItem`

목적
- 반복 질문을 구조화해 제공한다.

필드
```ts
interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
  isVisible: boolean;
}
```

사용 페이지
- `/info`
- `/programs` 일부 재사용 가능

검증 규칙
- `question`, `answer` 필수
- `isVisible: false`면 공개 페이지 미노출

### 5.4 `notice`

목적
- 운영 공지, 이벤트, 휴무 변경을 제공한다.

필드
```ts
interface Notice {
  id: string;
  title: string;
  summary?: string | null;
  body: string;
  publishedAt: string;
  isPinned: boolean;
  isVisible: boolean;
}
```

사용 페이지
- `/community/notice`
- `/community/notice/[id]`
- 메인 공지 바/팝업 확장 가능

검증 규칙
- `title`, `body`, `publishedAt` 필수
- `isPinned`는 상단 강조용이므로 과도한 개수 금지

### 5.5 `popupNotice`

목적
- 메인 진입 시 공지 팝업을 제어한다.

필드
```ts
interface PopupNotice {
  enabled: boolean;
  title?: string | null;
  message?: string | null;
  linkLabel?: string | null;
  linkUrl?: string | null;
}
```

사용 페이지
- `/`
- 공통 레이아웃 공지 시스템

검증 규칙
- `enabled`가 `true`면 `title` 또는 `message` 중 최소 하나 필요

## 6. 코드/JSON 스키마

### 6.1 `creatorSpotlightItem`

목적
- 메인 페이지의 보조 사회적 증거 섹션을 구성한다.

필드
```ts
type CreatorSpotlightTone = 'soft-trust' | 'fun-interest';
type CreatorSpotlightLinkType = 'video' | 'channel' | 'playlist';

interface CreatorSpotlightLink {
  href: string;
  label: string;
  type: CreatorSpotlightLinkType;
  opensInNewTab: boolean;
}

interface CreatorSpotlightItem {
  id: string;
  creatorName: string;
  channelName?: string;
  thumbnailImage: string;
  thumbnailAlt: string;
  summary: string;
  featuredQuote?: string;
  publishedLabel?: string;
  tone: CreatorSpotlightTone;
  metrics: {
    priority: number;
    isHighlighted: boolean;
  };
  link: CreatorSpotlightLink;
  tags: string[];
}
```

사용 페이지
- `/`

검증 규칙
- `metrics.isHighlighted`는 최대 1개만 `true`
- `priority`는 중복 없이 정렬 가능해야 함

### 6.2 `brandAsset`

목적
- 브랜드 이미지 자산의 용도와 안전 영역을 고정한다.

필드
```ts
type BrandAssetUsageType = 'hero' | 'banner' | 'section-accent' | 'popup';

interface SafeArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface BrandAsset {
  id: string;
  filePath: string;
  usageType: BrandAssetUsageType;
  directUseAllowed: boolean;
  containsEmbeddedText: boolean;
  desktopSafeArea: SafeArea;
  mobileSafeArea: SafeArea;
  fallbackBackground: string;
  altText: string;
  designNotes: string[];
}
```

사용 페이지
- `/`
- `/programs`

### 6.3 `mediaSpotlightItem`

목적
- 미디어/방송 노출을 카드형으로 정리한다.

권장 필드
```ts
interface MediaSpotlightItem {
  id: string;
  sourceName: string;
  title: string;
  summary?: string | null;
  thumbnailImage?: string | null;
  externalUrl?: string | null;
  publishedLabel?: string | null;
  isFeatured?: boolean;
  sortOrder?: number;
}
```

사용 페이지
- `/`
- `/community/media`

### 6.4 `youtubeShowcaseItem`

목적
- 메인 페이지 유튜브 섹션을 구성한다.

권장 필드
```ts
interface YoutubeShowcaseItem {
  id: string;
  title: string;
  summary: string;
  thumbnailImage: string;
  thumbnailAlt: string;
  href: string;
  emphasis: 'featured' | 'supporting';
}
```

사용 페이지
- `/`

### 6.5 `animalAccount`

목적
- 동물 친구들 계정형 UI의 핵심 엔티티

필드
```ts
type AnimalAccountType = 'otter-room' | 'species-group' | 'individual';

interface AnimalAccount {
  id: string;
  slug: string;
  name: string;
  accountType: AnimalAccountType;
  category: string;
  summary: string;
  profileImage: string;
  memberCount: number;
  highlightTags: string[];
  gallery: AnimalPost[];
  members: AnimalMember[];
  sortOrder?: number;
  featuredLabel?: string;
  ctaLabel?: string;
}
```

사용 페이지
- `/friends`
- `/friends/[slug]`

검증 규칙
- 수달 계정은 `accountType: 'otter-room'`
- `/friends` 상단 노출은 수달 계정 우선 정렬

### 6.6 `animalMember`

목적
- 사육방/계정에 속한 개별 동물을 compact card로 표현

필드
```ts
interface AnimalMember {
  id: string;
  name: string;
  nickname?: string | null;
  traits: string[];
  tmi?: string | null;
  image: string;
}
```

사용 페이지
- `/friends/[slug]`

### 6.7 `animalPost`

목적
- 계정 상세의 큐레이션형 대표 순간 갤러리 구성

필드
```ts
interface AnimalPost {
  id: string;
  image: string;
  caption?: string | null;
  tags?: string[];
  seasonLabel?: string | null;
  postedAt?: string | null;
  isFeatured?: boolean;
  sortOrder?: number;
}
```

사용 페이지
- `/friends/[slug]`

검증 규칙
- 최근순 SNS가 아니라 대표 순간 큐레이션 기준
- 계정당 3~6개 우선 권장

### 6.8 `galleryLightbox`

목적
- 동물 친구들 상세의 라이트박스 상태를 관리

필드
```ts
interface GalleryLightboxState {
  isOpen: boolean;
  activePostId?: string | null;
  activeAccountSlug?: string | null;
}
```

사용 페이지
- `/friends/[slug]`

## 7. 공통 fallback 규칙
- 링크 필수 데이터가 비어 있으면 버튼 비활성보다 `문의` 또는 섹션 미노출을 우선 검토한다.
- 이미지가 비어 있으면 placeholder를 사용하되, 레이아웃이 무너지면 안 된다.
- CMS 데이터가 실패해도 페이지 전체보다 섹션 단위 fallback을 우선한다.
- 본문형 데이터는 비어 있어도 상위 제목/설명/CTA로 페이지 맥락을 유지한다.

## 8. 네이밍 통일 규칙
- 메인/리스트용 짧은 설명은 `summary`
- 상세 본문은 `body`
- 프로필/도메인 설명은 `description` 또는 `summary`로 제한
- 외부 링크는 `href` 또는 `externalUrl` 중 하나로 통일해서 사용하고, 한 엔티티 안에서 둘 다 섞지 않는다.
- 우선순위 정렬은 `sortOrder` 또는 `metrics.priority`처럼 명시적 숫자 필드를 사용한다.

## 9. 구현 직전 체크리스트
- [ ] 같은 의미의 필드가 문서마다 다른 이름으로 쓰이지 않는지 확인
- [ ] CMS 데이터와 코드 데이터의 소유권이 겹치지 않는지 확인
- [ ] 각 상세 route에 필요한 `slug`가 존재하는지 확인
- [ ] 외부 링크와 이미지 필드에 fallback 전략이 있는지 확인
- [ ] `isHighlighted`, `isPinned`, `isVisible` 같은 제어 필드가 문서와 구현에서 같은 의미인지 확인

## 10. 다음 단계
- 이 문서를 기준으로 실제 TypeScript 타입 파일과 mock data를 안정적으로 만들 수 있다.
- 구현 전에 필요한 경우 `공통 타입 파일 구조 제안` 또는 `mock data set` 문서를 추가로 만들 수 있다.
