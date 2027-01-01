// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// The Windows download and PayPal parts, everywhere but on Android (see index.html)
if (!/Android/i.test(navigator.userAgent)) {
  document.querySelectorAll('[data-not-android]').forEach((el) => { el.hidden = false; });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
