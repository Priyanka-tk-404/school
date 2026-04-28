/* =====================================================
   Amala Matric Hr. Sec. School — Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* 1. Back to Top */
  const backToTopBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('show', window.scrollY > 300);
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 2. Scroll Reveal */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  /* 3. Active Nav on Scroll — only mark direct page links, never dropdown toggles */
  const sections = document.querySelectorAll('section[id], footer[id]');
  // Only select nav links that are NOT dropdown toggles
  const navLinks = document.querySelectorAll('.main-nav .nav-item:not(.dropdown) .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });

  /* 4. Navbar Shadow */
  const nav = document.querySelector('.main-nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 4px 20px rgba(0,0,0,0.12)'
      : '0 2px 12px rgba(0,0,0,0.10)';
  });

  /* 5. Counter Animation */
  function animateCounters() {
    document.querySelectorAll('.stat-value').forEach(el => {
      const text   = el.textContent;
      const num    = parseInt(text.replace(/\D/g, ''));
      const suffix = text.replace(/[0-9]/g, '');
      let start    = 0;
      const step   = Math.ceil(num / 60);
      const timer  = setInterval(() => {
        start += step;
        if (start >= num) { start = num; clearInterval(timer); }
        el.innerHTML = start + '<span>' + suffix.trim() + '</span>';
      }, 25);
    });
  }
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statsObserver.disconnect(); } });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  /* 6. Hero Carousel Keyboard Navigation */
  const heroCarousel = document.getElementById('heroCarousel');
  if (heroCarousel) {
    document.addEventListener('keydown', (e) => {
      const carousel = bootstrap.Carousel.getInstance(heroCarousel);
      if (!carousel) return;
      if (e.key === 'ArrowLeft')  carousel.prev();
      if (e.key === 'ArrowRight') carousel.next();
    });
  }

});
