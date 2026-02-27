/* =============================================
   SCRIPT.JS - Professional Editor Portfolio
   ============================================= */

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursor() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  updateActiveNav();
});

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ── TYPING ANIMATION ──
const roles = [
  'Video Editor Chuyên Nghiệp',
  'Color Grading Artist',
  'Motion Graphics Designer',
  'Content Creator',
  'Post-Production Expert',
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = roles[roleIndex];
  if (!isDeleting) {
    typingEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(type, 2000);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(type, isDeleting ? 50 : 90);
}
setTimeout(type, 500);

// ── PARTICLES ──
const particlesContainer = document.getElementById('particles');
const PARTICLE_COUNT = 25;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  p.classList.add('particle');
  const size = Math.random() * 4 + 2;
  const colors = ['rgba(168,85,247,0.7)', 'rgba(6,182,212,0.6)', 'rgba(168,85,247,0.4)'];
  p.style.cssText = `
    width: ${size}px; height: ${size}px;
    left: ${Math.random() * 100}%;
    background: ${colors[Math.floor(Math.random() * colors.length)]};
    animation-duration: ${Math.random() * 15 + 8}s;
    animation-delay: ${Math.random() * 10}s;
    filter: blur(${Math.random() > 0.5 ? '1px' : '0px'});
  `;
  particlesContainer.appendChild(p);
}

// ── COUNTER ANIMATION ──
const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      counter.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ── AOS (Animate On Scroll) ──
function initAOS() {
  const aosElements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('aos-animate'), delay);

        // Trigger skill bars
        if (entry.target.classList.contains('skills-bars')) animateSkillBars();
        // Trigger counters when hero section in view
      }
    });
  }, { threshold: 0.1 });

  aosElements.forEach(el => observer.observe(el));

  // Counter on hero visible
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) startCounters();
    });
  }, { threshold: 0.5 });
  const stats = document.querySelector('.hero-stats');
  if (stats) heroObserver.observe(stats);
}

// ── SKILL BARS ──
function animateSkillBars() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const width = bar.dataset.width;
    setTimeout(() => bar.style.width = width + '%', 100);
  });
}

// ── PORTFOLIO FILTER ──
// (Initialized after portfolio is built in DOMContentLoaded)
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.portfolio-item').forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'none';
          item.offsetHeight;
          item.style.animation = 'fadeZoomIn .4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// Add keyframe for filter animation
const style = document.createElement('style');
style.textContent = `
@keyframes fadeZoomIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}`;
document.head.appendChild(style);

// ── TESTIMONIAL CAROUSEL ──
const track = document.getElementById('testimonialTrack');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let autoplayTimer;

function goToSlide(index) {
  currentSlide = index;
  const isMobile = window.innerWidth < 768;
  if (!isMobile) {
    const width = track.children[0].offsetWidth + 32;
    track.style.transform = `translateX(-${index * width}px)`;
  } else {
    track.style.transform = `translateY(-${index * (track.children[0].offsetHeight + 32)}px)`;
  }
  dots.forEach(d => d.classList.remove('active'));
  dots[index]?.classList.add('active');
}

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(autoplayTimer);
    goToSlide(parseInt(dot.dataset.index));
    startAutoplay();
  });
});

function startAutoplay() {
  autoplayTimer = setInterval(() => {
    goToSlide((currentSlide + 1) % dots.length);
  }, 4000);
}
startAutoplay();

// ── CONTACT FORM ──
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.classList.add('loading');
  btn.style.opacity = '.7';
  btn.style.pointerEvents = 'none';
  setTimeout(() => {
    form.style.display = 'none';
    formSuccess.style.display = 'flex';
  }, 1500);
});

// ── HÀM TRÍCH XUẤT FILE_ID TỪ LINK GOOGLE DRIVE ──
function extractDriveId(input) {
  if (!input || input.trim() === '') return null;
  const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return match[1];
  if (/^[a-zA-Z0-9_-]{10,}$/.test(input.trim())) return input.trim();
  return null;
}

// ── TỰ ĐỘNG TẠO PORTFOLIO TỪ portfolio-data.js ──
const BG_COLORS = [
  'linear-gradient(135deg, #1e1040, #2d1b69)',
  'linear-gradient(135deg, #042f2e, #0e7490)',
  'linear-gradient(135deg, #1a1a2e, #16213e)',
  'linear-gradient(135deg, #2d1b69, #4c1d95)',
  'linear-gradient(135deg, #0c4a6e, #075985)',
  'linear-gradient(135deg, #1a1a2e, #312e81)',
];

function buildPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid || typeof PORTFOLIO_ITEMS === 'undefined') return;

  grid.innerHTML = '';

  PORTFOLIO_ITEMS.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'portfolio-item' + (item.large ? ' large' : '');
    div.dataset.category = item.category;
    div.dataset.aos = 'zoom-in';

    const thumbId = extractDriveId(item.thumbnail);
    const bgColor = BG_COLORS[i % BG_COLORS.length];

    // Build thumbnail: Drive image or gradient placeholder
    let thumbContent;
    if (thumbId) {
      thumbContent = `<img class="portfolio-drive-img" src="https://drive.google.com/thumbnail?id=${thumbId}&sz=w800"
        onerror="this.src='https://lh3.googleusercontent.com/d/${thumbId}=w800'"
        alt="${item.title}" loading="lazy" />`;
    } else {
      thumbContent = `<div class="portfolio-placeholder" style="background:${bgColor}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="m10 8 6 4-6 4V8z"/></svg>
      </div>`;
    }

    div.innerHTML = `
      <div class="portfolio-thumb">
        ${thumbContent}
        <div class="portfolio-overlay">
          <div class="portfolio-info">
            <span class="portfolio-tag">${item.tag}</span>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
          </div>
          <button class="portfolio-play" aria-label="Play video">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
      </div>`;

    // Click → open video
    const videoLink = item.video;
    div.addEventListener('click', () => openVideoLightbox(videoLink));
    div.querySelector('.portfolio-play').addEventListener('click', (e) => {
      e.stopPropagation();
      openVideoLightbox(videoLink);
    });

    grid.appendChild(div);
  });
}

// ── VIDEO LIGHTBOX ──
const lightbox = document.getElementById('videoLightbox');
const lightboxIframe = document.getElementById('lightboxIframe');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');

function openVideoLightbox(input) {
  const fileId = extractDriveId(input);
  if (!fileId) {
    alert('Chưa có link video!\nHãy mở file portfolio-data.js và dán link Google Drive vào dòng video.');
    return;
  }
  lightboxIframe.src = `https://drive.google.com/file/d/${fileId}/preview`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideoLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxIframe.src = ''; }, 300);
}

lightboxClose.addEventListener('click', closeVideoLightbox);
lightboxBackdrop.addEventListener('click', closeVideoLightbox);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeVideoLightbox();
});

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  buildPortfolio();   // Tạo portfolio từ portfolio-data.js
  initPortfolioFilter();
  initAOS();
  startCounters();

  hamburger.addEventListener('click', () => {
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
});

window.addEventListener('load', initAOS);
