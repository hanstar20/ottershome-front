---
updated: 2026-03-18
updated_at: 2026-03-18-112031
revision: 2
status: implemented
---

# PLAN-이용안내페이지

## 문서 정보
- 상태: implemented
- 목적: `SPEC-이용안내페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 컴포넌트 구조, 데이터 흐름, 정보 위계 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-이용안내페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- `/info` 페이지를 `gentle utility board with playful otter accents` 콘셉트에 맞게 구현 가능한 단위로 나눈다.
- 정보성 페이지답게 가독성과 스캔성을 최우선으로 유지하면서도 브랜드 톤은 잃지 않는다.
- CMS 운영 정보와 코드 고정 레이아웃을 안정적으로 분리해 `방문 전 실무 정보 허브` 역할을 명확히 만든다.

## 2. 구현 범위

### 2.1 포함 범위
- `/info` route 엔트리 설계
- Quick Info, 요금, 운영시간/휴무, 지도, 주의사항, FAQ, 하단 CTA 구현 계획
- CMS 데이터 매핑 구조 계획
- 표/카드/지도/아코디언의 반응형 전환 전략

### 2.2 제외 범위
- 실시간 혼잡도 표시
- 문의 접수 폼 구현
- 실제 지도 SDK 세부 연동 구현
- 테스트 코드 작성
- 실제 Next.js 코드 생성

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/info/page.tsx`
  - metadata 설정
  - 이용 안내 페이지 데이터 로드
  - `InfoPageContainer` 렌더링

### 3.2 feature 레벨 파일 배치
- `src/features/info/types.ts`
- `src/features/info/lib/get-info-page-data.ts`
- `src/features/info/lib/map-info-page-data.ts`
- `src/features/info/components/info-page-container.tsx`
- `src/features/info/components/info-page-header-section.tsx`
- `src/features/info/components/quick-info-summary-section.tsx`
- `src/features/info/components/pricing-section.tsx`
- `src/features/info/components/business-hours-section.tsx`
- `src/features/info/components/location-section.tsx`
- `src/features/info/components/visitor-rules-section.tsx`
- `src/features/info/components/info-faq-section.tsx`
- `src/features/info/components/info-bottom-cta-section.tsx`

### 3.3 공통/재사용 파일 배치
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/shared/info-card.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`
- `src/components/shared/external-link-chip.tsx`

## 4. 페이지 컴포넌트 트리

```text
page.tsx
  -> InfoPageContainer
    -> InfoPageHeaderSection
    -> QuickInfoSummarySection
    -> PricingSection
    -> BusinessHoursSection
    -> LocationSection
    -> VisitorRulesSection
    -> InfoFaqSection
    -> InfoBottomCtaSection
```

구조 원칙
- 상단에서 가장 자주 찾는 정보를 먼저 보여주고, 아래로 갈수록 상세 정보를 배치한다.
- 요금/운영시간/위치/FAQ는 각각 독립 섹션으로 분리해 탐색성을 높인다.
- 정보 페이지에서 중요한 것은 장식보다 `읽기 흐름`이므로, 섹션 간 위계를 명확히 유지한다.

## 5. 데이터 소스 계획

### 5.1 CMS 데이터
- `siteSettings`
  - 운영시간
  - 휴무일/휴무 공지
  - 주소
  - 연락처
  - 지도 임베드 URL
  - 예약 링크
  - 방문자 안내 문구
- `pricingSettings`
  - 입장료
  - 연령별 요금
  - 추가 비용
  - 요금 공지 문구
- `faqItem`
  - 이용 안내 FAQ

### 5.2 코드 고정 데이터
- 페이지 섹션 순서
- Quick Info 카드 구조
- 요금 섹션 레이아웃 규칙
- 지도/주소 블록 기본 구조
- 방문 전 주의사항 표현 구조
- 하단 CTA 레이아웃

### 5.3 혼합 데이터
- FAQ는 CMS 데이터를 사용하되, 섹션 heading/구조는 코드에서 고정
- Quick Info는 CMS 값 + 코드 라벨 조합

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `InfoPageViewModel`
  - `header`
  - `quickInfo`
  - `pricing`
  - `businessHours`
  - `location`
  - `visitorRules`
  - `faq`
  - `bottomCta`

### 6.2 mapper 책임
- `siteSettings`, `pricingSettings`, `faqItem`를 페이지용 구조로 정규화
- 주소/지도/전화/예약 링크 fallback 생성
- 요금 정보 누락 시 대체 문구 주입
- FAQ 노출 여부와 정렬 반영

### 6.3 검증 포인트
- 운영시간/연락처/주소가 일부 비어도 섹션 전체 붕괴 금지
- 지도 임베드 실패 시 텍스트 정보만으로 유지 가능해야 함
- FAQ가 없어도 문의 유도 블록으로 대체 가능해야 함

## 7. 섹션별 구현 계획

### 7.1 `InfoPageHeaderSection`
- 책임
  - 페이지 제목과 짧은 설명 문구 렌더링
- 데이터
  - 코드 고정
- 구현 포인트
  - 메인 Hero처럼 강하지 않고 editorial한 정보 헤더 유지
  - 약한 수면 텍스처와 소형 배지 장식만 허용

### 7.2 `QuickInfoSummarySection`
- 책임
  - 운영시간, 위치, 연락처, 예약 CTA를 첫 스크롤 구간에서 바로 보여줌
- 데이터
  - CMS
- 구현 포인트
  - 카드 4개를 가장 빠르게 스캔 가능한 형태로 배치
  - 모바일에서는 2열 또는 1열 전환

### 7.3 `PricingSection`
- 책임
  - 요금 정보를 한눈에 이해하게 함
- 데이터
  - `pricingSettings`
- 구현 포인트
  - 데스크톱은 표 또는 구조화된 카드
  - 모바일은 카드형 우선
  - 긴 공지 문구는 표 내부가 아니라 별도 보조 블록으로 분리

### 7.4 `BusinessHoursSection`
- 책임
  - 운영시간, 마지막 입장, 휴무 공지를 명확히 전달
- 데이터
  - `siteSettings`
- 구현 포인트
  - 시간 정보는 숫자가 읽히기 쉬운 정보 카드 또는 리스트 사용
  - 휴무 공지는 별도 강조 박스로 분리

### 7.5 `LocationSection`
- 책임
  - 지도, 주소, 교통/주차 안내 제공
- 데이터
  - `siteSettings`
- 구현 포인트
  - 지도 임베드가 있으면 2열 구성
  - 실패 시 주소/교통 안내만으로 유지
  - 길찾기 CTA는 외부 이동임을 명확히 표시

### 7.6 `VisitorRulesSection`
- 책임
  - 방문 전 주의사항과 운영 가이드를 정리
- 데이터
  - CMS 운영 문구 + 코드 구조
- 구현 포인트
  - 경고 박스와 일반 안내 리스트를 분리
  - 색상만으로 경고를 전달하지 않음

### 7.7 `InfoFaqSection`
- 책임
  - 반복 질문 해소
- 데이터
  - `faqItem`
- 구현 포인트
  - 아코디언 기반 구현 가능성 높음
  - FAQ 길이가 길어도 spacing 유지
  - 비어 있을 때 문의 유도 카드로 대체 가능

### 7.8 `InfoBottomCtaSection`
- 책임
  - 마지막 예약/문의/길찾기 행동 유도
- 데이터
  - CMS 링크 + 코드 카피
- 구현 포인트
  - 과한 프로모션이 아니라 깔끔한 utility CTA 밴드 유지

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 이 페이지의 핵심 인상은 `잘 정리된 방문자 안내 데스크`여야 한다.
- 메인/프로그램처럼 포스터형 임팩트가 아니라, 차분한 신뢰감과 명확한 정보 구조가 기억 포인트가 된다.

### 8.2 타이포 위계
- 페이지 제목과 섹션 제목은 `sectionTitle` 계열 사용
- 숫자/요금/시간은 본문보다 한 단계 강한 compact emphasis 허용
- FAQ, 안내 문구, 주의사항은 `bodyReadable` 중심 유지

### 8.3 공간 구성
- 카드와 그리드 사이 여백을 충분히 둬서 `복잡하지 않게 잘 정리된 공간`처럼 보여야 한다.
- 텍스처는 헤더/구분선 수준에만 사용하고, 본문 정보 영역은 단색/중립 배경 유지
- 사용자 눈이 `Quick Info -> Pricing -> Hours -> Location -> FAQ` 순서로 자연스럽게 흐르도록 구성

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `InfoPageContainer`
- Header, QuickInfo, Pricing, BusinessHours, Location, VisitorRules, BottomCTA
- CMS fetch 및 mapper

### 9.2 클라이언트 컴포넌트
- `InfoFaqSection` 내부 아코디언 가능성
- 필요 시 지도 임베드 상태 컨트롤러 분리 가능

### 9.3 경계 원칙
- 단순 정보 카드/표는 서버 컴포넌트 유지
- 사용자 인터랙션 상태가 필요한 FAQ만 client 전환 우선 고려

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- Quick Info 일부 값 누락 -> 문의 유도 fallback 값 사용
- Pricing 누락 -> `문의 바랍니다` 문구로 축소
- Location 지도 실패 -> 주소/교통 정보만 유지
- FAQ empty -> 섹션 축소 또는 문의 CTA 대체

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`
- `WarningCallout`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceNeutral`, `textPrimary`, `textSecondary`, `radius.card`, `shadow.card` 중심
- 강조는 `accentPrimary`보다 `accentSecondary`와 badge tone을 절제해서 사용

### 11.2 브랜드 자산 사용
- 원본 배너는 직접 사용 금지
- 약한 수면 텍스처는 헤더/구분선에만 차용
- 카드와 표 본문에는 브랜드 패턴 사용 금지

### 11.3 금지 사항
- 요금표/FAQ 본문 위에 강한 텍스처 배경 사용 금지
- 경고성 정보를 색상만으로 구분하는 설계 금지
- 정보 카드에 과도한 스티커 장식 반복 금지

## 12. metadata 계획
- title: 운영시간, 요금, 위치, FAQ를 한 번에 알 수 있도록 명확히 구성
- description: `운영시간`, `요금`, `오시는 길`, `FAQ`, `예약 안내` 중심 요약

## 13. 구현 순서
1. [x] 이용 안내 페이지 뷰모델 타입 정의
2. [x] CMS 데이터 매핑 구조 설계
3. [x] Quick Info / Pricing / Hours 섹션 구조 확정
4. [x] Location / VisitorRules / FAQ 계획 확정
5. [x] Bottom CTA와 fallback 문구 확정

## 14. 검증 체크리스트
- [ ] Quick Info 카드가 첫 스크롤에서 잘 읽히는지
- [ ] 모바일 요금 정보가 카드형으로 자연스럽게 전환되는지
- [ ] 지도 실패 fallback이 유지되는지
- [ ] FAQ 아코디언 접근성 기준을 충족하는지
- [ ] 경고/주의사항이 과도하게 위협적이지 않으면서 명확한지

## 15. 다음 단계
- 다음 PLAN 우선순위
  1. `PLAN-커뮤니티페이지.md`
  2. `PLAN-동물친구들페이지.md`
- 또는 이용 안내 페이지 기준으로 실제 구현 골격 생성 단계로 전환 가능
