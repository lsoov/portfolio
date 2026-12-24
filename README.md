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