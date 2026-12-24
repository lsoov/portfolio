# lsoov | 반응형 포트폴리오 웹사이트

산업광고심리학 전공 지식과 코디세이 AI 올인원 과정의 개발 학습 경험을 담은 반응형 포트폴리오 웹사이트입니다.
외부 라이브러리 없이 순수 HTML, CSS, JavaScript만으로 구현했습니다.

## 배포 주소
- https://lsoov.github.io/portfolio/

## 주요 기능
- **반응형 레이아웃:** 모바일, 태블릿, 데스크톱 환경에 맞춘 Flexbox / Grid 레이아웃 및 햄버거 메뉴
- **다크 모드 / 라이트 모드:** `localStorage` 테마 저장 및 시스템 다크 모드(`prefers-color-scheme`) 자동 감지
- **인터랙션 & 애니메이션:** Hero 섹션 타이핑 효과, 스크롤 등장 애니메이션(`IntersectionObserver`), 맨 위로 이동 버튼
- **GitHub API 연동:** `lsoov` 계정의 저장소 데이터를 실시간으로 불러와 프로젝트 카드 렌더링
- **프로젝트 언어별 필터링:** `array.filter()`를 활용한 언어별(`전체` / `Python` / `HTML` 등) 동적 필터링
- **Contact 폼:** 실시간 유효성 검사 및 Web3Forms 기반 실제 이메일 전송 연동

## 기술 스택
- HTML5 (시맨틱 마크업)
- CSS3 (CSS Variables, Flexbox, Grid, Media Query)
- JavaScript (ES6+, Fetch API, IntersectionObserver)

## 설계 의도 및 기술적 선택 이유

### 1. 모바일 퍼스트(Mobile-First) 반응형 설계
기본 스타일을 모바일 화면 기준으로 작성한 뒤, `@media (min-width: 768px)`(태블릿)과 `@media (min-width: 1024px)`(데스크톱) 미디어 쿼리로 레이아웃을 확장했습니다.
- **성능 및 효율성:** 모바일 환경에서 불필요한 데스크톱용 CSS를 덮어쓰지 않아 렌더링 부담을 줄이고, CSS 코드가 간결해집니다.
- **콘텐츠 우선순위:** 좁은 화면에 맞춰 핵심 정보(소개, 프로젝트, 연락처)를 먼저 배치함으로써 모든 기기에서 정보 전달력이 높아집니다.
- **점진적 향상:** 작은 화면의 안정적인 레이아웃을 기반으로 큰 화면에서는 다단 그리드 등 여유로운 구조를 자연스럽게 덧붙일 수 있습니다.

### 2. 시맨틱 태그 선택 기준 및 역할
단순히 `div`로 구역을 나누지 않고, 각 영역의 의미와 역할에 맞는 HTML5 시맨틱 태그를 사용했습니다.
- `<header>`: 로고, 다크 모드 토글, 내비게이션을 포함하는 상단 영역으로, 모든 페이지의 공통 진입점 역할을 합니다.
- `<nav>`: 주요 섹션(About, Skills, Projects, Contact)으로 이동하는 링크 묶음을 명확히 구분하기 위해 사용했습니다.
- `<main>`: 문서의 핵심 본문 영역임을 나타내어 스크린 리더 등 보조기기가 본문으로 바로 건너뛸 수 있게 했습니다.
- `<section>`: Hero, About, Skills, Projects, Contact 등 독립적인 주제를 가진 콘텐츠 블록을 의미 단위로 구분하기 위해 배치했습니다.
- `<footer>`: 저작권 정보 등 페이지 하단의 부가 정보를 담는 마무리 영역으로 사용했습니다.
- **기대 효과:** 웹 접근성(스크린 리더 탐색), 검색엔진 최적화(SEO), 그리고 코드 가독성과 유지보수성을 높입니다.

### 3. 이벤트 바인딩 방식 (`addEventListener`) 선택 이유
HTML에 인라인 이벤트(`onclick="..."`)를 작성하지 않고, `js/main.js`에서 `addEventListener`를 사용해 이벤트를 바인딩했습니다.
- **관심사 분리:** HTML(구조)과 JavaScript(동작)를 분리하여 코드가 깔끔해지고 수정·유지보수가 쉬워집니다.
- **다중 핸들러 지원:** 인라인 방식이나 `onclick` 프로퍼티는 하나의 이벤트에 하나의 함수만 연결할 수 있지만, `addEventListener`는 필요 시 여러 리스너를 안전하게 추가할 수 있습니다.
- **확장성 및 관리:** 햄버거 메뉴(`hamburger`)나 테마 토글처럼 단일 요소의 동작은 직접 바인딩해 직관적으로 관리하고, 동적으로 생성되는 요소(예: 언어별 필터 버튼 등)로 확장할 때에도 유연하게 대응할 수 있습니다.

## 데스크톱/모바일/다크모드 스크린샷
### 데스크톱 스크린샷 
<img width="1920" height="982" alt="스크린샷(7)" src="https://github.com/user-attachments/assets/79186fc5-37c1-42b8-8bab-089836f1df34" />

### 데스크톱 다크모드 스크린샷
<img width="1920" height="955" alt="스크린샷(8)" src="https://github.com/user-attachments/assets/86192845-6dea-4fbc-8f04-b0528ff9d34c" />

### 모바일 스크린샷 
<img width="539" height="1000" alt="e28e960a-4c6b-4a7f-a2db-f423c4597161" src="https://github.com/user-attachments/assets/aac3a318-480e-4b62-a5a6-d935c5a23b74" />

### 모바일 다크모드스키린샷
<img width="461" height="975" alt="0a8b345b-e491-4186-9653-9faadcf65f01" src="https://github.com/user-attachments/assets/803c3f70-634e-4f23-8103-28df616f6bfd" />


