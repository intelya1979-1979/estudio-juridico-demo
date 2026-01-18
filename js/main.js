// SCROLL SUAVE
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// SOMBRA HEADER
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  header.style.boxShadow =
    window.scrollY > 50 ? '0 4px 10px rgba(0,0,0,0.3)' : 'none';
});
