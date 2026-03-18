# PLAN-프론트엔드-아키텍처

## 문서 정보
- 상태: draft
- 목적: 이웃집수달 홈페이지를 Next.js + TypeScript 기반으로 구현하기 위한 공통 프론트엔드 아키텍처 기준을 정의한다.
- 기준 문서
  - `docs/prd/PRD-이웃집수달.md`
  - `docs/prd/PRD-이웃집수달-디자인부록.md`
  - `docs/specs/SPEC-공통레이아웃-네비게이션.md`
  - `docs/specs/SPEC-메인페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`
  - `docs/reference/creator-spotlight.ts`
  - `docs/reference/main-page-components.ts`

## 1. 목표
- 페이지별 SPEC을 실제 구현 가능한 Next.js 구조로 안정적으로 옮긴다.
- 서버 컴포넌트와 클라이언트 컴포넌트 경계를 명확히 해 불필요한 클라이언트 번들을 줄인다.
- CMS 데이터, 정적 JSON 데이터, 브랜드 자산을 일관된 방식으로 관리한다.
- 페이지가 늘어나도 구조가 흔들리지 않도록 `app -> features -> components -> data/lib/design`의 역할을 고정한다.

## 2. 기술 스택 기준
- 프레임워크: `Next.js App Router`
- 언어: `TypeScript strict`
- 스타일링: CSS Modules 또는 Tailwind 중 택1 가능하나, 디자인 토큰을 직접 반영할 수 있어야 함
- 데이터
  - CMS: Sanity
  - 정적 데이터: TypeScript 상수 또는 JSON
- 이미지 처리: `next/image`
- 메타데이터: Next.js metadata API
- 캐시/재검증: revalidation 기반

## 3. 핵심 아키텍처 원칙

### 3.1 라우팅과 구현 분리
- `src/app`은 라우팅과 페이지 엔트리 역할만 담당한다.
- 실제 화면 조립과 비즈니스 구조는 `src/features`에서 담당한다.
- 재사용 가능한 공통 UI는 `src/components`에 둔다.

### 3.2 데이터 소유권 분리
- Sanity 데이터와 정적 데이터를 섞어 쓰더라도, 페이지에서는 최종 뷰모델만 받도록 한다.
- 페이지 컴포넌트는 데이터 취득 방식보다 렌더링 책임에 집중한다.

### 3.3 기본은 서버 컴포넌트
- 페이지와 섹션은 기본적으로 서버 컴포넌트로 작성한다.
- 상태/상호작용이 필요한 부분만 클라이언트 컴포넌트로 분리한다.

### 3.4 composition-first
- 큰 페이지를 section 단위 컴포넌트로 먼저 나눈다.
- section 내부에서 필요한 카드/배지/링크 컴포넌트를 조합한다.
- 공통 로직은 util이나 mapper로 분리하고, UI 컴포넌트 안에 데이터 정규화 로직을 넣지 않는다.

### 3.5 문서 기반 구현
- PRD는 제품 기준
- SPEC은 화면 동작 기준
- PLAN은 구현 구조 기준
- 구현 중 구조 변경이 필요하면 PLAN을 먼저 보강한 뒤 코드에 반영한다.

## 4. 추천 디렉토리 구조

```text
src/
  app/
    (site)/
      layout.tsx
      page.tsx
      about/
        page.tsx
      friends/
        page.tsx
        [slug]/
          page.tsx
      programs/
        page.tsx
      info/
        page.tsx
      community/
        media/
          page.tsx
        notice/
          page.tsx
          [id]/
            page.tsx
    api/
      revalidate/
        route.ts

  components/
    ui/
      button.tsx
      badge.tsx
      card.tsx
      section-heading.tsx
      modal.tsx
      skeleton.tsx
    layout/
      header.tsx
      footer.tsx
      mobile-drawer.tsx
      notice-popup-controller.tsx
    shared/
      external-link-chip.tsx
      info-card.tsx
      empty-state.tsx
      error-fallback.tsx

  features/
    home/
      components/
      lib/
      types.ts
    about/
      components/
      lib/
      types.ts
    friends/
      components/
      lib/
      types.ts
    programs/
      components/
      lib/
      types.ts
    info/
      components/
      lib/
      types.ts
    community/
      components/
      lib/
      types.ts

  data/
    animals/
      animal-accounts.ts
      animal-posts.ts
    creator-spotlight.ts
    media-spotlight.ts
    youtube-showcase.ts

  lib/
    sanity/
      client.ts
      queries.ts
      mappers.ts
    seo/
      metadata.ts
    utils/
      format.ts
      guards.ts
      urls.ts

  design/
    tokens.ts
    brand-assets.ts
    theme.ts
    motion.ts

  types/
    cms.ts
    shared.ts
```

## 5. 디렉토리 책임 정의

### 5.1 `src/app`
- route segment와 layout, page 엔트리만 둔다.
- `page.tsx`는 가능한 한 얇게 유지한다.
- metadata 생성과 feature-level container 조립만 담당한다.

### 5.2 `src/features`
- 페이지/도메인 단위 구현의 중심이다.
- 섹션 컴포넌트, 뷰모델 매퍼, 페이지 전용 타입을 포함한다.
- 예: `home`, `friends`, `programs`

### 5.3 `src/components/ui`
- 디자인 시스템에 가까운 재사용 UI만 둔다.
- 예: `Button`, `Badge`, `Card`, `Modal`, `SectionHeading`

### 5.4 `src/components/layout`
- 헤더, 푸터, 드로어, 팝업 같은 공통 레이아웃 구조 담당

### 5.5 `src/components/shared`
- 도메인 독립적인 중간 재사용 컴포넌트 담당
- 예: 외부 링크 칩, empty state, error fallback, info card

### 5.6 `src/data`
- JSON 성격의 정적 데이터와 mock 데이터 보관
- 동물 계정, creator spotlight, media spotlight, youtube showcase 데이터 보관

### 5.7 `src/lib`
- 외부 연동, fetch, util, mapper의 하위 공통 로직 보관
- UI 렌더링 책임은 두지 않는다.

### 5.8 `src/design`
- 토큰, 테마, 브랜드 자산, 모션 정의를 모은다.
- `docs/reference/*`의 실사용 이전 목적지다.

### 5.9 `src/types`
- 앱 전체 공용 타입만 둔다.
- 특정 feature에서만 쓰는 타입은 feature 내부 `types.ts`에 둔다.

## 6. 라우트별 페이지 엔트리 전략

### 6.1 예시: 메인 페이지
- `src/app/(site)/page.tsx`
  - 메인 metadata 설정
  - `getHomePageData()` 호출
  - `HomePageContainer` 렌더링

### 6.2 예시: 동물 계정 상세 페이지
- `src/app/(site)/friends/[slug]/page.tsx`
  - `slug` 검증
  - 계정 데이터 조회
  - notFound 처리
  - `FriendAccountPageContainer` 렌더링

## 7. 서버 / 클라이언트 컴포넌트 경계

### 7.1 서버 컴포넌트로 둘 것
- 대부분의 page 컴포넌트
- section container
- 정적 데이터 로드
- Sanity 데이터 fetch
- metadata 생성
- SEO 관련 조립

### 7.2 클라이언트 컴포넌트로 분리할 것
- 모바일 햄버거 드로어
- 공지 팝업 및 `오늘 하루 보지 않기`
- FAQ 아코디언
- 동물 친구들 갤러리 라이트박스
- 필요 시 슬라이더/스와이프 컴포넌트

### 7.3 경계 원칙
- 단순 hover 스타일만으로는 클라이언트 전환 금지
- 상태가 필요한 최소 영역만 `use client`
- 서버 컴포넌트가 클라이언트 컴포넌트에 필요한 최소 props만 전달한다.

## 8. 데이터 소스별 운영 기준

### 8.1 Sanity CMS
- 대상
  - 공지사항
  - FAQ
  - 요금
  - 운영시간 / 휴무일
  - 주소 / 연락처
  - 예약 링크
  - 팝업 공지
- fetch 위치
  - `src/lib/sanity/queries.ts`
  - feature별 mapper에서 뷰모델로 정리

### 8.2 정적/코드 데이터
- 대상
  - 동물 계정형 데이터
  - 대표 순간 포스트
  - creator spotlight
  - media spotlight
  - youtube showcase
- 위치
  - `src/data/*`

### 8.3 혼합 데이터
- 메인 페이지
  - hero/structure: 코드
  - 운영 요약/예약 링크: CMS
  - creator/media/youtube: 코드 데이터
- 프로그램 페이지
  - 구조: 코드
  - 가격/링크: CMS

## 9. 타입 설계 원칙
- 도메인 객체는 interface 우선
- 유니온 값은 type alias 사용
- `any` 금지
- 외부 데이터는 mapper에서 정규화 후 UI에 전달
- section props 타입을 명시적으로 유지

예시 기준
- `HomePageViewModel`
- `CreatorSpotlightItem`
- `AnimalAccount`
- `NoticeItem`

## 10. 데이터 매핑 전략

### 10.1 mapper 사용 이유
- Sanity 응답과 UI props를 분리하기 위해 필요
- 데이터 누락/nullable 대응을 mapper에서 흡수한다.

### 10.2 추천 위치
- `src/features/home/lib/map-home-page-data.ts`
- `src/features/programs/lib/map-program-page-data.ts`
- `src/features/info/lib/map-info-page-data.ts`

### 10.3 mapper 책임
- raw data validation
- fallback 값 주입
- UI 친화적 구조로 변환
- 정렬, 강조 카드 선정, empty state 판단

## 11. 메인 페이지 컴포넌트 분리 기준

권장 파일 맵은 `docs/reference/main-page-components.ts`를 따른다.

핵심 구조
- `MainPageContainer`
- `HomeHeroSection`
- `SpecialPointsSection`
- `ProgramHighlightsSection`
- `YouTubeShowcaseSection`
- `CreatorSpotlightSection`
- `MediaSpotlightSection`
- `AnimalFriendsPreviewSection`
- `VisitInfoSnapshotSection`
- `NoticePopupController`

분리 원칙
- section 단위로 쪼개고, 카드 수준 재사용은 `components/ui` 또는 `components/shared`로 올린다.
- `CreatorSpotlightSection`과 `MediaSpotlightSection`은 역할이 다르므로 절대 합치지 않는다.

## 12. 상태 처리 기준

### 12.1 공통 상태
- `loading`
- `empty`
- `error`
- `ready`

### 12.2 처리 원칙
- 페이지 전체 실패보다 섹션 단위 fallback 우선
- 메인 페이지는 일부 섹션 실패에도 전체 레이아웃 유지
- 동물 상세/공지 상세는 notFound와 error를 구분

### 12.3 재사용 컴포넌트 권장
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`

## 13. 스타일링 원칙

### 13.1 토큰 적용 방식
- `docs/reference/design-tokens.ts`를 `src/design/tokens.ts`로 이동 또는 동기화
- CSS 변수 또는 theme object로 적용
- 임의 색상 하드코딩 금지

### 13.2 브랜드 자산 적용 방식
- `docs/reference/brand-assets.ts`를 `src/design/brand-assets.ts`로 이동 또는 동기화
- Hero, promo banner, creator spotlight 등 시각 규칙에 맞춰 사용

### 13.3 금지 사항
- 페이지별 개별 색상 체계 생성
- 디자인 토큰을 우회한 임의 shadow/radius 남발

## 14. SEO 및 metadata 전략
- 각 route는 metadata를 명시한다.
- 메인, 프로그램, 동물 계정 상세, 공지 상세는 특히 title/description을 분리한다.
- 공지 상세, 동물 계정 상세는 동적 metadata 생성 가능 구조로 설계한다.

## 15. 이미지 전략
- 공개 페이지는 `next/image` 사용
- 크리에이터/미디어/동물 썸네일은 적절한 aspect ratio 유지
- 라이트박스나 큰 상세 이미지가 필요한 경우 원본과 썸네일 경로를 분리할 수 있게 설계
- alt 텍스트는 데이터 계약에 포함한다.

## 16. 검증 기준
- 데스크톱/모바일 레이아웃 확인
- 키보드 접근 및 semantic 구조 확인
- loading/empty/error 상태 확인
- 외부 링크 인지성 확인
- CMS 실패 시 fallback 동작 확인

## 17. 구현 순서 권장
1. `src/design`, `src/lib`, `src/data` 기반 생성
2. 공통 layout 컴포넌트 구현
3. 메인 페이지 조립
4. 프로그램 페이지
5. 이용 안내 페이지
6. 동물 친구들 페이지
7. 커뮤니티 페이지
8. 소개 페이지
9. SEO/metadata/세부 polish

## 18. 다음 단계
- 이 문서를 기준으로 `PLAN-메인페이지.md`를 작성하거나,
  바로 Next.js 프로젝트 초기 폴더 구조와 메인 페이지 골격 코드를 생성할 수 있다.
