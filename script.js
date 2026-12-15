// Mobile Navigation Menu
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

// Toggle mobile menu
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute(
    'aria-label',
    isOpen ? '關閉選單' : '開啟選單'
  );
});

// Mobile Dropdown Navigation
document.querySelectorAll('.nav-dropdown > a').forEach(link => {
  link.addEventListener('click', event => {

    if (window.innerWidth <= 800) {
      const parent = link.parentElement;

      if (!parent.classList.contains('expanded')) {
        event.preventDefault();
        parent.classList.add('expanded');
      }
    }

  });
});

// Close Mobile Menu After Clicking a Link
document.querySelectorAll('.primary-nav a').forEach(link => {
  link.addEventListener('click', () => {

    if (
      window.innerWidth <= 800 &&
      !link.parentElement.classList.contains('nav-dropdown')
    ) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }

  });
});

// Back to Top Button
const topButton = document.querySelector('.back-to-top');

// Show button when scrolling
window.addEventListener('scroll', () => {
  topButton.classList.toggle(
    'visible',
    window.scrollY > 500
  );
});

// Scroll smoothly to the top
topButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
