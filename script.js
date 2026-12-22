document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// One-project-at-a-time horizontal carousel with keyboard and touch support.
const projectTrack = document.getElementById('projectTrack');
if (projectTrack) {
  const slides = Array.from(projectTrack.querySelectorAll('.project-slide'));
  const dots = Array.from(document.querySelectorAll('#sliderDots button'));
  const labels = Array.from(document.querySelectorAll('.slider-labels span'));
  const count = document.getElementById('slideCount');
  const prev = document.getElementById('prevProject');
  const next = document.getElementById('nextProject');
  let current = 0;
  const show = index => {
    current = (index + slides.length) % slides.length;
    projectTrack.style.transform = `translateX(-${current * 100}%)`;
    count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    dots.forEach((dot, i) => dot.classList.toggle('selected', i === current));
    labels.forEach((label, i) => label.classList.toggle('current', i === current));
    prev.classList.toggle('active', current !== 0);
    next.classList.toggle('active', current !== slides.length - 1);
  };
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  labels.forEach((label, i) => label.addEventListener('click', () => show(i)));
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
  let touchStart = null;
  projectTrack.addEventListener('touchstart', e => { touchStart = e.changedTouches[0].clientX; }, {passive:true});
  projectTrack.addEventListener('touchend', e => {
    if (touchStart === null) return;
    const delta = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 45) show(current + (delta < 0 ? 1 : -1));
    touchStart = null;
  }, {passive:true});
  show(0);
}
