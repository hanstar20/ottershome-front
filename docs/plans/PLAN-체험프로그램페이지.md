---
updated: 2026-03-18
updated_at: 2026-03-18-104507
revision: 2
status: implemented
---

# PLAN-체험프로그램페이지

## 문서 정보
- 상태: implemented
- 목적: `SPEC-체험프로그램페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 컴포넌트 구조, 데이터 흐름, 시각 위계 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-체험프로그램페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- `/programs` 페이지를 `promo poster meets practical booking guide` 콘셉트에 맞게 구현 가능한 단위로 쪼갠다.
- 상단 프로모션 임팩트와 하단 실무 정보의 위계를 코드 구조로 분리한다.
- CMS 데이터와 코드 고정 데이터를 안정적으로 조합해 `프로그램 선택 -> 조건 확인 -> 외부 예약` 흐름을 명확히 만든다.

## 2. 구현 범위

### 2.1 포함 범위
- `/programs` route 엔트리 설계
- 상단 Promo Hero, Special Experience, 비교 섹션, 예약 안내, 주의사항, FAQ, 하단 CTA 구현 계획
- CMS 데이터 매핑 구조 계획
- 모바일/데스크톱 위계 유지 전략

### 2.2 제외 범위
- 실제 예약 API 또는 결제 연동
- 실시간 예약 가능 여부 조회
- 테스트 코드 작성
- 실제 Next.js 코드 생성

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/programs/page.tsx`
  - metadata 설정
  - 프로그램 페이지 데이터 로드
  - `ProgramsPageContainer` 렌더링

### 3.2 feature 레벨 파일 배치
- `src/features/programs/types.ts`
- `src/features/programs/lib/get-program-page-data.ts`
- `src/features/programs/lib/map-program-page-data.ts`
- `src/features/programs/components/programs-page-container.tsx`
- `src/features/programs/components/programs-hero-section.tsx`
- `src/features/programs/components/program-overview-section.tsx`
- `src/features/programs/components/special-experience-section.tsx`
- `src/features/programs/components/basic-experience-section.tsx`
- `src/features/programs/components/program-comparison-section.tsx`
- `src/features/programs/components/booking-guide-section.tsx`
- `src/features/programs/components/program-rules-section.tsx`
- `src/features/programs/components/program-faq-section.tsx`
- `src/features/programs/components/program-bottom-cta-section.tsx`

### 3.3 공통/재사용 파일 배치
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/shared/external-link-chip.tsx`
- `src/components/shared/info-card.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`

## 4. 페이지 컴포넌트 트리

```text
page.tsx
  -> ProgramsPageContainer
    -> ProgramsHeroSection
    -> ProgramOverviewSection
    -> SpecialExperienceSection
    -> BasicExperienceSection
    -> ProgramComparisonSection
    -> BookingGuideSection
    -> ProgramRulesSection
    -> ProgramFaqSection
    -> ProgramBottomCtaSection
```

구조 원칙
- `수달과 수영`은 별도 섹션으로 분리해 페이지 내 최상위 위계를 유지한다.
- 실무 정보는 하나의 대형 본문 블록에 몰지 않고, 비교/예약/주의사항/FAQ로 분할한다.
- Promo Hero는 감성 중심, 하단으로 갈수록 정보 밀도를 높이는 흐름을 유지한다.

## 5. 데이터 소스 계획

### 5.1 CMS 데이터
- `siteSettings`
  - 예약 링크
  - 운영성 안내 문구 일부
- `pricingSettings`
  - 입장료
  - 프로그램 추가 비용
  - 보조 요금 문구
- FAQ 공용 데이터 필요 시
  - `faqItem` 일부 재사용 가능

### 5.2 코드 고정 데이터
- 페이지 섹션 순서
- Hero 카피 기본 구조
- `수달과 수영` 플로우 단계 구조
- 비교 항목 구조
- CTA 레이아웃
- 배지/카드 위계 구조

### 5.3 정적 자산
- 상단 프로모션 참조 자산: `brand-yellow-banner`
- 보조 질감/포인트 자산: `brand-water-banner`

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `ProgramsPageViewModel`
  - `hero`
  - `overview`
  - `specialExperience`
  - `basicExperience`
  - `comparison`
  - `bookingGuide`
  - `rules`
  - `faq`
  - `bottomCta`

### 6.2 mapper 책임
- 가격/링크/운영성 문구를 CMS에서 정규화
- `수달과 수영` 강조 카드의 fallback 문구 생성
- 비교 항목과 FAQ를 UI 친화적 형태로 재구성
- 모바일 카드형 비교 전환에 필요한 구조 유지

### 6.3 검증 포인트
- 예약 링크 없을 때 fallback CTA 생성
- 가격 누락 시 `문의 바랍니다` 문구 주입
- Special Experience 정보가 일부 비어도 섹션 전체는 유지

## 7. 섹션별 구현 계획

### 7.1 `ProgramsHeroSection`
- 책임
  - 상단 프로모션 배너와 제목/CTA 렌더링
- 데이터
  - 카피 구조: 코드
  - 링크/보조 문구: CMS 혼합
- 구현 포인트
  - `brand-yellow-banner` 감성을 직접 차용하되 읽기 가능한 오버레이 유지
  - Hero가 프로그램 페이지 전체 톤을 결정하므로, 시각 임팩트는 강하지만 CTA와 카피를 가리지 않게 구성

### 7.2 `ProgramOverviewSection`
- 책임
  - 페이지 전체를 읽기 전에 프로그램 종류와 차이를 요약
- 데이터
  - 코드 구조 + 일부 CMS 수치
- 구현 포인트
  - 카드 2개 위계 명확화
  - Special 카드는 강조 라벨과 다른 shadow/배경 사용

### 7.3 `SpecialExperienceSection`
- 책임
  - `수달과 수영`의 핵심 매력과 실무 정보를 동시에 전달
- 데이터
  - 구조: 코드
  - 가격/예약 링크/운영 문구: CMS
- 구현 포인트
  - 페이지 내 최상위 시각 우선순위 유지
  - 좌측 카피 / 우측 플로우 또는 이미지 구조 유지
  - 하단 정보 카드 3~4개로 포함/불포함/준비물/조건 분산

### 7.4 `BasicExperienceSection`
- 책임
  - 기본 입장 및 교감 체험 안내
- 데이터
  - 코드 구조 + CMS 수치
- 구현 포인트
  - Special Experience보다 한 단계 차분한 정보형 카드 구조

### 7.5 `ProgramComparisonSection`
- 책임
  - 두 프로그램 차이를 빠르게 비교
- 데이터
  - 코드 고정 비교 항목 + CMS 값 주입 가능
- 구현 포인트
  - 데스크톱은 2열 비교 카드 또는 간단 테이블
  - 모바일은 카드형 우선

### 7.6 `BookingGuideSection`
- 책임
  - 외부 예약 이동 전 불안 해소
- 데이터
  - 예약 절차 구조: 코드
  - 링크/정책 요약: CMS 혼합
- 구현 포인트
  - 외부 이동 인지성 명확화
  - 새 탭 여부와 관계없이 시각적 신호 제공

### 7.7 `ProgramRulesSection`
- 책임
  - 준비물, 참가 조건, 주의사항 정리
- 데이터
  - 운영성 문구: CMS
  - 구조: 코드
- 구현 포인트
  - 경고 박스와 정보 리스트를 분리
  - 긴 텍스트는 compact block으로 분절

### 7.8 `ProgramFaqSection`
- 책임
  - 예약 직전 FAQ 제공
- 데이터
  - `/info`와 공용 또는 재매핑 가능
- 구현 포인트
  - 아코디언은 클라이언트 컴포넌트 가능성 높음
  - 여러 개 열림 허용해도 레이아웃 붕괴 없어야 함

### 7.9 `ProgramBottomCtaSection`
- 책임
  - 마지막 전환 포인트 제공
- 데이터
  - CTA 링크는 CMS
  - 카피 구조는 코드
- 구현 포인트
  - 상단 Hero보다 한 단계 낮은 프로모션 강도
  - 모바일에서 큰 터치 영역 유지

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 페이지의 대표 기억 장면은 `크림 밴드 위의 특별 체험 포스터`가 되어야 한다.
- 단순 정보 페이지처럼 보이지 않게 하고, 동시에 실무 정보가 묻히지 않도록 감성과 정보 밀도를 명확히 분리한다.

### 8.2 타이포 위계
- Hero/특별 체험 제목에는 `displayHero` 또는 `displayLabel` 계열 적극 사용
- 비교표/FAQ/주의사항은 `bodyReadable` 중심
- 한 페이지 안에서 장식용 타이포 사용 영역을 제한해 정보성 본문 가독성을 보존

### 8.3 공간 구성
- Promo Hero와 Special Experience 구간은 레이어감/오버랩 허용
- 이후 실무 섹션은 그리드와 카드로 정돈
- `강한 인상 -> 빠른 비교 -> 예약 이해 -> 주의사항 확인 -> 마지막 CTA` 흐름을 시각적으로 느끼게 해야 한다.

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `ProgramsPageContainer`
- Hero, overview, special, basic, comparison, booking guide, bottom CTA
- CMS fetch 및 mapper

### 9.2 클라이언트 컴포넌트
- `ProgramFaqSection` 내부 아코디언 가능성
- 필요 시 모바일 카드 스와이프 래퍼

### 9.3 경계 원칙
- FAQ처럼 명확한 상태가 필요한 부분만 client 전환
- CTA hover, 카드 hover만으로는 client 전환 금지

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- Hero 오류 -> 토큰 기반 promo fallback
- Special Experience 가격 누락 -> 문의 유도 fallback
- BookingGuide 링크 누락 -> `전화 문의` 또는 `예약 준비 중` 대체
- FAQ empty -> 섹션 축소 또는 문의 안내 블록 대체

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`
- `WarningCallout`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceSecondary`, `accentPrimary`, `accentSecondary`, `radius.card`, `shadow.badge` 적극 활용
- 페이지 전체는 동일 토큰 체계 안에서 강/약 위계만 조절

### 11.2 브랜드 자산 사용
- Hero는 `brand-yellow-banner` 감성 차용
- 정보 카드 본문은 브랜드 배너 직접 사용 금지
- 수면 텍스처는 포인트 레이어 수준으로만 사용

### 11.3 금지 사항
- 가격/조건/주의사항 본문 위에 강한 패턴 배경 사용 금지
- 모든 섹션에 동일한 배지 스타일 반복 적용 금지

## 12. metadata 계획
- title: 체험 프로그램과 예약 목적을 명확히 드러내야 함
- description: `수달과 수영`, `기본 교감 체험`, `예약 안내`를 핵심 키워드로 요약

## 13. 구현 순서
1. [x] 프로그램 페이지 뷰모델 타입 정의
2. [x] CMS 가격/링크 매핑 구조 설계
3. [x] Promo Hero와 Program Overview 구현 계획 확정
4. [x] Special Experience 섹션 구현 계획 확정
5. [x] 비교/예약/주의사항/FAQ 구조 확정
6. [x] 하단 CTA와 fallback 문구 확정

## 14. 검증 체크리스트
- [ ] `수달과 수영` 섹션이 최상위 시각 위계를 유지하는지
- [ ] 외부 예약 CTA의 인지성이 충분한지
- [ ] 모바일에서 비교 섹션이 카드형으로 자연스럽게 읽히는지
- [ ] 가격/조건/주의사항의 본문 가독성이 높은지
- [ ] FAQ/링크 누락 시 fallback이 준비되어 있는지

## 15. 다음 단계
- 다음 PLAN 우선순위
  1. `PLAN-이용안내페이지.md`
  2. `PLAN-커뮤니티페이지.md`
- 또는 프로그램 페이지 기준으로 실제 구현 골격 생성 단계로 전환 가능
