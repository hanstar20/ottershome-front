# PLAN-메인페이지

## 문서 정보
- 상태: draft
- 목적: `SPEC-메인페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 컴포넌트 구조, 데이터 흐름, 우선순위로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-메인페이지.md`
  - `docs/reference/main-page-components.ts`
  - `docs/reference/creator-spotlight.ts`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- 메인 페이지를 section 단위로 분해해 구현 순서를 명확히 한다.
- CMS 데이터와 정적 데이터를 하나의 `HomePageViewModel`로 조합한다.
- `Creator Spotlight`와 `Media Spotlight`의 역할을 구조적으로 분리한다.
- 모바일/데스크톱/상태 처리 기준을 코드 레벨에서 흔들리지 않게 고정한다.

## 2. 구현 범위

### 2.1 포함 범위
- 메인 페이지 route 조립
- Hero, Special Points, Program Highlights, YouTube, Creator Spotlight, Media Spotlight, Animal Friends Preview, Visit Info Snapshot 구현 계획
- 공지 팝업 컨트롤러 계획
- 메인 페이지용 데이터 매퍼 계획

### 2.2 제외 범위
- 실제 Next.js 코드 생성
- 테스트 코드 작성
- 공통 헤더/푸터 자체의 상세 구현
- Sanity 스키마 구현

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/page.tsx`
  - 메인 metadata 설정
  - 메인 페이지 데이터 조립 함수 호출
  - `MainPageContainer` 렌더링

### 3.2 feature 레벨 파일 배치
- `src/features/home/types.ts`
- `src/features/home/lib/get-home-page-data.ts`
- `src/features/home/lib/map-home-page-data.ts`
- `src/features/home/components/main-page-container.tsx`
- `src/features/home/components/home-hero-section.tsx`
- `src/features/home/components/special-points-section.tsx`
- `src/features/home/components/program-highlights-section.tsx`
- `src/features/home/components/youtube-showcase-section.tsx`
- `src/features/home/components/creator-spotlight-section.tsx`
- `src/features/home/components/media-spotlight-section.tsx`
- `src/features/home/components/animal-friends-preview-section.tsx`
- `src/features/home/components/visit-info-snapshot-section.tsx`

### 3.3 공통/클라이언트 파일 배치
- `src/components/layout/notice-popup-controller.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`

## 4. 메인 페이지 컴포넌트 트리

```text
page.tsx
  -> MainPageContainer
    -> NoticePopupController
    -> HomeHeroSection
    -> SpecialPointsSection
    -> ProgramHighlightsSection
    -> YouTubeShowcaseSection
    -> CreatorSpotlightSection
    -> MediaSpotlightSection
    -> AnimalFriendsPreviewSection
    -> VisitInfoSnapshotSection
```

구조 원칙
- 각 섹션은 독립 렌더링 가능해야 한다.
- 섹션 실패가 전체 메인 페이지 실패로 이어지지 않아야 한다.
- section 내부 카드/heading은 공통 UI를 재사용한다.

## 5. 데이터 소스 계획

### 5.1 CMS 데이터
- `siteSettings`
  - 운영시간 요약
  - 주소
  - 연락처
  - 예약 링크
- `popupNotice`
  - 메인 팝업 공지

### 5.2 정적 데이터
- `creatorSpotlight`
- `youtubeShowcase`
- `mediaSpotlight`
- `animalsPreview`
- `specialPoints`
- `programHighlights` 구조 데이터

### 5.3 혼합 데이터
- Hero CTA와 구조는 코드 기준
- 운영 요약 pill은 CMS 기준
- Program highlight는 구조는 코드, 가격/예약 문구는 CMS 기준 가능

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `HomePageViewModel`
  - `hero`
  - `specialPoints`
  - `programHighlights`
  - `youtubeShowcase`
  - `creatorSpotlight`
  - `mediaSpotlight`
  - `animalFriendsPreview`
  - `visitInfoSnapshot`

### 6.2 매핑 함수 책임
- `get-home-page-data.ts`
  - Sanity raw data와 정적 데이터 로드
- `map-home-page-data.ts`
  - CMS nullable 대응
  - `creatorSpotlight` 정렬
  - 강조 카드 유효성 검증
  - fallback 값 주입

### 6.3 검증 포인트
- `creatorSpotlight`는 최대 4개만 노출
- `isHighlighted`는 최대 1개만 허용
- `VisitInfoSnapshot`는 필수 운영 정보 부족 시 fallback 문구 생성

## 7. 섹션별 구현 계획

### 7.1 `HomeHeroSection`
- 책임
  - 브랜드 자산 배경 사용
  - 메인 카피/보조 카피/CTA 렌더링
  - meta pill 렌더링
- 데이터
  - 구조: 코드
  - 운영 요약: CMS 혼합
- 구현 포인트
  - 이미지 내 텍스트 비의존
  - 모바일 safe area 우선

### 7.2 `SpecialPointsSection`
- 책임
  - 4개 가치 카드 렌더링
- 데이터
  - 코드 고정
- 구현 포인트
  - 아이콘/라벨 위계 유지
  - 모바일 스택 또는 스와이프 대비

### 7.3 `ProgramHighlightsSection`
- 책임
  - 특별 체험과 일반 체험의 위계 표현
- 데이터
  - 구조: 코드
  - 가격/링크: CMS 혼합 가능
- 구현 포인트
  - 강조 카드 1개 + 보조 카드 1개 구조 우선

### 7.4 `YouTubeShowcaseSection`
- 책임
  - 대표 영상과 보조 영상 카드 구성
- 데이터
  - 정적 데이터
- 구현 포인트
  - 외부 채널 이동 명확화
  - empty 시 채널 CTA만 남길 수 있게 구성

### 7.5 `CreatorSpotlightSection`
- 책임
  - 보조 사회적 증거 섹션 구성
  - 과하지 않은 협업 노출
- 데이터
  - `creator-spotlight.ts`
- 구현 포인트
  - 강조 카드 최대 1개
  - `YouTube`와 `Media` 사이의 완충 역할
  - 브랜드보다 크리에이터가 더 크게 보이지 않게 시각 위계 제어

### 7.6 `MediaSpotlightSection`
- 책임
  - 방송/언론 중심 신뢰 요소 제공
- 데이터
  - 정적 데이터 또는 JSON
- 구현 포인트
  - Creator Spotlight와 구분된 톤 유지

### 7.7 `AnimalFriendsPreviewSection`
- 책임
  - `/friends` 유도
- 데이터
  - 동물 preview 정적 데이터
- 구현 포인트
  - 수달 우선 노출
  - 최대 6개 제한

### 7.8 `VisitInfoSnapshotSection`
- 책임
  - 운영시간, 주소, 연락처, 예약 CTA 재확인
- 데이터
  - CMS
- 구현 포인트
  - fallback 문구 필수
  - 정보성 카드 우선

## 8. Notice Popup 계획

### 8.1 책임
- 메인 진입 시 팝업 노출 판단
- `오늘 하루 보지 않기` 상태 저장
- 닫기/ESC/오버레이 클릭 처리

### 8.2 구현 위치
- `src/components/layout/notice-popup-controller.tsx`
- 공통 layout layer에서 route 조건에 따라 노출하거나 메인 container에서 제어할 수 있는 구조를 유지한다.

### 8.3 상태 기준
- popup data 없음 -> 미노출
- popup disabled -> 미노출
- popup error -> 미노출, 페이지는 정상 유지

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `MainPageContainer`
- Hero 포함 대부분 섹션
- 데이터 fetch / mapping

### 9.2 클라이언트 컴포넌트
- `NoticePopupController`
- 필요 시 mobile swipe carousel wrapper

### 9.3 판단 기준
- hover/focus만 필요한 섹션은 서버 컴포넌트 유지
- 실제 local state가 필요한 경우만 client 전환

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- Hero 오류 -> 텍스트 hero fallback
- Creator Spotlight empty/error -> 섹션 미노출 가능
- Media Spotlight empty -> 로고 스트립 생략 가능
- Animal Friends empty -> CTA 중심 축소 섹션
- Visit Info error -> 문의 유도형 카드 표시

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `src/design/tokens.ts` 기준 사용
- Hero/Program/Creator/Media 간 위계가 달라도 같은 토큰 체계를 사용

### 11.2 브랜드 자산 사용
- Hero: `brand-water-banner`
- Program 강조: `brand-yellow-banner` 감성 차용
- Creator Spotlight: 원본 직접 사용보다 카드 UI에 브랜드 톤만 차용

### 11.3 금지 사항
- Creator Spotlight를 유튜브 썸네일 벽처럼 보이게 배치하지 않음
- Media와 Creator를 하나의 카드 타입으로 합치지 않음

## 12. metadata 계획
- 메인 페이지 전용 title/description 정의
- description에는 `수달 체험`, `브랜드 감성`, `방문 전 정보` 정도를 중심으로 두고,
  크리에이터 협업은 보조 요소로만 반영

## 13. 구현 순서
1. `src/design`과 `src/data` 기반 준비
2. 메인 페이지 뷰모델 타입 및 mapper 설계
3. `MainPageContainer` 작성
4. Hero / Special / Program 섹션 작성
5. YouTube / Creator / Media 섹션 작성
6. Animal Preview / Visit Info 작성
7. Notice Popup 연결
8. metadata와 fallback polish

## 14. 검증 체크리스트
- [ ] 메인 페이지 섹션 순서가 SPEC과 일치
- [ ] `Creator Spotlight`와 `Media Spotlight` 역할이 시각적으로 구분됨
- [ ] CMS 실패 시 Visit Info fallback 동작 확인
- [ ] Hero가 모바일 safe area를 지킴
- [ ] 외부 링크 인지성과 접근성 확인
- [ ] 섹션별 loading/empty/error 처리 기준 반영

## 15. 다음 단계
- 다음 PLAN 우선순위
  1. `PLAN-체험프로그램페이지.md`
  2. `PLAN-이용안내페이지.md`
- 또는 메인 페이지를 기준으로 실제 구현 골격 생성 단계로 전환 가능
