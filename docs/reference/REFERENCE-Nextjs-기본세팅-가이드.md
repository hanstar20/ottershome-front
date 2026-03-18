# REFERENCE-Nextjs-기본세팅-가이드

## 목적
- 다른 세션에서 Next.js + TypeScript + Tailwind 기본 세팅을 안정적으로 시작하기 위한 참고 문서
- 기본 세팅은 사용자가 직접 진행하고, 이후 구현은 문서 기준으로 이어서 맡기기 위한 체크리스트 제공

## 권장 방향
- 프레임워크: `Next.js`
- 라우팅: `App Router`
- 언어: `TypeScript`
- 스타일링: `Tailwind CSS`
- 소스 루트: `src/` 사용
- 린트: `ESLint`

## 사용자가 먼저 할 일

### 1. 프로젝트 생성
권장 예시:

```bash
npx create-next-app@latest ottershome
```

생성 옵션은 아래 기준 권장
- TypeScript: `Yes`
- ESLint: `Yes`
- Tailwind CSS: `Yes`
- `src/` directory: `Yes`
- App Router: `Yes`
- import alias: 기본값 사용 가능

### 2. 기본 실행 확인
프로젝트 생성 후 아래를 확인

```bash
npm run dev
```

체크 포인트
- 개발 서버가 정상 실행되는지
- 기본 Next.js 화면이 뜨는지
- 에러 없이 종료/재실행이 되는지

### 3. 최소 파일만 준비
- `.env.example` 생성
- `.gitignore` 확인
- 가능하면 초기 상태로 첫 커밋 1회

## 이 단계에서 굳이 하지 않을 것
- 페이지별 파일 대량 생성
- 컴포넌트 구조 미리 다 쪼개기
- Sanity 연결
- mock data 작성
- 디자인 토큰 직접 코드화
- 섣부른 라이브러리 추가

## 다음 세션에서 바로 전달하면 좋은 것
다른 세션에서 구현을 이어갈 때 아래 정보를 같이 전달하면 가장 빠름

- 프로젝트 루트 경로
- `package.json`
- `tsconfig.json`
- `next.config.*`
- 현재 폴더 트리
- `npm run dev` 실행 결과가 정상인지 여부
- 설치한 추가 패키지 목록

## 다음 세션에 붙여넣기 좋은 요청 예시

```text
Next.js + TypeScript + Tailwind 기본 세팅은 끝냈어.
이제 docs 기준으로 구조를 맞추고 구현을 시작해줘.

참고 문서:
- docs/prd/PRD-이웃집수달.md
- docs/prd/PRD-이웃집수달-디자인부록.md
- docs/plans/PLAN-프론트엔드-아키텍처.md
- docs/plans/PLAN-공통레이아웃-시스템.md
- docs/plans/PLAN-구현우선순위-로드맵.md

우선 공통 레이아웃부터 진행해줘.
```

## 구현 시작 권장 순서
1. 공통 레이아웃 시스템
2. 메인 페이지
3. 체험 프로그램 페이지
4. 이용 안내 페이지
5. 커뮤니티 페이지
6. 동물 친구들 페이지
7. 소개 페이지
8. Sanity 연결과 전역 polish

## 이 문서를 함께 보면 좋은 문서
- `docs/plans/PLAN-프론트엔드-아키텍처.md`
- `docs/plans/PLAN-공통레이아웃-시스템.md`
- `docs/plans/PLAN-구현우선순위-로드맵.md`
- `docs/reference/SCHEMA-핵심데이터.md`

## 완료 기준
- 사용자가 기본 프로젝트 생성과 실행 확인만 끝낸 상태
- 이후 세션에서 바로 구조 정리와 구현을 이어갈 수 있는 상태
