# PLAN-공통레이아웃-시스템

## 문서 정보
- 상태: draft
- 목적: `SPEC-공통레이아웃-네비게이션`을 Next.js + TypeScript 기준 공통 앱 셸, 헤더, 드로어, 공지, 푸터 구현 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-공통레이아웃-네비게이션.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- 모든 공개 페이지가 동일한 앱 셸 위에서 동작하도록 공통 레이아웃 시스템을 정의한다.
- 헤더, 모바일 드로어, 글로벌 공지, 푸터를 페이지 밖 공통 구조로 분리한다.
- 공통 레이아웃은 브랜드의 프레임이 되되, 각 페이지의 개별 컨텐츠를 압도하지 않게 설계한다.

## 2. 구현 범위

### 2.1 포함 범위
- `layout.tsx` 기반 앱 셸 계획
- 헤더/데스크톱 네비/모바일 드로어 계획
- 글로벌 공지 바 및 공지 팝업 계획
- 푸터 계획
- 공통 레이아웃용 CMS 데이터 연결 계획

### 2.2 제외 범위
- 페이지별 고유 섹션 구현
- 검색, mega menu, 로그인 사용자 헤더
- 실제 코드 생성

## 3. 파일 배치 계획

### 3.1 app 엔트리
- `src/app/(site)/layout.tsx`
  - skip link
  - 글로벌 공지 바
  - 헤더
  - 모바일 드로어
  - 메인 콘텐츠 슬롯
  - 푸터

### 3.2 layout 컴포넌트
- `src/components/layout/site-shell.tsx`
- `src/components/layout/site-header.tsx`
- `src/components/layout/desktop-navigation.tsx`
- `src/components/layout/mobile-navigation-drawer.tsx`
- `src/components/layout/global-notice-bar.tsx`
- `src/components/layout/notice-popup-controller.tsx`
- `src/components/layout/site-footer.tsx`

### 3.3 공통/보조 파일
- `src/components/ui/button.tsx`
- `src/components/ui/icon-button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/shared/external-link-chip.tsx`
- `src/components/shared/error-fallback.tsx`

### 3.4 데이터/매퍼 파일
- `src/features/layout/types.ts`
- `src/features/layout/lib/get-layout-data.ts`
- `src/features/layout/lib/map-layout-data.ts`

## 4. 앱 셸 컴포넌트 트리

```text
layout.tsx
  -> SiteShell
    -> SkipLink
    -> GlobalNoticeBar
    -> SiteHeader
      -> DesktopNavigation
      -> HeaderPrimaryCta
      -> MobileMenuButton
    -> MobileNavigationDrawer
    -> NoticePopupController
    -> MainContentSlot
    -> SiteFooter
```

구조 원칙
- 공통 레이아웃은 페이지 바깥에서 단일하게 관리한다.
- route별 컨텐츠는 `MainContentSlot` 안에만 들어간다.
- 헤더/푸터를 각 페이지에서 다시 조립하지 않는다.

## 5. 데이터 소스 계획

### 5.1 CMS 데이터
- `siteSettings`
  - 예약 링크
  - 운영시간 요약
  - 주소
  - 연락처
  - 푸터 보조 운영 문구
- `popupNotice`
  - 제목
  - 메시지
  - 링크
  - 활성 여부

### 5.2 코드 고정 데이터
- 1차 메뉴 구조
- `커뮤니티` 하위 메뉴 구조
- 푸터 빠른 링크 구조
- skip link 문구와 목적지

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `SiteLayoutViewModel`
  - `noticeBar`
  - `popupNotice`
  - `header`
  - `footer`

### 6.2 세부 모델
- `HeaderViewModel`
  - logo
  - navItems
  - communityChildren
  - primaryCta
- `FooterViewModel`
  - brandLabel
  - address
  - phone
  - hoursSummary
  - quickLinks
  - externalLinks

### 6.3 mapper 책임
- CMS nullable 대응
- 예약 링크 누락 시 fallback 처리
- 공지 팝업 활성/비활성 판단
- 푸터 운영 정보 누락 시 최소 정보 구조 유지

## 7. 섹션별 구현 계획

### 7.1 `SiteHeader`
- 책임
  - 로고, 1차 네비, 예약 CTA, 모바일 메뉴 버튼 제공
- 구현 포인트
  - 데스크톱에서 floating panel 감성 유지
  - CTA가 메뉴보다 더 명확한 위계를 가져야 함

### 7.2 `DesktopNavigation`
- 책임
  - 데스크톱/태블릿 네비와 `커뮤니티` 드롭다운 렌더링
- 구현 포인트
  - 활성 route 표시
  - hover/focus/click 접근성 동시 고려

### 7.3 `MobileNavigationDrawer`
- 책임
  - 모바일 1차 메뉴, 아코디언형 커뮤니티, 예약 CTA 제공
- 구현 포인트
  - body scroll lock
  - ESC/오버레이/닫기 버튼 지원
  - 상단/중단/하단 영역이 명확히 구분되어야 함

### 7.4 `GlobalNoticeBar`
- 책임
  - 팝업 대신 상단 공지 바를 표시
- 구현 포인트
  - 얇고 명확한 band 구조
  - 헤더보다 무겁지 않은 시각 무게 유지

### 7.5 `NoticePopupController`
- 책임
  - 메인 진입 시 팝업 노출 판단과 `오늘 하루 보지 않기` 처리
- 구현 포인트
  - 포커스 트랩
  - 포커스 복귀
  - 메인 페이지 외 route에서는 기본 미노출 가능 구조

### 7.6 `SiteFooter`
- 책임
  - 주소, 연락처, 운영시간, 빠른 링크, 외부 링크 제공
- 구현 포인트
  - 데스크톱 3~4열, 모바일 세로 스택
  - 정보 블록이 마지막 신뢰 요소로 작동해야 함

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 공통 레이아웃의 핵심 인상은 `friendly editorial shell`이어야 한다.
- 헤더는 가볍게 떠 있는 프레임, 푸터는 안정적인 마감 블록처럼 느껴져야 한다.
- 페이지보다 먼저 보이는 요소이므로, 브랜드 감성은 유지하되 과한 장식은 금지한다.

### 8.2 타이포 위계
- 헤더 메뉴는 읽기 쉬운 compact 타이포 유지
- CTA는 메뉴보다 한 단계 강한 위계
- 푸터는 정보 블록 중심이므로 display font 남용 금지

### 8.3 공간 구성
- 헤더/공지/본문/푸터의 수직 리듬이 안정적이어야 한다.
- 모바일 드로어는 답답하지 않게 충분한 여백과 명확한 블록 구분이 있어야 한다.

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `layout.tsx`
- `SiteShell`
- `SiteHeader`
- `DesktopNavigation`
- `GlobalNoticeBar`
- `SiteFooter`
- layout 데이터 fetch 및 mapper

### 9.2 클라이언트 컴포넌트
- `MobileNavigationDrawer`
- `NoticePopupController`
- 필요 시 드롭다운 상태 래퍼

### 9.3 경계 원칙
- 드로어/팝업처럼 실제 상태가 필요한 영역만 client 전환
- 단순 route 활성 계산은 서버 우선

## 10. 상태 처리 계획

### 10.1 상태 원칙
- 헤더/푸터는 항상 구조 유지
- 공지 데이터 실패 -> 공지 바/팝업 미노출
- 예약 링크 실패 -> 문의 fallback
- 푸터 운영 정보 실패 -> 최소 정보 구조 유지

### 10.2 공통 재사용
- `InlineErrorFallback`
- `HeaderCtaFallback`
- `FooterInfoPlaceholder`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceNeutral`, `accentPrimary`, `accentSecondary`, `radius.button`, `shadow.card` 중심 사용
- 헤더/푸터는 동일 토큰 안에서 강약만 조절

### 11.2 브랜드 자산 사용
- 원본 브랜드 배너 직접 사용 금지
- 구분선, 공지 밴드, 배지 정도에만 약한 브랜드 모티프 차용

### 11.3 금지 사항
- 헤더가 페이지 컨텐츠보다 더 강한 비주얼이 되는 것 금지
- 푸터를 이벤트 배너처럼 장식하는 것 금지

## 12. 구현 순서
1. 공통 layout view model 정의
2. 헤더/푸터 데이터 매퍼 설계
3. `layout.tsx`와 `SiteShell` 구조 확정
4. 드로어/공지팝업 상호작용 기준 확정
5. 푸터 fallback 규칙 확정

## 13. 검증 체크리스트
- [ ] 헤더/푸터가 모든 페이지에서 일관된 레이아웃을 유지하는지
- [ ] 모바일 드로어 접근성과 body scroll lock이 계획에 반영되었는지
- [ ] 공지 팝업 포커스 트랩과 복귀가 반영되었는지
- [ ] 푸터 CMS 누락 시 최소 구조가 유지되는지
- [ ] skip link와 키보드 탐색 흐름이 반영되었는지

## 14. 다음 단계
- 공통 레이아웃 `SPEC + PLAN` 정리 완료
- 다음 단계는 전체 PLAN 기준 구현 우선순위표 정리 또는 실제 초기 구조 생성으로 전환 가능
