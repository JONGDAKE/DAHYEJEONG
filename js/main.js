/* ============================================================ */
/* DAHYE JEONG Portfolio - 메인 자바스크립트 (최종 수정본) */
/* ============================================================ */

const storage = document.getElementById('all-details-storage');
const workContent = document.querySelector('.work-content');
const homeView = document.getElementById('home-view');
const workView = document.getElementById('work-view');

/* ---------- 모든 상태 초기화 ---------- */
function resetDetails() {
  document.querySelectorAll('video,audio').forEach(m => {
    m.pause();
    m.currentTime = 0;
  });
  document.querySelectorAll('iframe').forEach(f => { f.src = f.src; });

  document.querySelectorAll('.project-detail').forEach(detail => {
    detail.classList.remove('active-mobile');
    detail.style.display = 'none';
    if (storage) storage.appendChild(detail);
  });

  document.querySelectorAll('.menu-item, .sub-item').forEach(el => {
    el.classList.remove('active-menu', 'active-sub');
  });

  document.body.style.overflowY = 'auto';
  document.documentElement.style.overflowY = 'auto';
}

/* ---------- 프로젝트 열기 ---------- */
async function openProject(id, element) {
  const target = document.getElementById(id);
  if (!target) return;

  // 비어 있으면 HTML 로드
  if (target.innerHTML.trim() === '') {
    try {
      const res = await fetch(`projects/${id}.html`);
      target.innerHTML = await res.text();
    } catch (e) {
      console.error("파일 로드 실패:", e);
      return;
    }
  }

  const isMobile = window.innerWidth <= 768;
  const isInfoPage = (id === 'about' || id === 'contact');

   /* ===== 모바일 로직: 개별 토글 (인스타 피드 스타일) ===== */
if (isMobile) {
  // 1. 이미 열려있는 항목을 다시 클릭했는지 확인
  if (target.classList.contains('active-mobile')) {
    // 이미 열려있다면 해당 항목만 닫고 함수 종료
    target.classList.remove('active-mobile');
    target.style.display = 'none';
    if (storage) storage.appendChild(target); // 다시 저장소로 이동
    element.classList.remove('active-sub');
    return;
  }

  // [수정 핵심] resetDetails(); 를 여기서 호출하지 않습니다! 
  // 그래야 이전에 열어둔 내용들이 사라지지 않고 유지됩니다.

  // 2. 클릭한 메뉴(element) 바로 뒤에 상세내용 삽입
  element.after(target);
  target.classList.add('active-mobile');
  target.style.display = 'block';
  element.classList.add('active-sub');

  // 3. Works 대메뉴 하이라이트 유지
  if (!isInfoPage) {
    const worksMenu = document.querySelector('.menu-item:first-child');
    if (worksMenu) worksMenu.classList.add('active-menu');
  }

  // 4. 스크롤 강제 이동 코드 제거 (인스타그램처럼 누른 자리 유지)
  // window.scrollTo 관련 코드가 있다면 삭제하거나 주석 처리하세요.
}else {
    // 데스크톱 로직
    resetDetails();
    window.scrollTo(0, 0);
    if (homeView) homeView.style.display = 'none';
    if (workView) workView.classList.add('active');
    target.style.display = 'flex';

    if (workContent) {
      while (workContent.firstChild) storage.appendChild(workContent.firstChild);
      workContent.appendChild(target);
    }

    element.classList.add('active-sub');
    if (!isInfoPage) {
      const worksMenu = document.querySelector('.menu-item:first-child');
      if (worksMenu) worksMenu.classList.add('active-menu');
    }
  }

  if (isInfoPage && element) {
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active-menu'));
    element.classList.add('active-menu');
  }

  setTimeout(() => {
    initImageZoom(target);
  }, 200);
}

/* ---------- Works 하위 메뉴 ---------- */
function toggleWorks(element) {
  const submenu = document.getElementById('works-submenu');
  if (submenu) {
    const isShowing = submenu.classList.toggle('show');
    if (isShowing) {
      element.classList.add('active-menu');
    } else {
      if (workView && !workView.classList.contains('active')) {
        element.classList.remove('active-menu');
      }
    }
  }
}

/* ---------- About / Contact ---------- */
function openInfo(id, element) {
  const submenu = document.getElementById('works-submenu');
  if (submenu) submenu.classList.remove('show');
  openProject(id, element);
}

/* ---------- 홈으로 ---------- */
function goHome() {
  if (homeView) homeView.style.display = 'flex';
  if (workView) workView.classList.remove('active');
  resetDetails();
  window.scrollTo(0, 0);
}

/* ---------- 이미지 줌 ---------- */
function initImageZoom(target) {
  const images = target.querySelectorAll('.photo-item img');
  images.forEach(img => {
    img.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        this.classList.toggle('zoomed');
      }
    });
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}