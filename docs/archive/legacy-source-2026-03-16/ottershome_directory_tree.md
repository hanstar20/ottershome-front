.
├── /app
│   ├── /about
│   │   └── page.tsx            # 2. 이웃집수달 소개 페이지
│   │
│   ├── /community
│   │   ├── /media
│   │   │   └── page.tsx        # 6. 커뮤니티 > 미디어 속 이웃집수달 페이지
│   │   ├── /notice
│   │   │   ├── /[id]
│   │   │   │   └── page.tsx    # 공지사항 상세 페이지 (동적)
│   │   │   └── page.tsx        # 6. 커뮤니티 > 공지사항 목록 페이지
│   │   ├── /gallery            # (구현 검토 중) 포토 갤러리 페이지
│   │   │   └── page.tsx
│   │   └── /reviews            # (구현 검토 중) 생생 방문 후기 페이지
│   │       └── page.tsx
│   │
│   ├── /friends
│   │   ├── /[slug]
│   │   │   └── page.tsx        # 3. 동물 친구들 상세 페이지 (예: /friends/otter-family)
│   │   └── page.tsx            # 3. 우리의 동물 친구들 메인 페이지
│   │
│   ├── /info
│   │   └── page.tsx            # 5. 이용 안내 페이지
│   │
│   ├── /programs
│   │   └── page.tsx            # 4. 체험 프로그램 & 예약 페이지
│   │
│   ├── /api                    # (미래 확장용) 백엔드 API 라우트
│   │   ├── /animals
│   │   │   └── route.ts        # 예: 동물 친구들 데이터 API
│   │   ├── /notice
│   │   │   └── route.ts        # 예: 공지사항 데이터 API
│   │   └── /reviews
│   │       └── route.ts        # 예: 인스타그램 후기 데이터 크롤링/연동 API
│   │
│   ├── layout.tsx              # 모든 페이지에 공통으로 적용될 레이아웃 (헤더, 푸터 등)
│   ├── page.tsx                # 1. 메인(랜딩) 페이지
│   └── globals.css             # 전역 스타일시트
│
├── /components                 # 재사용 가능한 UI 컴포넌트
│   ├── /common                 # 여러 페이지에서 공통으로 사용하는 컴포넌트
│   │   ├── Button.tsx
│   │   ├── Modal.tsx           # 공지사항 팝업 등
│   │   ├── Icon.tsx
│   │   └── Section.tsx         # 페이지 섹션 구분용 컴포넌트
│   │
│   ├── /layout                 # 레이아웃 관련 컴포넌트
│   │   ├── Header.tsx          # 페이지 상단 헤더 (네비게이션 메뉴 포함)
│   │   └── Footer.tsx          # 페이지 하단 푸터 (주소, 연락처 등)
│   │
│   ├── /home                   # 메인 페이지 전용 컴포넌트
│   │   ├── HeroSection.tsx     # 메인 영상/이미지 슬라이드 섹션
│   │   ├── SpecialPoints.tsx   # '이웃집수달만의 특별함' 섹션
│   │   ├── YoutubeSection.tsx  # 유튜브 채널 소개 섹션
│   │   └── MediaLogos.tsx      # '미디어 스포트라이트' 로고 목록
│   │
│   └── /friends                # 동물 친구들 페이지 관련 컴포넌트
│       ├── AnimalCard.tsx      # 동물 목록 카드
│       └── AnimalProfile.tsx   # 동물 상세 프로필
│
├── /public                     # 정적 파일 (이미지, 폰트 등)
│   ├── /images
│   │   ├── logo.svg
│   │   ├── hero-video.mp4      # 메인 페이지 배경 영상
│   │   ├── otter-dori.jpg      # 수달 '도리' 사진
│   │   └── sbs-logo.png        # 방송사 로고
│   └── favicon.ico
│
├── /lib (or /utils)            # 유틸리티 함수, 헬퍼 함수
│   └── date.ts                 # 날짜 포맷팅 등
│
├── /types                      # TypeScript 타입 정의
│   ├── animal.ts               # 동물 데이터 타입
│   ├── program.ts              # 체험 프로그램 데이터 타입
│   └── notice.ts               # 공지사항 데이터 타입
│
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
