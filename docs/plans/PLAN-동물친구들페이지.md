---
updated: 2026-03-18
updated_at: 2026-03-18-133555
revision: 4
status: implemented
---

# PLAN-동물친구들페이지

## 문서 정보
- 상태: implemented
- 목적: `SPEC-동물친구들페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 계정형 UI 구조, 데이터 흐름, 상호작용 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-동물친구들페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- `/friends`, `/friends/[slug]`를 `collectible social profile zoo` 콘셉트에 맞는 계정형 경험으로 구현 가능한 단위로 나눈다.
- 수달의 `사육방 계정` 구조를 페이지 중심 서사로 고정한다.
- 대표 순간, 멤버 카드, 하이라이트 배지, 라이트박스까지 포함된 계정형 탐색 흐름을 안정적으로 구현할 수 있게 한다.
- 실제 인스타그램 기능 없이도 `SNS-inspired profile UI` 감성이 살아나도록 기술 구조를 정리한다.

## 2. 구현 범위

### 2.1 포함 범위
- `/friends` 계정 디렉토리 페이지 계획
- `/friends/[slug]` 계정 상세 페이지 계획
- 계정 카드, 프로필 헤더, 하이라이트 배지, 멤버 카드, 대표 순간 갤러리, 라이트박스 계획
- 동물 데이터 JSON 구조와 뷰모델 매핑 구조 계획

### 2.2 제외 범위
- 실제 인스타그램 API 연동
- 좋아요/댓글/팔로우 기능
- 개별 멤버 상세 페이지
- 테스트 코드 작성
- 실제 Next.js 코드 생성

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/friends/page.tsx`
- `src/app/(site)/friends/[slug]/page.tsx`

각 엔트리 책임
- metadata 설정
- 동물 계정 데이터 로드
- container 컴포넌트 렌더링
- 잘못된 `slug`는 notFound 처리

### 3.2 feature 레벨 파일 배치
- `src/features/friends/types.ts`
- `src/features/friends/lib/get-friends-directory-data.ts`
- `src/features/friends/lib/get-friend-account-detail-data.ts`
- `src/features/friends/lib/map-friends-directory-data.ts`
- `src/features/friends/lib/map-friend-account-detail-data.ts`
- `src/features/friends/components/friends-directory-page-container.tsx`
- `src/features/friends/components/friend-account-page-container.tsx`
- `src/features/friends/components/friends-page-header.tsx`
- `src/features/friends/components/featured-otter-rooms-section.tsx`
- `src/features/friends/components/other-animal-accounts-section.tsx`
- `src/features/friends/components/animal-account-card.tsx`
- `src/features/friends/components/account-profile-header.tsx`
- `src/features/friends/components/account-highlight-tags.tsx`
- `src/features/friends/components/account-members-section.tsx`
- `src/features/friends/components/account-gallery-section.tsx`
- `src/features/friends/components/account-tmi-section.tsx`
- `src/features/friends/components/account-bottom-cta-section.tsx`
- `src/features/friends/components/account-gallery-lightbox.tsx`

### 3.3 공통/재사용 파일 배치
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/modal.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`
- `src/components/shared/external-link-chip.tsx`

## 4. 페이지 컴포넌트 트리

### 4.1 계정 디렉토리 페이지

```text
page.tsx
  -> FriendsDirectoryPageContainer
    -> FriendsPageHeader
    -> FeaturedOtterRoomsSection
    -> OtherAnimalAccountsSection
    -> AccountBottomCtaSection
```

### 4.2 계정 상세 페이지

```text
page.tsx
  -> FriendAccountPageContainer
    -> FriendsPageHeader
    -> AccountProfileHeader
    -> AccountHighlightTags
    -> AccountMembersSection
    -> AccountGallerySection
    -> AccountGalleryLightbox
    -> AccountTmiSection
    -> AccountBottomCtaSection
```

구조 원칙
- `/friends`는 탐색의 재미가 중심
- `/friends/[slug]`는 한 계정의 세계관에 몰입하는 구조
- 멤버 카드와 갤러리는 역할이 다르므로 절대 하나의 카드 컴포넌트로 합치지 않는다.

## 5. 데이터 소스 계획

### 5.1 정적/코드 데이터
- `animalAccounts`
  - 계정 목록
  - 계정 유형
  - 하이라이트 태그
  - 멤버 목록
  - 대표 순간 갤러리
- `animalPosts`
  - 대표 순간 이미지
  - 캡션
  - 태그
  - 시즌 라벨

### 5.2 혼합 가능성
- 현재는 전부 개발자 관리 JSON이 기본
- 향후 일부 설명 문구만 CMS 이전 가능성은 있으나 MVP 계획에는 포함하지 않음

### 5.3 데이터 파일 위치 권장
- `src/data/animals/animal-accounts.ts`
- `src/data/animals/animal-posts.ts`
- 또는 단일 `animal-accounts.ts` 내부 중첩 구조 유지 가능

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `FriendsDirectoryViewModel`
  - `header`
  - `featuredOtterRooms`
  - `otherAnimalAccounts`
  - `bottomCta`
- `FriendAccountDetailViewModel`
  - `header`
  - `profile`
  - `highlightTags`
  - `members`
  - `gallery`
  - `tmi`
  - `bottomCta`

### 6.2 mapper 책임
- 계정 정렬
- 수달 방 계정과 다른 동물 계정 분리
- 대표 순간 3~6개 기준으로 gallery 정규화
- 멤버 카드용 compact data 구성
- notFound 가능성 검증

### 6.3 검증 포인트
- 수달 방 계정이 디렉토리 상단에 우선 배치되는지
- `isFeatured`/`sortOrder` 기준이 gallery에서 안정적으로 반영되는지
- 상세 페이지에 데이터가 적어도 프로필 + 멤버 + CTA 구조가 유지되는지

## 7. 섹션별 구현 계획

### 7.1 `FriendsPageHeader`
- 책임
  - 페이지 제목과 짧은 설명 문구 렌더링
- 데이터
  - 코드 고정
- 구현 포인트
  - 계정 탐색의 설렘을 주되, 실제 SNS 복제품처럼 보이지 않게 조절

### 7.2 `FeaturedOtterRoomsSection`
- 책임
  - 수달 사육방 계정을 최상단 핵심 동선으로 렌더링
- 데이터
  - `animalAccounts` 중 `otter-room`
- 구현 포인트
  - 2~4개 계정 카드
  - 프로필 헤더 느낌 + 썸네일 3장 미리보기
  - 팬덤 중심 위계 유지

### 7.3 `OtherAnimalAccountsSection`
- 책임
  - 다른 동물 계정 그리드 렌더링
- 데이터
  - `animalAccounts` 중 `species-group` 등
- 구현 포인트
  - 수달보다 낮은 위계
  - 3열/2열/1열 그리드 전환

### 7.4 `AnimalAccountCard`
- 책임
  - 디렉토리에서 계정 탐색의 기본 카드 역할
- 데이터
  - 계정 요약 데이터
- 구현 포인트
  - 프로필 이미지, 계정명, 한 줄 소개, 멤버 라벨, 최근 썸네일 일부 노출
  - 카드 전체 클릭으로 상세 이동

### 7.5 `AccountProfileHeader`
- 책임
  - 상세 페이지 첫인상과 계정 메타 전달
- 데이터
  - 계정 기본 정보
- 구현 포인트
  - 원형 프로필 이미지 + 요약 수치 라벨
  - 텍스트보다 사진이 먼저 들어오되, 메타는 읽기 쉬워야 함

### 7.6 `AccountHighlightTags`
- 책임
  - 계정 성격과 세계관을 빠르게 전달
- 데이터
  - `highlightTags`
- 구현 포인트
  - 하이라이트 배지 또는 pill 구조
  - 실제 스토리 기능처럼 보이되 클릭 기능은 없음

### 7.7 `AccountMembersSection`
- 책임
  - 사육방/계정 멤버를 compact card로 소개
- 데이터
  - `members`
- 구현 포인트
  - 멤버 카드는 클릭 확장 없음
  - 이름, 별명, 성격, TMI, 이미지로 이해 가능해야 함

### 7.8 `AccountGallerySection`
- 책임
  - 대표 순간 갤러리 렌더링
- 데이터
  - `gallery`
- 구현 포인트
  - 큐레이션형 대표 순간만 노출
  - 3열/2열/모바일 그리드 전환
  - 썸네일 클릭 시 라이트박스 오픈

### 7.9 `AccountGalleryLightbox`
- 책임
  - 현재 페이지 컨텍스트를 유지한 채 큰 이미지/캡션/태그 노출
- 데이터
  - 선택된 gallery item
- 구현 포인트
  - ESC 닫기, 오버레이 클릭 닫기, 포커스 복귀
  - 별도 상세 route 없이 모달로 유지

### 7.10 `AccountTmiSection`
- 책임
  - 팬심 유도형 세부 정보 제공
- 데이터
  - `traits`, `tmi`, 기타 계정별 포인트
- 구현 포인트
  - 짧은 정보 카드/말풍선형 블록
  - 정보가 적어도 비어 보이지 않게 compact layout 유지

### 7.11 `AccountBottomCtaSection`
- 책임
  - 다른 친구들 보기 / 체험 프로그램 보기로 연결
- 데이터
  - 코드 copy + 내부 링크
- 구현 포인트
  - 계정 탐색의 여운은 남기되, 자연스럽게 다음 행동으로 연결

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 이 페이지의 핵심 인상은 `수집하고 싶은 동물 프로필북`이어야 한다.
- 계정형 UI의 재미는 살리되, 실제 인스타그램 복제품처럼 보이면 안 된다.
- 방문객이 `구경하다가 좋아지는 페이지`라는 감정을 느끼게 해야 한다.

### 8.2 타이포 위계
- 계정 이름과 섹션 제목은 `sectionTitle` 또는 제한적 `displayLabel` 사용
- 갤러리 캡션, TMI, 멤버 설명은 `bodyReadable` 또는 `bodyCompact` 유지
- 이름 라벨은 스티커처럼 보여도 읽기 어려우면 안 된다.

### 8.3 공간 구성
- 프로필 헤더, 하이라이트, 멤버 카드, 갤러리 그리드가 서로 다른 리듬을 가져야 한다.
- 썸네일 벽처럼 무감각하게 보이지 않도록, 프로필과 멤버 정보가 중간중간 리듬을 끊어줘야 한다.
- 계정 디렉토리에서는 `수달 방 -> 다른 친구들` 흐름이 확실히 읽혀야 한다.

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `FriendsDirectoryPageContainer`
- `FriendAccountPageContainer`
- `FriendsPageHeader`
- `FeaturedOtterRoomsSection`
- `OtherAnimalAccountsSection`
- `AnimalAccountCard`
- `AccountProfileHeader`
- `AccountHighlightTags`
- `AccountMembersSection`
- `AccountTmiSection`
- 데이터 fetch 및 mapper

### 9.2 클라이언트 컴포넌트
- `AccountGalleryLightbox`
- 필요 시 모바일 스와이프 갤러리 래퍼

### 9.3 경계 원칙
- 라이트박스처럼 실제 상태가 필요한 부분만 client 전환
- 카드 hover/focus만으로는 client 전환 금지

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- featured otter rooms 비어 있음 -> 다른 동물 계정보다 먼저 fallback 메시지와 CTA 유지
- gallery 비어 있음 -> `사진 준비 중` 안내와 멤버 소개 유지
- 특정 계정 notFound -> 목록 복귀 CTA 포함 404 대응
- 이미지 실패 -> placeholder 이미지 사용

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`
- `ProfileImagePlaceholder`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceNeutral`, `accentPrimary`, `accentSecondary`, `radius.badge`, `shadow.badge`, `shadow.card` 적극 사용
- 캐릭터 페이지지만 본문 대비는 항상 유지

### 11.2 브랜드 자산 사용
- 원본 배너 직접 사용 금지
- `round badge`, `sticker edge`, `soft pastel`, `name label` 모티프만 차용
- 실제 동물 사진이 중심 자산이 되도록 디자인 자산은 뒤로 물러난다.

### 11.3 금지 사항
- 실제 인스타그램 UI를 과도하게 복제하는 것 금지
- 좋아요/댓글/스토리 인터페이스를 진짜처럼 구현하는 것 금지
- 갤러리와 멤버 카드의 카드 스타일을 완전히 동일하게 만들어 역할이 흐려지는 것 금지

## 12. metadata 계획
- `/friends`
  - 동물 친구들을 계정처럼 탐색하는 경험을 요약
- `/friends/[slug]`
  - 계정 이름, 멤버 수, 대표 특징 기반 동적 metadata 생성 가능 구조로 설계

## 13. 구현 순서
1. 동물 계정/포스트 타입 정의
2. 디렉토리/상세 뷰모델 매퍼 설계
3. 계정 디렉토리 카드 구조 확정
4. 상세 페이지 프로필/멤버/갤러리 구조 확정
5. 라이트박스 상태 흐름과 접근성 기준 확정

### 13.1 권장 구현 분할
- Phase 1: 동물 데이터 구조 + `/friends` 디렉토리 페이지 [implemented]
- Phase 2: `/friends/[slug]` 상세 페이지 프로필/멤버/TMI [implemented]
- Phase 3: 갤러리 라이트박스와 접근성 polish [implemented]

## 14. 검증 체크리스트
- [x] 수달 방 계정이 디렉토리 상단에서 가장 먼저 읽히는지
- [x] 계정형 UI가 실제 인스타그램 복제품처럼 보이지 않는지
- [x] 멤버 카드와 대표 순간 갤러리의 역할이 분리되어 보이는지
- [x] 라이트박스 ESC/포커스 복귀가 동작하는 구조인지
- [x] 모바일에서 프로필 헤더와 갤러리 스캔성이 유지되는지

## 15. 다음 단계
- 다음 PLAN 우선순위
  1. `PLAN-소개페이지.md`
- 이후 주요 공개 페이지 PLAN 정리 완료 상태로 전환
