---
updated: 2026-03-18
updated_at: 2026-03-18-135412
revision: 2
status: implemented
---

# PLAN-소개페이지

## 문서 정보
- 상태: implemented
- 목적: `SPEC-소개페이지`를 Next.js + TypeScript 기준으로 실제 구현 가능한 작업 단위, 서사 구조, 신뢰 형성 요소, 데이터 흐름 계획으로 변환한다.
- 기준 문서
  - `docs/plans/PLAN-프론트엔드-아키텍처.md`
  - `docs/specs/SPEC-소개페이지.md`
  - `docs/reference/design-tokens.ts`
  - `docs/reference/brand-assets.ts`

## 1. 구현 목표
- `/about` 페이지를 `warm caretaker journal` 콘셉트에 맞게 구현 가능한 단위로 나눈다.
- 소개 페이지가 과장된 홍보가 아니라, 철학과 사람의 얼굴이 보이는 신뢰 중심 서사로 읽히게 만든다.
- 실제 사진, 짧은 서사, 약속 카드, 운영자/사육사 소개가 균형 있게 배치되도록 구조를 고정한다.

## 2. 구현 범위

### 2.1 포함 범위
- `/about` route 엔트리 계획
- 상단 소개 헤더, 인사말/설립 이야기, 약속 카드, 운영자/사육사 소개, 공간/돌봄 방식, 하단 CTA 구현 계획
- 코드 고정 콘텐츠와 추후 확장 가능 영역 분리
- 서사형 정보 페이지의 반응형/가독성 전략

### 2.2 제외 범위
- 인터뷰 영상 자동 재생
- 복잡한 연혁 타임라인 인터랙션
- 조직도형 상세 구조
- 테스트 코드 작성
- 실제 Next.js 코드 생성

## 3. 라우트 및 파일 배치 계획

### 3.1 route 엔트리
- `src/app/(site)/about/page.tsx`

엔트리 책임
- metadata 설정
- 소개 페이지 데이터 로드
- `AboutPageContainer` 렌더링

### 3.2 feature 레벨 파일 배치
- `src/features/about/types.ts`
- `src/features/about/lib/get-about-page-data.ts`
- `src/features/about/lib/map-about-page-data.ts`
- `src/features/about/components/about-page-container.tsx`
- `src/features/about/components/about-page-header-section.tsx`
- `src/features/about/components/about-story-section.tsx`
- `src/features/about/components/about-promises-section.tsx`
- `src/features/about/components/about-team-section.tsx`
- `src/features/about/components/about-care-section.tsx`
- `src/features/about/components/about-bottom-cta-section.tsx`

### 3.3 공통/재사용 파일 배치
- `src/components/ui/section-heading.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/badge.tsx`
- `src/components/shared/empty-state.tsx`
- `src/components/shared/error-fallback.tsx`

## 4. 페이지 컴포넌트 트리

```text
page.tsx
  -> AboutPageContainer
    -> AboutPageHeaderSection
    -> AboutStorySection
    -> AboutPromisesSection
    -> AboutTeamSection
    -> AboutCareSection
    -> AboutBottomCtaSection
```

구조 원칙
- 위에서 아래로 `첫인상 -> 이야기 -> 약속 -> 사람 -> 실제 운영 방식 -> 다음 행동` 흐름이 읽혀야 한다.
- 페이지 전체를 하나의 긴 본문처럼 만들지 않고, 서사 블록과 카드 블록을 번갈아 배치해 리듬을 만든다.
- 운영자/사육사 소개는 브랜드 신뢰의 핵심 요소이므로 독립 섹션으로 분리한다.

## 5. 데이터 소스 계획

### 5.1 코드 고정 데이터
- 브랜드 인사말
- 설립 이야기
- 철학/약속 카드 문구
- 운영자/사육사 프로필 구조
- 공간/돌봄 방식 소개 구조
- 하단 CTA 카피

### 5.2 추후 확장 가능 데이터
- 운영자/사육사 소개 텍스트
- 공간 소개 사진/보조 설명
- 보조 안내 문장

### 5.3 현재 권장 운영 방식
- MVP에서는 전체를 코드 데이터로 시작한다.
- 운영상 자주 바뀌는 정보가 아니므로 CMS 우선 도입 대상이 아니다.

## 6. 뷰모델 설계 계획

### 6.1 최종 뷰모델
- `AboutPageViewModel`
  - `header`
  - `story`
  - `promises`
  - `team`
  - `care`
  - `bottomCta`

### 6.2 mapper 책임
- 코드 고정 콘텐츠를 섹션 props 구조로 정규화
- 이미지 누락 시 placeholder 처리
- 긴 문단을 적절한 블록 구조로 나누기 위한 가공 가능성 유지

### 6.3 검증 포인트
- 운영자/사육사 카드가 없더라도 페이지가 철학 중심으로 유지되는지
- 사진 누락 시 본문 서사가 붕괴하지 않는지
- 장식 요소 없이도 소개 페이지의 신뢰감이 유지되는지

## 7. 섹션별 구현 계획

### 7.1 `AboutPageHeaderSection`
- 책임
  - 페이지 제목, 설명, 보조 라벨 렌더링
- 데이터
  - 코드 고정
- 구현 포인트
  - 강한 Hero 대신 editorial한 상단 소개 블록 유지
  - 텍스트가 먼저 읽히고 장식은 배경으로 물러나야 함

### 7.2 `AboutStorySection`
- 책임
  - 인사말과 설립 이야기 전달
- 데이터
  - 코드 고정 텍스트 + 대표 사진
- 구현 포인트
  - 사진 + 텍스트 2열 구조
  - 긴 문단은 소제목/문단 분리
  - 손편지 같은 감정은 느껴지되, 실제 텍스트는 읽기 쉬워야 함

### 7.3 `AboutPromisesSection`
- 책임
  - 동물복지 철학과 운영 약속 전달
- 데이터
  - 약속 카드 3~5개
- 구현 포인트
  - 짧고 명확한 문장 중심
  - 카드 또는 step block 사용 가능
  - 프로그램 페이지처럼 공격적인 강조 금지

### 7.4 `AboutTeamSection`
- 책임
  - 운영자/사육사 얼굴과 태도 소개
- 데이터
  - 프로필 카드 배열
- 구현 포인트
  - 이름/역할/한 줄 소개 위계 명확화
  - 기업 조직도처럼 딱딱하지 않게, 그러나 신뢰감은 유지

### 7.5 `AboutCareSection`
- 책임
  - 실제 공간/돌봄 방식과 철학 연결
- 데이터
  - 짧은 사진 + 설명 블록
- 구현 포인트
  - 추상적 문장만이 아니라 실제 운영 방식이 드러나야 함
  - 3~4개 블록 이내로 밀도 조절

### 7.6 `AboutBottomCtaSection`
- 책임
  - 프로그램/이용안내로 자연스럽게 연결
- 데이터
  - 코드 카피 + 내부 링크
- 구현 포인트
  - 메인/프로그램보다 낮은 강도의 신뢰형 CTA 밴드 유지

## 8. frontend-design 관점 구현 원칙

### 8.1 시각 톤
- 이 페이지의 핵심 인상은 `운영자의 돌봄 노트`여야 한다.
- 귀여움보다 `따뜻함`, `차분함`, `사람 냄새`가 먼저 느껴져야 한다.
- 브랜드 장식보다 실제 사진과 텍스트의 온도가 더 중요하다.

### 8.2 타이포 위계
- 제목과 섹션 제목은 `sectionTitle` 중심
- 인사말과 긴 본문은 `bodyReadable`
- 카드형 짧은 소개는 `bodyCompact` 허용
- 장식용 display 계열은 라벨 수준에서만 제한적으로 사용

### 8.3 공간 구성
- 본문이 길어도 숨 막히지 않게 넓은 여백을 유지해야 한다.
- 이야기 섹션과 약속 섹션은 `사진+문장`과 `짧은 카드` 리듬을 번갈아 주어 지루함을 줄인다.
- 사용자는 `왜 이런 곳인지`를 읽다가 자연스럽게 `가보고 싶다`는 감정으로 이동해야 한다.

## 9. 서버 / 클라이언트 경계 계획

### 9.1 서버 컴포넌트
- `AboutPageContainer`
- `AboutPageHeaderSection`
- `AboutStorySection`
- `AboutPromisesSection`
- `AboutTeamSection`
- `AboutCareSection`
- `AboutBottomCtaSection`
- 데이터 fetch 및 mapper

### 9.2 클라이언트 컴포넌트
- 기본적으로 없음
- 추후 탭/슬라이더/상세 인터랙션이 생기지 않는 한 서버 컴포넌트 유지

### 9.3 경계 원칙
- 이 페이지는 정보 전달 중심이므로 기본적으로 server-first 유지
- hover 효과만으로 client 전환 금지

## 10. 상태 처리 계획

### 10.1 섹션별 처리 원칙
- 운영자 사진 누락 -> placeholder 이미지 또는 텍스트 레이아웃 유지
- 일부 소개 블록 누락 -> 다른 서사 섹션이 페이지를 지지하도록 구조 유지
- CTA 링크 누락 -> 내부 기본 경로 fallback 유지

### 10.2 공통 재사용
- `SectionSkeleton`
- `EmptyState`
- `InlineErrorFallback`
- `ProfileImagePlaceholder`

## 11. 스타일링 계획

### 11.1 토큰 사용
- `surfaceNeutral`, `textPrimary`, `textSecondary`, `radius.card`, `shadow.card` 중심
- 강조는 `accentSecondary`나 부드러운 배지 정도로 제한

### 11.2 브랜드 자산 사용
- 원본 배너 직접 사용 최소화
- 약한 수면 텍스처, 배지형 라벨, 구분선 장식만 차용
- 실제 사진이 주인공이어야 함

### 11.3 금지 사항
- 메인/프로그램처럼 과한 프로모션 레이아웃 금지
- 본문 위 패턴 과다 사용 금지
- 운영자 소개를 기업형 조직도처럼 딱딱하게 배치하는 것 금지

## 12. metadata 계획
- `/about`
  - 브랜드 철학, 운영자/사육사 소개, 동물복지 원칙이 드러나는 요약으로 구성

## 13. 구현 순서
1. [x] 소개 페이지 타입 정의
2. [x] 코드 고정 콘텐츠 구조 설계
3. [x] Story / Promises / Team 섹션 구조 확정
4. [x] Care / Bottom CTA 구성 확정
5. [x] 사진 누락/fallback 규칙 확정

## 14. 검증 체크리스트
- [ ] 소개 페이지가 메인/프로그램보다 차분한 정보 톤을 유지하는지
- [ ] 인사말과 철학 섹션 위계가 충분히 명확한지
- [ ] 운영자/사육사 카드가 신뢰감 있게 보이는지
- [ ] 모바일에서 긴 문단 가독성이 유지되는지
- [ ] 실제 사진과 장식의 우선순위가 올바른지

## 15. 다음 단계
- 주요 공개 페이지 PLAN 작성 완료
- 이후 전체 문서 기준으로 구현 우선순위 재정리 또는 실제 구현 골격 단계로 전환 가능
