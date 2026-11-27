// Classly Website Interactive JS Logic - classlyapp.github.io

document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll background effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isFlex = navLinks.style.display === 'flex';
      navLinks.style.display = isFlex ? 'none' : 'flex';
      if (!isFlex) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10, 10, 12, 0.95)';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
      }
    });
  }

  // Interactive Pomodoro Timer Widget Demo
  let timerInterval = null;
  let secondsLeft = 25 * 60;
  let isRunning = false;

  const timerClock = document.getElementById('demo-timer-clock');
  const btnStart = document.getElementById('demo-btn-start');
  const btnReset = document.getElementById('demo-btn-reset');

  function updateDisplay() {
    if (!timerClock) return;
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    timerClock.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  if (btnStart) {
    btnStart.addEventListener('click', () => {
      if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        btnStart.textContent = 'Başlat';
        btnStart.style.background = 'var(--accent-gradient)';
      } else {
        isRunning = true;
        btnStart.textContent = 'Durdur';
        btnStart.style.background = '#EC4899';
        timerInterval = setInterval(() => {
          if (secondsLeft > 0) {
            secondsLeft--;
            updateDisplay();
          } else {
            clearInterval(timerInterval);
            isRunning = false;
            btnStart.textContent = 'Başlat';
            alert('Pomodoro seansı tamamlandı! Harika iş!');
          }
        }, 1000);
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      clearInterval(timerInterval);
      isRunning = false;
      secondsLeft = 25 * 60;
      updateDisplay();
      if (btnStart) {
        btnStart.textContent = 'Başlat';
        btnStart.style.background = 'var(--accent-gradient)';
      }
    });
  }

  // FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all other items
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // Dynamic Year in Footer
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
