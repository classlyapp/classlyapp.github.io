// Classly 2026 Interactive Website Logic
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // Close when clicking any nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // 2. Interactive Phone Showcase Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const phoneImg = document.getElementById('phone-screen-img');

  const screenshots = {
    schedule: 'assets/screenshots/01_schedule.png',
    tasks: 'assets/screenshots/02_tasks.png',
    pomodoro: 'assets/screenshots/03_pomodoro.png',
    weekly: 'assets/screenshots/04_weekly.png',
    appearance: 'assets/screenshots/05_appearance.png'
  };

  let autoRotateInterval = null;
  let activeIndex = 0;
  const tabKeys = Object.keys(screenshots);

  function setActiveTab(key, manual = false) {
    if (!screenshots[key] || !phoneImg) return;

    // Update active class on tab buttons
    tabBtns.forEach(btn => {
      if (btn.dataset.tab === key) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Smooth image transition
    phoneImg.style.opacity = '0.3';
    setTimeout(() => {
      phoneImg.src = screenshots[key];
      phoneImg.style.opacity = '1';
    }, 150);

    if (manual && autoRotateInterval) {
      clearInterval(autoRotateInterval);
    }
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabKey = btn.dataset.tab;
      setActiveTab(tabKey, true);
    });
  });

  // Auto rotate tabs every 5 seconds if not clicked
  autoRotateInterval = setInterval(() => {
    activeIndex = (activeIndex + 1) % tabKeys.length;
    setActiveTab(tabKeys[activeIndex], false);
  }, 5000);

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close other items
        faqItems.forEach(otherItem => otherItem.classList.remove('open'));

        // Toggle clicked item
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // 4. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
