/* === HAMBURGER === */
const ham = document.getElementById('hamburger');
const nav = document.getElementById('nav');
ham.addEventListener('click', () => {
  nav.classList.toggle('open');
  ham.classList.toggle('active');
});
document.querySelectorAll('.nav__link').forEach(l => {
  l.addEventListener('click', () => {
    nav.classList.remove('open');
    ham.classList.remove('active');
  });
});

/* === ACTIVE NAV ON SCROLL === */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 90) cur = s.id; });
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === cur));
}, { passive: true });

/* === FILTER === */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.cookie-card').forEach(c => {
      const show = f === 'todos' || c.dataset.category === f;
      c.classList.toggle('hidden', !show);
      if (show) { c.style.animation = 'none'; c.offsetHeight; c.style.animation = 'fadeInUp .5s ease both'; }
    });
  });
});

/* === CONTACT TABS === */
document.querySelectorAll('.contact-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.contact-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.contact-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.contact).classList.add('active');
  });
});

/* === EMAIL FORM === */
function handleForm(e) {
  e.preventDefault();
  document.getElementById('emailForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  setTimeout(() => {
    document.getElementById('emailForm').reset();
    document.getElementById('emailForm').style.display = 'block';
    document.getElementById('formSuccess').style.display = 'none';
  }, 4000);
}

/* === SCROLL REVEAL === */
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.style.animation = 'fadeInUp .7s ease both';
      obs.unobserve(en.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.cookie-card, .caixa-promo, .sobre__grid').forEach(el => obs.observe(el));

/* === HEADER SHADOW === */
window.addEventListener('scroll', () => {
  document.querySelector('.header').style.boxShadow = window.scrollY > 20
    ? '0 8px 40px rgba(192,57,43,.18)' : '0 4px 16px rgba(192,57,43,.08)';
}, { passive: true });
