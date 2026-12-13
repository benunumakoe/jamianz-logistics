document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const form = document.querySelector('.quote-form');
if (form) {
  form.addEventListener('submit', () => {
    form.querySelector('button').textContent = 'Sending…';
  });
}
