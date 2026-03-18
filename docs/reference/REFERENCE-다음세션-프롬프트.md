# REFERENCE-다음세션-프롬프트

## 목적
- 다른 세션에서 기본 프로젝트 세팅 이후, 현재 문서 기준으로 구현을 바로 이어가기 위한 복사용 프롬프트

## 권장 프롬프트

```text
Next.js + TypeScript + Tailwind 기본 세팅은 완료했어.
이제 현재 프로젝트 구조를 먼저 점검하고, 아래 문서들을 기준으로 구현을 이어가줘.

우선순위:
1. 실제 프로젝트 구조 점검
2. docs 기준으로 디렉토리 구조 정렬
3. 공통 레이아웃 시스템부터 구현
4. 이후 구현 우선순위 로드맵대로 진행

반드시 먼저 읽을 문서:
- docs/prd/PRD-이웃집수달.md
- docs/prd/PRD-이웃집수달-디자인부록.md
- docs/plans/PLAN-프론트엔드-아키텍처.md
- docs/plans/PLAN-구현우선순위-로드맵.md
- docs/plans/PLAN-공통레이아웃-시스템.md
- docs/reference/SCHEMA-핵심데이터.md

페이지 구현 시 참고 문서:
- docs/plans/PLAN-메인페이지.md
- docs/plans/PLAN-체험프로그램페이지.md
- docs/plans/PLAN-이용안내페이지.md
- docs/plans/PLAN-커뮤니티페이지.md
- docs/plans/PLAN-동물친구들페이지.md
- docs/plans/PLAN-소개페이지.md

구현 원칙:
- Next.js App Router + TypeScript strict 기준 유지
- 스타일은 Tailwind 기준으로 진행
- 공통 레이아웃은 페이지별로 중복 구현하지 말고 앱 셸에서 관리
- Sanity 데이터와 정적 JSON 데이터를 분리해서 다룰 것
- 문서와 실제 구조가 다르면 먼저 차이를 설명하고, 큰 구조 변경 전에는 문서 기준을 우선 확인할 것
- frontend-design 감각을 유지하되, 페이지별 톤 강약은 문서 기준을 따를 것

먼저 아래를 해줘:
1. 현재 프로젝트 트리 요약
2. package.json / tsconfig / next.config 점검
3. 문서 기준과 실제 구조 차이 정리
4. 가장 먼저 구현할 파일 목록 제안

그 다음 공통 레이아웃부터 구현 시작해줘.
```

## 짧은 버전

```text
기본 세팅은 끝났어. docs/prd, docs/plans, docs/reference를 먼저 읽고,
현재 프로젝트 구조를 점검한 뒤 공통 레이아웃 시스템부터 구현해줘.
Tailwind + Next.js App Router + TypeScript strict 기준으로 진행하고,
문서와 실제 구조 차이가 있으면 먼저 차이를 설명해줘.
```
