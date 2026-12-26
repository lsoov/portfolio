# lsoov | 반응형 포트폴리오 웹사이트

산업광고심리학 전공 지식과 코디세이 AI 올인원 과정에서 학습한 개발 경험을 담은 반응형 포트폴리오 웹사이트입니다. 외부 라이브러리 없이 순수 HTML5, CSS3, JavaScript를 활용하여 구현했습니다.

## 배포 주소
- https://lsoov.github.io/portfolio/

## 주요 기능

- **반응형 레이아웃:** 모바일, 태블릿, 데스크톱에 대응하는 Flexbox / Grid 레이아웃 및 햄버거 메뉴
- **다크 모드 / 라이트 모드:** `localStorage`를 활용한 테마 저장 및 `prefers-color-scheme` 기반 시스템 테마 감지
- **인터랙션 & 애니메이션:** Hero 타이핑 효과, `IntersectionObserver` 기반 스크롤 등장 애니메이션, 맨 위로 이동 버튼
- **GitHub API 연동:** `lsoov` 계정의 저장소 데이터를 가져와 프로젝트 카드 자동 생성
- **프로젝트 언어별 필터링:** `filter()`를 활용한 전체 / Python / HTML 등 언어별 프로젝트 분류
- **Contact 폼:** 실시간 입력값 유효성 검사 및 Web3Forms 기반 이메일 전송

## 기술 스택

- **HTML5:** 시맨틱 마크업
- **CSS3:** CSS Variables, Flexbox, Grid, Media Query
- **JavaScript:** ES6+, DOM 조작, Fetch API, Async/Await, IntersectionObserver

## 설계 의도 및 기술적 선택 이유

### 1. 모바일 퍼스트(Mobile-First) 반응형 설계

모바일 화면을 기준으로 기본 레이아웃을 작성한 후, 미디어 쿼리를 활용해 태블릿과 데스크톱 환경으로 확장했습니다.

- `768px` 이상: 태블릿 레이아웃 적용
- `1024px` 이상: 데스크톱 레이아웃 적용
- 작은 화면에서도 핵심 콘텐츠를 쉽게 확인할 수 있도록 구성하고, 화면 크기에 따라 Flexbox와 Grid를 활용해 유연하게 배치했습니다.

### 2. HTML5 시맨틱 태그 활용

단순한 `div` 대신 각 콘텐츠의 의미와 역할에 맞는 시맨틱 태그를 사용했습니다.

- `<header>`: 로고, 테마 토글 및 상단 내비게이션
- `<nav>`: About, Skills, Projects, Contact 이동 메뉴
- `<main>`: 웹사이트의 핵심 콘텐츠 영역
- `<section>`: 주제별 콘텐츠 영역 구분
- `<footer>`: 저작권 및 하단 정보

이를 통해 문서 구조를 명확하게 만들고 웹 접근성, 코드 가독성 및 유지보수성을 높이고자 했습니다.

### 3. 이벤트 처리 방식의 분리

HTML에 인라인 이벤트(`onclick`)를 작성하지 않고 JavaScript의 `addEventListener()`를 사용해 이벤트를 연결했습니다.

- **관심사 분리:** HTML은 구조, JavaScript는 동작을 담당하도록 분리했습니다.
- **유지보수성:** 이벤트 처리 코드를 별도로 관리하여 수정과 확장이 쉽도록 구성했습니다.
- **확장성:** 메뉴, 테마 토글, 프로젝트 필터 등 다양한 사용자 이벤트를 독립적으로 관리할 수 있도록 했습니다.

## 학습 목표 및 핵심 기술

### 1. HTML 시맨틱 태그의 이해
HTML에서 각 태그가 가진 의미와 역할에 맞게 웹사이트 구조를 만들었습니다. 예를 들어 `header`는 상단 영역, `nav`는 메뉴, `main`은 주요 콘텐츠 영역을 나타내며, 이를 통해 코드를 더 쉽게 이해하고 관리할 수 있도록 했습니다.

### 2. CSS Flexbox와 Grid의 차이 및 활용
Flexbox는 요소를 가로 또는 세로 한 방향으로 정렬할 때 사용하고, Grid는 행과 열을 이용해 여러 요소를 배치할 때 사용했습니다. 화면 크기에 따라 적절한 방법을 선택하여 모바일과 데스크톱에서도 보기 편한 레이아웃을 만들었습니다.

### 3. DOM 선택과 이벤트 처리
`querySelector()`를 사용해 HTML에서 원하는 요소를 찾고, `addEventListener()`를 사용해 버튼 클릭이나 메뉴 선택 같은 동작을 연결했습니다. 이를 통해 사용자의 행동에 따라 웹사이트가 반응하도록 만들었습니다.

### 4. JavaScript 주요 문법과 배열 메서드
화살표 함수는 함수를 간단하게 작성할 때, 구조분해 할당은 객체나 배열에서 필요한 값을 쉽게 꺼낼 때 사용했습니다. `map()`은 데이터를 화면에 보여주기 좋은 형태로 바꾸고, `filter()`는 선택한 언어에 맞는 프로젝트만 골라 보여주는 데 활용했습니다.

### 5. Fetch API와 비동기 데이터 처리
`fetch()`와 `async/await`를 사용해 GitHub에서 내 저장소 정보를 가져왔습니다. 데이터를 가져오는 동안에는 로딩 상태를 보여주고, 요청 결과에 따라 프로젝트 목록을 화면에 표시하는 과정을 학습했습니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트
사용자가 버튼을 클릭하면 선택된 값이나 데이터가 변경되고, 변경된 내용에 맞게 화면도 다시 바뀌는 과정을 이해했습니다. 예를 들어 프로젝트 언어 필터를 선택하면 선택한 언어에 맞는 프로젝트만 화면에 표시되도록 구현했습니다.

## 데스크톱/모바일/다크모드 스크린샷
### 데스크톱 스크린샷 
<img width="1920" height="982" alt="스크린샷(7)" src="https://github.com/user-attachments/assets/79186fc5-37c1-42b8-8bab-089836f1df34" />

### 데스크톱 다크모드 스크린샷
<img width="1920" height="955" alt="스크린샷(8)" src="https://github.com/user-attachments/assets/86192845-6dea-4fbc-8f04-b0528ff9d34c" />

### 모바일 스크린샷 
<img width="539" height="1000" alt="e28e960a-4c6b-4a7f-a2db-f423c4597161" src="https://github.com/user-attachments/assets/aac3a318-480e-4b62-a5a6-d935c5a23b74" />

### 모바일 다크모드스키린샷
<img width="461" height="975" alt="0a8b345b-e491-4186-9653-9faadcf65f01" src="https://github.com/user-attachments/assets/803c3f70-634e-4f23-8103-28df616f6bfd" />


