// ======= Navigatsiya =======

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Barcha naviga tsikloanlar tez ko'chirishi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navLinks.classList.remove('active');
  });
});

// ======= Bog`lanish formasi =======

const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();

  // Forma yuborilganda foydalanuvchi "Rahmat!" degan xabar ko'rsatiladi
  alert('Rahmat! Shubhasi bizga kiritilgan xabar bo\'yicha kamida bitta kun ichida qayta bog\'lanamiz.');

  form.reset();
});
