// Dynamic greeting and year
(function () {
  const greetingEl = document.getElementById('greeting');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (greetingEl) {
    const hour = new Date().getHours();
    let greet = 'Hello';
    if (hour < 12) greet = 'Good morning';
    else if (hour < 18) greet = 'Good afternoon';
    else greet = 'Good evening';
    greetingEl.textContent = `${greet} — thanks for being here.`;
  }
})();

// Menu toggle (F3)
(function () {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
})();

// Contact form validation (F4)
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const status = document.getElementById('formStatus');

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Name
    if (!name.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      valid = false;
    } else {
      nameError.textContent = '';
    }

    // Email
    if (!email.value.trim()) {
      emailError.textContent = 'Email is required.';
      valid = false;
    } else if (!validateEmail(email.value.trim())) {
      emailError.textContent = 'Please enter a valid email.';
      valid = false;
    } else {
      emailError.textContent = '';
    }

    // Message
    if (!message.value.trim() || message.value.trim().length < 10) {
      messageError.textContent = 'Please write at least 10 characters.';
      valid = false;
    } else {
      messageError.textContent = '';
    }

    if (valid) {
      status.textContent = 'Thanks! Your message has been captured locally for demo purposes.';
      form.reset();
    } else {
      status.textContent = 'Please fix the errors above.';
    }
  });
})();