# 이웃집수달 문서 구조

- `docs/prd/PRD-이웃집수달.md`: 프로젝트 진행의 기준이 되는 단일 PRD
- `docs/prd/PRD-이웃집수달-디자인부록.md`: 색상, 타이포, UI 원칙을 정리한 디자인 부록
- `docs/plans/PLAN-프론트엔드-아키텍처.md`: Next.js + TypeScript 기준 공통 프론트엔드 아키텍처 계획
- `docs/plans/PLAN-구현우선순위-로드맵.md`: 전체 구현 순서, 마일스톤, 병렬 가능 범위를 정리한 로드맵
- `docs/plans/PLAN-공통레이아웃-시스템.md`: 공통 앱 셸, 헤더, 드로어, 공지, 푸터 시스템 구현 계획
- `docs/plans/PLAN-메인페이지.md`: 메인 페이지 구현 단위, 데이터 조합, 컴포넌트 구조 계획
- `docs/plans/PLAN-체험프로그램페이지.md`: 체험 프로그램 페이지 구현 단위, 섹션 위계, CMS/정적 데이터 조합 계획
- `docs/plans/PLAN-이용안내페이지.md`: 이용 안내 페이지 구현 단위, 정보 위계, CMS 데이터 조합 계획
- `docs/plans/PLAN-커뮤니티페이지.md`: 커뮤니티 페이지 구현 단위, 미디어/공지 분리, CMS/정적 데이터 조합 계획
- `docs/plans/PLAN-동물친구들페이지.md`: 계정형 동물 소개 페이지 구현 단위, JSON 데이터/라이트박스/계정 UI 계획
- `docs/plans/PLAN-소개페이지.md`: 소개 페이지 구현 단위, 브랜드 서사, 운영자/사육사 신뢰 요소 계획
- `docs/specs/SPEC-공통레이아웃-네비게이션.md`: 헤더, 푸터, 네비게이션, 햄버거, 반응형 공통 규칙
- `docs/specs/SPEC-메인페이지.md`: 메인 랜딩 페이지의 섹션 구성, CTA, 인터랙션, 반응형 상세 명세
- `docs/specs/SPEC-체험프로그램페이지.md`: 체험 프로그램/예약 페이지의 프로모션, 정보 카드, 예약 유도 상세 명세
- `docs/specs/SPEC-이용안내페이지.md`: 요금, 운영시간, 지도, 주의사항, FAQ 중심의 정보 페이지 상세 명세
- `docs/specs/SPEC-커뮤니티페이지.md`: 미디어/공지사항 중심 커뮤니티 페이지 상세 명세
- `docs/specs/SPEC-동물친구들페이지.md`: 사육방/종별 계정형 UI 기반 동물 소개 페이지 상세 명세
- `docs/specs/SPEC-소개페이지.md`: 브랜드 철학, 운영자/사육사 소개, 신뢰 중심 서사 페이지 상세 명세
- `docs/reference/design-tokens.ts`: 프론트엔드 구현용 디자인 토큰 상수
- `docs/reference/brand-assets.ts`: 브랜드 이미지 자산 및 페이지 적용 규칙 상수
- `docs/reference/SCHEMA-핵심데이터.md`: CMS/정적 데이터 엔티티를 통합한 핵심 데이터 스키마 기준서
- `docs/reference/REFERENCE-Nextjs-기본세팅-가이드.md`: 다른 세션에서 기본 프로젝트 세팅 후 구현을 이어가기 위한 참고 문서
- `docs/reference/REFERENCE-다음세션-프롬프트.md`: 다른 세션에서 바로 붙여넣어 구현을 이어가기 위한 프롬프트
- `docs/reference/creator-spotlight.ts`: 메인 페이지 크리에이터 스포트라이트 스키마 및 예시 데이터
- `docs/reference/main-page-components.ts`: 메인 페이지 컴포넌트 구조, 섹션 계약, 권장 파일 맵
- `docs/archive/legacy-source-2026-03-16/`: 기존 초안, 중복 DRD, 참고 스케치 보관

앞으로 기능 구현과 계획 수립은 PRD 본문을 기준으로 진행하고,
디자인 세부 조정은 디자인 부록을 참고합니다.
