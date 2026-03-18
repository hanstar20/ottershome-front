# PRD-이웃집수달-디자인부록

## 문서 정보
- 상태: draft
- 목적: PRD 본문을 지원하는 디자인 기준 부록
- 적용 범위: 브랜드 톤, 색상, 타이포, 공통 UI 원칙, 화면별 디자인 가이드

## 1. 디자인 방향
- 브랜드 인상: 친근함, 따뜻함, 청량함, 생동감
- 핵심 메시지: `세상에서 가장 가까운 수달 친구`
- 표현 방향: 귀엽기만 한 사이트가 아니라, 신뢰와 체험 매력을 함께 주는 톤

### 1.1 아트 디렉션 키워드
- `playful swim-club`
- `sticker mascot branding`
- `retro cafe label`
- `soft pastel with glossy water`

### 1.2 핵심 시각 콘셉트
- 홈페이지는 일반적인 동물원 정보 사이트보다, 수달 캐릭터 브랜드와 체험형 공간의 홍보 사이트에 가깝게 보이도록 설계한다.
- 시각적 기억 포인트는 `수면 텍스처`, `원형 배지`, `둥글고 두꺼운 타이포`, `볼이 붉은 수달 캐릭터`, `화이트 스티커 테두리`다.
- 분위기는 장난스럽지만 유치하지 않게 유지하고, 정보성 화면에서는 장식 밀도를 의도적으로 낮춘다.

## 1.3 이미지 기반 브랜드 참조 자산
- 기준 이미지 1: `docs/image/Otters_Home_water_banner01.jpg`
- 기준 이미지 2: `docs/image/Otters_Home_yellow01.jpg`
- 사용 전략: `혼합형`
  - 메인/브랜드 강조 섹션에서는 원본 이미지 일부를 직접 사용한다.
  - 일반 화면에서는 색상, 질감, 구도, 캐릭터 톤을 추출해 재해석한다.
- 자산 관리 방식: 초기 MVP에서는 정적 파일로 관리한다.

### 1.4 추출된 핵심 무드
- 수영장 물결처럼 반짝이는 배경
- 스티커나 굿즈에 붙일 수 있는 캐릭터 중심 브랜딩
- 카페 메뉴판처럼 기억에 남는 굵은 한글/영문 타이틀
- 파스텔 기반이지만 포인트 대비가 분명한 시각 체계

## 2. 컬러 시스템

### 2.1 기본 팔레트
- Aqua Blue: `#A8DBE8`
- Pool Mint: `#9FD9D4`
- Butter Cream: `#F7F0B8`
- Otter Brown: `#9B7B6A`
- Blush Pink: `#F49AA3`
- Sticker White: `#FFFDF7`
- Title Blue Grey: `#6F94A6`
- Deep Ink: `#2A4050`

### 2.1.a 역할별 매핑
- Primary Surface: `#A8DBE8`
- Secondary Surface: `#F7F0B8`
- Primary CTA Accent: `#F49AA3`
- Neutral Light: `#FFFDF7`
- Main Text: `#2A4050`
- Character Base: `#9B7B6A`
- Decorative Label Tone: `#6F94A6`

### 2.2 사용 원칙
- 물결 배경이 필요한 큰 섹션은 Aqua Blue와 Pool Mint 계열을 사용한다.
- 노란 배너 느낌이 필요한 영역은 Butter Cream을 넓은 면으로 사용하고, 텍스트 가독성을 위해 Deep Ink를 조합한다.
- 캐릭터와 감성 포인트에는 Blush Pink와 Otter Brown을 사용한다.
- 화이트 스티커 테두리와 배지 테두리는 Sticker White를 사용한다.
- 제목 포인트와 장식 라벨에는 Title Blue Grey를 제한적으로 사용한다.
- 본문 텍스트는 Deep Ink를 기본으로 사용해 가독성을 확보한다.

### 2.3 배경 변형 규칙
- Hero/브랜드 배너: 물결 텍스처 적극 사용 가능
- CTA 밴드/프로모션 배너: Butter Cream 또는 Aqua Blue 기반 띠형 배경 사용
- 정보성 본문 영역: 단색 또는 매우 약한 텍스처만 허용
- FAQ/공지 상세/요금표: 패턴보다 읽기 쉬운 중립 배경 우선

## 3. 타이포그래피 방향
- 한글 디스플레이: 둥글고 두꺼운, 스티커 로고처럼 보이는 폰트 방향
- 영문 디스플레이: 올캡스 기반의 라벨형 굵은 폰트 방향
- 본문: 읽기 쉬운 산세리프 계열 우선
- 제목: Bold 700 이상 중심
- 본문: Regular 400 중심
- 강조 문구: 짧고 리듬감 있는 카피에만 개성 있는 폰트 적용 가능

### 3.1 용도별 타이포 프리셋
- `display-hero`: 메인 카피, 이벤트 배너 제목, 브랜드 섹션 헤드라인
- `display-label`: 영어 보조 라벨, 캐릭터 이름 배지, CTA 보조 문구
- `body-readable`: FAQ, 공지, 요금표, 이용 안내 본문
- `caption-soft`: 이미지 캡션, 작은 운영 안내, 부가 설명

### 3.2 타이포 사용 규칙
- 디스플레이체는 한 번에 1~2줄의 짧은 제목에만 사용한다.
- 공지 본문, FAQ 답변, 이용 안내 설명에는 반드시 본문체를 사용한다.
- 이미지 원본에 포함된 텍스트는 장식 요소로만 취급하고, 중요한 정보는 HTML 텍스트로 별도 배치한다.
- 영문 라벨은 보조 장식 용도로 제한하고, 정보 전달의 주 언어는 한글 중심으로 유지한다.

## 3.3 이미지 분석 기반 캐릭터/폰트 특성
- 캐릭터는 큰 눈, 분홍 볼, 짧은 팔, 둥근 실루엣, 하얀 턱/가슴 털이 핵심이다.
- 외곽선은 완전히 매끈한 벡터보다 손그림 느낌이 남아 있는 편이 적합하다.
- 한글 타이포는 무게감 있는 덩어리형, 영문 타이포는 분홍 채움과 흰 테두리가 어울리는 스티커형이 적합하다.

## 4. 공통 UI 원칙

### 4.1 버튼
- 둥근 모서리 사용
- 주요 CTA는 큰 크기와 높은 대비 유지
- hover 또는 focus 상태가 분명해야 함
- 버튼은 기본 직사각형보다 `배지`, `라벨`, `스티커` 느낌을 살릴 수 있는 형태가 적합하다.
- 중요 CTA는 Blush Pink 또는 Butter Cream 계열과 흰색 또는 진한 텍스트 대비를 사용한다.

### 4.2 카드
- 부드러운 그림자와 둥근 모서리 사용
- 이미지, 제목, 요약, 행동 요소의 위계를 명확히 유지
- 카드에는 캐릭터 굿즈 스티커처럼 보이는 화이트 테두리 또는 부드러운 그림자 레이어를 사용할 수 있다.

### 4.3 아이콘
- 단순하고 친근한 스타일 사용
- 동일 페이지 안에서는 스타일 일관성 유지
- 라인 아이콘보다는 둥글고 약간 손그림 느낌이 있는 아이콘이 더 적합하다.

### 4.4 섹션 구성
- 섹션별 정보 목적이 명확해야 함
- 긴 페이지에서도 스캔이 쉽도록 제목, 설명, 카드 배열을 정리
- CMS에서 수정되는 긴 문구, FAQ 답변, 공지 텍스트가 들어와도 레이아웃이 무너지지 않아야 함
- 장식성이 높은 섹션과 정보성이 높은 섹션의 밀도 차이를 분명하게 둔다.

### 4.5 배지와 구도 원칙
- 원형 배지, 띠형 배너, 스티커형 라벨을 핵심 모티프로 사용한다.
- 중앙 원형 심볼과 좌우 캐릭터 균형 구도는 메인 히어로와 프로모션 배너에 적합하다.
- 일반 정보 페이지에서는 원형 배지를 작게 축소해 섹션 헤더 장식 정도로 제한한다.

### 4.6 캐릭터 사용 밀도 규칙
- 메인 히어로, 브랜드 소개, 프로모션 배너: `full`
- 프로그램, 공지 배너, 섹션 헤더: `partial`
- FAQ, 요금표, 상세 본문: `none` 또는 `micro accent`

### 4.7 금지 규칙
- 패턴 배경 위에 긴 본문을 바로 올리지 않는다.
- 장식용 폰트를 FAQ나 공지 본문에 사용하지 않는다.
- 모든 섹션에 캐릭터를 반복 배치하지 않는다.
- 원본 이미지 안 텍스트를 핵심 CTA나 필수 정보로 간주하지 않는다.

## 5. 화면별 디자인 가이드

### 5.1 메인 페이지
- 히어로는 `docs/image/Otters_Home_water_banner01.jpg`를 우선 참조 자산으로 사용한다.
- 메인 카피는 짧고 강하게 유지하고, 이미지를 가리지 않도록 안전 영역 기준으로 배치한다.
- CTA 두 개의 우선순위가 시각적으로 구분되어야 함
- 유튜브, 미디어, 동물 미리보기는 지나치게 복잡하지 않게 정리
- 팝업 공지와 운영 정보는 CMS 데이터 길이에 따라 유연하게 대응할 수 있어야 함
- 추천 시각 구조: `배경 텍스처 -> 원형 브랜드 배지 -> 라이브 카피 -> CTA 밴드`

### 5.1.a 메인 히어로 직접 사용 규칙
- 원본 이미지는 배경 또는 중앙 브랜드 배지 참조 이미지로 사용할 수 있다.
- 이미지 내 텍스트는 장식용으로만 취급하고, 실제 페이지 제목과 CTA는 별도 HTML 요소로 구현한다.
- 모바일에서는 원형 배지와 대표 캐릭터가 우선 보이도록 중앙 집중 크롭을 적용한다.
- 대비가 낮을 경우 반투명 오버레이 또는 단색 카피 패널을 적용한다.

### 5.2 소개 페이지
- 신뢰 중심의 레이아웃 사용
- 운영자 사진, 철학, 약속 항목은 따뜻하면서 정돈된 구성이 적합
- 원본 배너의 장식 밀도는 줄이고, 캐릭터는 작은 배지형 포인트만 사용한다.

### 5.3 동물 친구들 페이지
- 카드형 그리드가 기본
- 이름과 성격 포인트가 먼저 보이도록 구성
- 사진 비중을 충분히 확보
- 카드 헤더나 이름 라벨에 스티커형 타이포와 부드러운 테두리를 적용할 수 있다.

### 5.4 체험 프로그램 페이지
- `수달과 수영`은 별도 강조 구역으로 분리
- 가격, 조건, 준비물은 빠르게 읽히도록 정보형 카드나 리스트 사용
- 외부 예약 이동임을 사용자가 이해할 수 있어야 함
- CMS에서 수정하는 가격/예약 링크/안내 문구가 들어와도 카드 높이와 버튼 정렬이 과도하게 깨지지 않아야 함
- 상단 CTA 배너는 `docs/image/Otters_Home_yellow01.jpg`의 띠형 구조, 노란 배경, 분홍 포인트를 차용할 수 있다.
- 그러나 정보 카드 본문 배경에는 원본 전체 배너를 직접 사용하지 않는다.

### 5.5 이용 안내 페이지
- 정보 전달이 우선
- 요금표, 운영시간, 위치, FAQ는 시각적으로 명확히 분리
- 모바일에서 정보 탐색이 불편하지 않도록 세로 구조 최적화
- FAQ와 공지성 안내 문구는 길이가 달라도 읽기 흐름이 유지되도록 여백과 줄바꿈 규칙을 확보해야 함
- 헤더 또는 섹션 구분선에만 약한 수면 패턴이나 배지형 장식을 사용한다.

### 5.6 커뮤니티 페이지
- 미디어 섹션은 썸네일 기반 카드형 그리드 사용
- 공지사항은 리스트 중심으로 정리
- 후기와 갤러리는 Phase 2에서 별도 시각 규칙 추가
- 공지 팝업과 상단 배너는 띠형 배너 구조와 파스텔 컬러 대비를 차용할 수 있다.

## 5.7 페이지별 적용 맵
- `/`
  - original asset: `Otters_Home_water_banner01`
  - mascot usage: `full`
  - background: `water texture strong`
  - typography: `display-hero + body-readable`
- `/programs`
  - original asset: `Otters_Home_yellow01` 또는 파생 배너
  - mascot usage: `partial`
  - background: `cream band + accent label`
  - typography: `display-label + body-readable`
- `/info`
  - original asset: `none`
  - mascot usage: `micro accent`
  - background: `clean neutral`
  - typography: `body-readable`
- `/community/notice`
  - original asset: `derived only`
  - mascot usage: `partial`
  - background: `soft banner accent`
  - typography: `display-label + body-readable`

## 6. 반응형 기준
- 데스크톱: 1200px 이상
- 태블릿: 768px 이상 1199px 이하
- 모바일: 767px 이하

핵심 원칙
- 모바일에서 첫 화면 CTA가 빠르게 보여야 함
- 테이블형 정보는 카드형 전환 또는 가로 스크롤 허용
- 영상은 모바일에서 이미지 대체를 우선 검토
- 모바일에서는 캐릭터와 타이틀이 겹치지 않도록 중앙 배지 우선 크롭을 적용한다.
- 원본 배너를 사용할 때는 safe area 안에 브랜드 배지와 캐릭터 얼굴이 남아야 한다.

## 7. 접근성 기준
- WCAG 2.1 AA 수준 대비 확보
- 키보드 탐색 가능
- 포커스 상태 명확화
- 모달, 탭, 아코디언 상태를 보조기기에 전달
- 이미지와 아이콘에 필요한 대체 설명 제공
- 패턴 배경 위 텍스트는 필요 시 오버레이 패널을 사용한다.
- 장식용 원본 이미지는 정보 전달 수단이 아니어야 한다.

## 8. 모션 원칙
- 과한 효과보다 가벼운 진입 애니메이션 사용
- 카드, 버튼, 섹션 등장 효과는 정보 전달을 방해하지 않는 선에서 적용
- 반복 재생 모션은 짧고 부드럽게 유지
- 물결 텍스처는 실제 움직이는 배경보다 정적인 질감 표현을 우선하고, 필요한 경우 매우 약한 shimmer만 허용한다.

## 9. 브랜드 비주얼 토큰 구조
- `themeName`: `Otter Swim Club`
- `moodKeywords`: `playful`, `friendly`, `soft retro`, `watery`, `collectible`
- `textureMotifs`
  - `pool ripple`
  - `sticker edge`
  - `cream band`
  - `round badge`
- `compositionRules`
  - `center badge first`
  - `mascot left-right balance`
  - `headline outside image`
  - `decorative embedded text only`
- `characterRules`
  - `big eyes`
  - `pink cheek`
  - `soft brown body`
  - `white chin and chest`
  - `thick soft outline`
- `dos`
  - `Use round badge shapes for key brand moments`
  - `Keep live HTML text separate from decorative image text`
  - `Use water texture mainly in hero or promo areas`
- `donts`
  - `Do not place long body text on textured backgrounds`
  - `Do not repeat mascot illustrations in every section`
  - `Do not rely on image-embedded labels for critical actions`

## 10. 구현 메모
- 디자인 토큰은 추후 CSS 변수 또는 테마 객체로 관리 가능
- 컬러와 간격 규칙은 공통 컴포넌트에 먼저 반영하는 것이 효율적
- 콘텐츠 품질이 디자인 완성도에 큰 영향을 주므로 이미지 선별이 중요함
- Sanity 기반 운영 정보는 문장 길이와 노출 여부가 자주 바뀌므로, 비어 있는 상태와 긴 텍스트 상태를 모두 고려한 UI가 필요함
- 브랜드 원본 이미지 경로는 고정 정적 자산으로 관리하고, 이벤트성 배너만 추후 CMS 연동 대상으로 확장할 수 있다.
