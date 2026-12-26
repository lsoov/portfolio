// 0. 필요한 요소 가져오기
const root = document.documentElement; // <html> 태그
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealSections = document.querySelectorAll('.reveal');
const form = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');
const projectList = document.querySelector('.project-list');
const filterButtons = document.querySelector('.filter-buttons');

// 기준값 (바꾸면 README에도 적기!)
const SCROLL_TOP_POINT = 300; // 이만큼 내려가면 맨 위로 버튼 등장
const NAV_CHANGE_POINT = 60;  // 이만큼 내려가면 헤더 배경 등장
const GITHUB_USER = 'lsoov';  // 본인 GitHub 아이디

// 1. 햄버거 메뉴
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 2. 부드러운 스크롤
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // 순간이동하는 기본 동작 막기
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    target.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active'); // 모바일 메뉴 닫기
  });
});

// 3. 스크롤에 따라 바뀌는 것들
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  scrollTopBtn.classList.toggle('show', y > SCROLL_TOP_POINT);
  header.classList.toggle('scrolled', y > NAV_CHANGE_POINT);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 4. 다크 모드 (시스템 설정 자동 감지 + 실시간 변경 + 수동 토글)
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
let theme = localStorage.getItem('theme') || (systemDarkQuery.matches ? 'dark' : 'light');

const renderTheme = () => {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

renderTheme(); // 처음 열었을 때 테마 적용

// 페이지가 열린 상태에서 OS(시스템) 다크 모드를 바꿨을 때 실시간 반영
systemDarkQuery.addEventListener('change', (e) => {
  if (!localStorage.getItem('theme')) {
    theme = e.matches ? 'dark' : 'light';
    renderTheme();
  }
});

// 버튼을 직접 눌러서 변경할 때
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});

// 5. 스크롤 애니메이션
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // 한 번 나타나면 감시 끝
    }
  });
}, { threshold: 0.2 });

revealSections.forEach((section) => observer.observe(section));

// 6. 폼 유효성 검사
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rules = {
  name: (value) => (value.trim() === '' ? '이름을 입력해 주세요.' : ''),
  email: (value) => {
    if (value.trim() === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(value)) return '이메일 형식이 맞지 않아요. 예) hello@example.com';
    return '';
  },
  message: (value) => (value.trim() === '' ? '메시지를 입력해 주세요.' : ''),
};

const checkField = (input) => {
  const errorText = rules[input.name](input.value); // 상태 계산
  const group = input.closest('.form-group');
  group.querySelector('.error-message').textContent = errorText; // 화면 업데이트
  group.classList.toggle('invalid', errorText !== '');
  return errorText === '';
};

form.addEventListener('input', (event) => {
  if (rules[event.target.name]) {
    checkField(event.target);
    successMessage.textContent = '';
  }
});

// 보너스: Web3Forms 실제 이메일 전송
const WEB3FORMS_KEY = 'd475ca06-4733-4fba-a2d9-c24948ecfeb9';

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { name, email, message } = form.elements;
  const results = [name, email, message].map(checkField);
  if (!results.every((ok) => ok)) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = '전송 중...';

  const formData = new FormData(form);
  formData.append('access_key', WEB3FORMS_KEY);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (response.ok) {
      successMessage.textContent = `${name.value}님, 메시지가 잘 전송되었어요!`;
      form.reset();
    } else {
      successMessage.textContent = '전송에 실패했어요: ' + data.message;
    }
  } catch (error) {
    console.error(error);
    successMessage.textContent = '네트워크 오류로 전송하지 못했어요.';
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// 7. GitHub 프로젝트 불러오기 (기존 코드 교체)
let projectState = { status: 'loading', repos: [], filter: '전체' };

const setProjectState = (newState) => {
  projectState = { ...projectState, ...newState };
  renderFilterButtons();
  renderProjects();
};
const createCard = ({ name, description, language, html_url }) => `
  <article class="card">
    <h3>${name}</h3>
    <p>${description ?? '아직 설명이 없어요.'}</p>
    <span class="card-lang">${language ?? '기타'}</span>
    <a href="${html_url}" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
  </article>
`;
const renderFilterButtons = () => {
  const { repos, filter } = projectState;
  // 중복 없는 언어 목록 뽑기 ('전체' 포함)
  const languages = ['전체', ...new Set(repos.map((r) => r.language ?? '기타'))];
  filterButtons.innerHTML = languages
    .map(
      (lang) => `
        <button type="button" class="filter-btn ${lang === filter ? 'active' : ''}" data-lang="${lang}">
          ${lang}
        </button>
      `
    )
    .join('');
};

filterButtons.addEventListener('click', (event) => {
  if (event.target.classList.contains('filter-btn')) {
    setProjectState({ filter: event.target.dataset.lang });
  }
});

const renderProjects = () => {
  const { status, repos, filter } = projectState;
  if (status === 'loading') {
    projectList.innerHTML = `
      <div class="status">
        <div class="spinner"></div>
        <p>프로젝트를 불러오는 중이에요...</p>
      </div>
    `;
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn retry-btn">다시 시도</button>
      </div>
    `;
  } else if (status === 'empty') {
    projectList.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  } else {
    // 선택한 언어에 맞는 프로젝트만 filter()로 걸러내기
    const filtered =
      filter === '전체'
        ? repos
        : repos.filter((repo) => (repo.language ?? '기타') === filter);
    projectList.innerHTML = filtered.map(createCard).join('');
  }
};

const fetchProjects = async () => {
  setProjectState({ status: 'loading' });
  try {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    const data = await response.json();
    const repos = data.filter((repo) => !repo.fork); // 포크한 저장소 빼기
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    console.error(error);
    setProjectState({ status: 'error' });
  }
};

projectList.addEventListener('click', (event) => {
  if (event.target.classList.contains('retry-btn')) {
    fetchProjects();
  }
});

fetchProjects();
// 보너스: Hero 타이핑 효과
const heroTitle = document.querySelector('.hero h1');
const typingLines = ['안녕하세요,', '사람의 마음을 읽는 개발자입니다'];
let lineIdx = 0;
let charIdx = 0;

heroTitle.innerHTML = '';

const typeWriter = () => {
  if (lineIdx >= typingLines.length) return;
  const currentLine = typingLines[lineIdx];

  if (charIdx < currentLine.length) {
    heroTitle.innerHTML += currentLine[charIdx];
    charIdx++;
    setTimeout(typeWriter, 80); // 글자 속도 (0.08초)
  } else if (lineIdx < typingLines.length - 1) {
    heroTitle.innerHTML += '<br>';
    lineIdx++;
    charIdx = 0;
    setTimeout(typeWriter, 300); // 줄바꿈 시 잠깐 대기
  }
};

typeWriter();
