/**
 * H. Moniksha - Personal Developer Portfolio Script
 * Clean, lightweight, modular vanilla JavaScript (zero external dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize core features
  initThemeToggle();
  initMobileNav();
  initActiveNavLinkObserver();
  initScrollReveal();
  initCopyEmail();
  initContactForm();
  initImageFallback();
});

/**
 * 1. Theme Toggle (Light / Dark Mode)
 * Syncs with localStorage and system OS preference
 */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggle');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', initialTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
  });

  // Listen for OS level changes if user has not explicitly chosen
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  });
}

/**
 * 2. Mobile Navigation Drawer
 */
function initMobileNav() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileMenuBtn || !navMenu) return;

  function toggleMenu(isOpen) {
    const shouldOpen = isOpen !== undefined ? isOpen : !navMenu.classList.contains('is-open');
    navMenu.classList.toggle('is-open', shouldOpen);
    mobileMenuBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  mobileMenuBtn.addEventListener('click', () => {
    toggleMenu();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('is-open') &&
      !navMenu.contains(e.target) &&
      !mobileMenuBtn.contains(e.target)
    ) {
      toggleMenu(false);
    }
  });
}

/**
 * 3. Active Nav Link on Scroll (IntersectionObserver)
 */
function initActiveNavLinkObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -65% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * 4. Scroll Reveal Animations
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 5. Toast Notification System
 */
function showToast(message, duration = 3000) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 250);
  }, duration);
}

/**
 * 6. Copy Email to Clipboard
 */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailLink = document.getElementById('emailLink');

  if (!copyBtn || !emailLink) return;

  const emailAddress = emailLink.textContent.trim();

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = emailAddress;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      showToast(`Copied ${emailAddress} to clipboard!`);
    } catch (err) {
      console.error('Failed to copy email:', err);
      showToast('Could not copy email automatically');
    }
  });
}

/**
 * 7. Direct Message Form (Generates pre-filled mailto)
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName')?.value || '';
    const email = document.getElementById('senderEmail')?.value || '';
    const subject = document.getElementById('senderSubject')?.value || 'Portfolio Inquiry';
    const message = document.getElementById('senderMessage')?.value || '';

    const recipient = 'monikshahari22@gmail.com';
    const emailBody = encodeURIComponent(
      `Hello Moniksha,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );
    const emailSubject = encodeURIComponent(subject);

    showToast('Opening your email client...');
    setTimeout(() => {
      window.location.href = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
    }, 400);
  });
}

/**
 * 8. Profile Image Graceful Fallback
 */
function initImageFallback() {
  const profileImg = document.getElementById('profileImage');
  if (!profileImg) return;

  profileImg.addEventListener('error', () => {
    profileImg.style.opacity = '0';
  });
}
