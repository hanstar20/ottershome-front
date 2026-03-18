---
updated: 2026-03-18
updated_at: 2026-03-18-113705
revision: 2
status: implemented
---

# PLAN-커뮤니티페이지

## 문서 정보
- 상태: implemented
- 목적: `SPEC-커뮤니티페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 컴포넌트 구조, 데이터 흐름, 콘텐츠 위계 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-커뮤니티페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- `/community/media`, `/community/notice`, `/community/notice/[id]`를 `soft editorial archive with playful trust signals` 톤으로 구현 가능한 단위로 나눈다.
- 미디어와 공지의 역할을 분리하면서도, 커뮤니티 전체는 하나의 `신뢰 증명 + 운영 공지 허브`로 읽히게 만든다.
- 공지는 CMS 기반, 미디어는 초기 코드 데이터 기반으로 운영하는 혼합 구조를 안정적으로 설계한다.

## 2. 구현 범위

### 2.1 포함 범위
- `/community/media` 페이지 계획
- `/community/notice` 목록 페이지 계획
- `/community/notice/[id]` 상세 페이지 계획
- 공통 커뮤니티 헤더와 보조 CTA 블록 계획
- 미디어/공지의 상태 처리와 외부 링크 처리 계획

### 2.2 제외 범위
- 댓글/좋아요/게시판 기능
- 사용자 후기 업로드
- 실시간 SNS 피드 연동
- 테스트 코드 작성
- 실제 Next.js 코드 생성

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/community/media/page.tsx`
- `src/app/(site)/community/notice/page.tsx`
- `src/app/(site)/community/notice/[id]/page.tsx`

각 엔트리 책임
- metadata 설정
- 페이지별 데이터 로드
- container 컴포넌트 렌더링

### 3.2 feature 레벨 파일 배치
- `src/features/community/types.ts`
- `src/features/community/lib/get-community-media-page-data.ts`
- `src/features/community/lib/get-community-notice-page-data.ts`
- `src/features/community/lib/get-community-notice-detail-data.ts`
- `src/features/community/lib/map-community-media-data.ts`
- `src/features/community/lib/map-community-notice-data.ts`
- `src/features/community/components/community-page-header.tsx`
- `src/features/community/components/community-media-page-container.tsx`
- `src/features/community/components/community-notice-page-container.tsx`
- `src/features/community/components/community-notice-detail-page-container.tsx`
- `src/features/community/components/featured-media-highlight.tsx`
- `src/features/community/components/media-grid-section.tsx`
- `src/features/community/components/pinned-notice-band.tsx`
- `src/features/community/components/notice-list-section.tsx`
- `src/features/community/components/notice-detail-article.tsx`
- `src/features/community/components/community-bottom-cta-section.tsx`

### 3.3 공통/재사용 파일 배치
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/shared/external-link-chip.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`

## 4. 페이지 컴포넌트 트리

### 4.1 미디어 페이지

```text
page.tsx
  -> CommunityMediaPageContainer
    -> CommunityPageHeader
    -> FeaturedMediaHighlight
    -> MediaGridSection
    -> CommunityBottomCtaSection
```

### 4.2 공지 목록 페이지

```text
page.tsx
  -> CommunityNoticePageContainer
    -> CommunityPageHeader
    -> PinnedNoticeBand
    -> NoticeListSection
    -> CommunityBottomCtaSection
```

### 4.3 공지 상세 페이지

```text
page.tsx
  -> CommunityNoticeDetailPageContainer
    -> CommunityPageHeader
    -> NoticeDetailArticle
    -> CommunityBottomCtaSection
```

구조 원칙
- 미디어는 카드형/썸네일 중심
- 공지는 리스트형/본문형 중심
- 같은 커뮤니티 도메인이어도 `탐색 방식`이 다르므로 절대 하나의 공통 레이아웃으로 억지 통합하지 않는다.

## 5. 데이터 소스 계획

### 5.1 CMS 데이터
- `notice`
  - 제목
  - 요약
  - 본문
  - 발행일
  - 고정 여부
  - 노출 여부

### 5.2 정적/코드 데이터
- `mediaSpotlight`
  - 대표 미디어
  - 미디어 카드 목록
- 커뮤니티 페이지 상단 보조 copy
- 보조 CTA 문구

### 5.3 혼합 데이터
- 커뮤니티 헤더 자체는 코드 고정
- 공지 CTA 링크나 예약 링크는 공용 site settings에서 불러올 수 있음

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `CommunityMediaPageViewModel`
  - `header`
  - `featuredMedia`
  - `mediaGrid`
  - `bottomCta`
- `CommunityNoticePageViewModel`
  - `header`
  - `pinnedNotices`
  - `noticeList`
  - `bottomCta`
- `CommunityNoticeDetailViewModel`
  - `header`
  - `article`
  - `bottomCta`

### 6.2 mapper 책임
- 공지 CMS raw data를 목록용/상세용으로 정규화
- pinned와 일반 목록 분리
- 공지 요약 없는 경우 preview fallback 생성
- 미디어 목록 정렬과 featured 항목 분리

### 6.3 검증 포인트
- `isPinned`는 최대 1~2개만 상단 강조
- 공지 본문 누락 시 상세 페이지를 안전하게 fallback
- 미디어 카드 외부 링크 누락 시 카드 미노출 또는 대체 처리

## 7. 섹션별 구현 계획

### 7.1 `CommunityPageHeader`
- 책임
  - 페이지 제목, 설명, 필요 시 보조 링크 렌더링
- 데이터
  - 코드 고정
- 구현 포인트
  - 강한 Hero가 아니라 editorial한 상단 밴드 유지
  - 미디어/공지에 따라 제목과 copy만 바꾸고 구조는 재사용 가능하게 설계

### 7.2 `FeaturedMediaHighlight`
- 책임
  - 대표 미디어 1개를 상단에서 먼저 보여줌
- 데이터
  - 정적/코드 데이터
- 구현 포인트
  - 썸네일 + 텍스트 2열 구조
  - carousel 대신 단일 강한 대표 노출 유지

### 7.3 `MediaGridSection`
- 책임
  - 미디어 카드 목록 렌더링
- 데이터
  - 정적/코드 데이터
- 구현 포인트
  - 3열/2열/1열 그리드 전환
  - 카드 높이 균일화
  - 외부 링크 인지성 확보

### 7.4 `PinnedNoticeBand`
- 책임
  - 고정 공지를 시각적으로 먼저 노출
- 데이터
  - CMS
- 구현 포인트
  - 일반 공지보다 높은 위계 유지
  - 띠형 배너/중요 배지 사용 가능
  - 최대 1~2개까지만 강조

### 7.5 `NoticeListSection`
- 책임
  - 공지 목록을 최신순/고정 우선으로 렌더링
- 데이터
  - CMS
- 구현 포인트
  - 정보 가독성 우선
  - 카드보다 리스트형 구조 유지
  - 모바일에서는 카드형 또는 구분선 리스트로 단순화

### 7.6 `NoticeDetailArticle`
- 책임
  - 공지 본문 전체 렌더링
- 데이터
  - CMS
- 구현 포인트
  - 최대 폭 제한
  - 패턴 배경 금지
  - 이미지 포함 시 본문 흐름 안에서 안정적 배치

### 7.7 `CommunityBottomCtaSection`
- 책임
  - 커뮤니티 탐색 후 예약/이용안내로 연결
- 데이터
  - 코드 copy + 공용 링크
- 구현 포인트
  - 메인/프로그램보다 한 단계 약한 프로모션 강도 유지

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 커뮤니티의 핵심 인상은 `정리 잘 된 아카이브 + 부드러운 신뢰 신호`여야 한다.
- 메인/프로그램처럼 감정 과열형이 아니라, 차분하고 기록적인 느낌이 중심이다.

### 8.2 타이포 위계
- 페이지 헤더와 pinned notice에는 `sectionTitle` 또는 `displayLabel` 제한적 사용
- 목록/본문/미디어 설명은 `bodyReadable` 중심 유지
- 공지 상세 본문은 절대 장식용 타이포를 사용하지 않는다.

### 8.3 공간 구성
- 미디어 페이지는 썸네일 그리드의 리듬감이 중요
- 공지 페이지는 여백과 줄 길이 조절이 중요
- `흥미로운 기록 보기 -> 운영 공지 확인 -> 다음 행동으로 이동` 흐름이 자연스러워야 한다.

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- 모든 page container
- `CommunityPageHeader`
- `FeaturedMediaHighlight`
- `MediaGridSection`
- `PinnedNoticeBand`
- `NoticeListSection`
- `NoticeDetailArticle`
- mapper / fetch

### 9.2 클라이언트 컴포넌트
- 기본적으로 없음
- 필요 시 페이지네이션 `더 보기` 버튼이나 클라이언트 필터가 생길 때만 도입

### 9.3 경계 원칙
- 현재 범위에서는 대부분 서버 컴포넌트 유지
- hover/focus만으로는 client 전환 금지

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- 미디어 featured 누락 -> grid만 유지
- 미디어 링크 오류 -> 카드 미노출 또는 대체 문구
- pinned notice 없음 -> 공지 목록만 유지
- 공지 상세 실패 -> 목록 복귀 CTA가 있는 error state

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceNeutral`, `textPrimary`, `textSecondary`, `accentSecondary`, `shadow.card` 중심
- 배경은 차분하게, 강조는 배지/라벨 수준으로만 사용

### 11.2 브랜드 자산 사용
- 원본 배너 직접 사용은 지양
- `cream band`, `soft banner accent`, `sticker edge` 감성을 파생 UI로 차용
- 공지 강조 밴드에만 장식 톤을 제한적으로 허용

### 11.3 금지 사항
- 미디어와 공지에 동일한 카드 스타일 강제 적용 금지
- 공지 상세 본문 위 패턴 배경 사용 금지
- 커뮤니티 페이지를 과도하게 이벤트 랜딩처럼 꾸미는 것 금지

## 12. metadata 계획
- `/community/media`
  - 미디어 노출과 외부 기록 탐색 중심 요약
- `/community/notice`
  - 최신 공지와 운영 소식 중심 요약
- `/community/notice/[id]`
  - 공지 제목 기반 동적 metadata 생성 가능 구조로 설계

## 13. 구현 순서
1. [x] 커뮤니티 도메인 타입 정의
2. [x] 미디어/공지 뷰모델 매퍼 설계
3. [x] 미디어 페이지 컨테이너와 그리드 계획 확정
4. [x] 공지 목록/상세 구조 확정
5. [x] pinned notice와 bottom CTA fallback 규칙 확정

## 14. 검증 체크리스트
- [ ] 미디어와 공지가 서로 다른 탐색 리듬을 유지하는지
- [ ] pinned notice 위계가 충분한지
- [ ] 공지 상세 본문 가독성이 확보되는지
- [ ] 외부 링크 인지성과 접근성이 충분한지
- [ ] empty/error 상태에서도 커뮤니티 페이지가 붕괴하지 않는지

## 15. 다음 단계
- 다음 PLAN 우선순위
  1. `PLAN-동물친구들페이지.md`
  2. `PLAN-소개페이지.md`
- 또는 커뮤니티 페이지 기준으로 실제 구현 골격 생성 단계로 전환 가능
