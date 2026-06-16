// 1. ハンバーガーメニューの開閉制御
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('#nav-menu a');
  const header = document.getElementById('main-header'); // 【追加】

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      header.classList.toggle('menu-open'); // 【追加】ヘッダーにもクラスを切り替え
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        header.classList.remove('menu-open'); // 【追加】リンクが押されたら閉じる
      });
    });
  }
});

// 2. スクロール時にヘッダーの背景色を変化させる
window.addEventListener('scroll', () => {
  const header = document.getElementById('main-header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// 3. スクロール連動アニメーション
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll('.scroll-animation');
animatedElements.forEach(el => observer.observe(el));

// 4. コンセプトエリア：スライダー機能
function startSlider() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlideIndex = 0;
  let sliderInterval;

  if (slides.length === 0 || dots.length === 0) return;

  function changeSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlideIndex = index;
  }

  function startTimer() {
    sliderInterval = setInterval(() => {
      let nextIndex = (currentSlideIndex + 1) % slides.length;
      changeSlide(nextIndex);
    }, 4000);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      clearInterval(sliderInterval);
      changeSlide(index);
      startTimer();
    });
  });

  startTimer();
}

// 5. テキストメニュー：タブ切り替え機能
function initMenuTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if (tabButtons.length === 0) return;

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTabId = button.getAttribute('data-tab');
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === targetTabId) {
          content.classList.add('active');
        }
      });
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  startSlider();
  initMenuTabs();
});
