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

## 데스크톱/모바일/다크모드 스크린샷
### 데스크톱 스크린샷 
<img width="1920" height="982" alt="스크린샷(7)" src="https://github.com/user-attachments/assets/79186fc5-37c1-42b8-8bab-089836f1df34" />

### 데스크톱 다크모드 스크린샷
<img width="1920" height="955" alt="스크린샷(8)" src="https://github.com/user-attachments/assets/86192845-6dea-4fbc-8f04-b0528ff9d34c" />

### 모바일 스크린샷 
<img width="539" height="1000" alt="e28e960a-4c6b-4a7f-a2db-f423c4597161" src="https://github.com/user-attachments/assets/aac3a318-480e-4b62-a5a6-d935c5a23b74" />

### 모바일 다크모드스키린샷
<img width="461" height="975" alt="0a8b345b-e491-4186-9653-9faadcf65f01" src="https://github.com/user-attachments/assets/803c3f70-634e-4f23-8103-28df616f6bfd" />


