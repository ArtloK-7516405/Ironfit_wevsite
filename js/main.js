const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#main-nav');
const dropdown = document.querySelector('.directions-dropdown');
const directionToggle = dropdown.querySelector('.directions-toggle');
const directionMenu = document.querySelector('#directions-menu');
function setDirections(open) {
  directionMenu.hidden = !open;
  directionToggle.setAttribute('aria-expanded', String(open));
}
directionToggle.addEventListener('click', () => setDirections(directionMenu.hidden));
document.addEventListener('click', event => {
  if (!dropdown.contains(event.target)) setDirections(false);
});
function setMenu(open) {
  if (!open) setDirections(false);
  menu.classList.toggle('is-open', open);
  nav.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

const tabs = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('.panel')];
function selectTab(index) {
  tabs.forEach((tab, i) => {
    tab.classList.toggle('is-active', i === index);
    tab.setAttribute('aria-pressed', String(i === index));
    panels[i].hidden = i !== index;
  });
}
tabs.forEach((tab, i) => tab.addEventListener('click', () => selectTab(i)));
selectTab(0);
directionMenu.querySelectorAll('[data-direction]').forEach(link => {
  link.addEventListener('click', () => {
    selectTab(Number(link.dataset.direction));
  });
});

const track = document.querySelector('.track');
const slides = [...track.children];
const dots = [...document.querySelectorAll('[data-slide]')];
let current = 0;
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100 / slides.length}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === current);
    dot.setAttribute('aria-pressed', String(i === current));
    slides[i].setAttribute('aria-hidden', String(i !== current));
  });
}
document.querySelector('.prev button').addEventListener('click', () => showSlide(current - 1));
document.querySelector('.next button').addEventListener('click', () => showSlide(current + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
showSlide(0);

document.querySelectorAll('.faq-question').forEach((button, i) => {
  const answer = button.nextElementSibling;
  answer.id = `faq-answer-${i}`;
  button.setAttribute('aria-controls', answer.id);
  answer.hidden = i !== 0;
  button.setAttribute('aria-expanded', String(!answer.hidden));
  button.addEventListener('click', () => {
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', String(!answer.hidden));
  });
});

const overlay = document.querySelector('.overlay');
let opener;
function closeModal() {
  overlay.hidden = true;
  document.documentElement.classList.remove('modal-open');
  opener?.focus();
}
document.querySelectorAll('[data-modal-open]').forEach(button => button.addEventListener('click', () => {
  opener = button;
  setMenu(false);
  overlay.hidden = false;
  document.documentElement.classList.add('modal-open');
  overlay.querySelector('input').focus();
}));
overlay.querySelector('[data-modal-close]').addEventListener('click', closeModal);
overlay.addEventListener('click', event => { if (event.target === overlay) closeModal(); });

overlay.querySelector('[data-modal-submit]').addEventListener('click', () => {
  alert('Демонстрационная форма: заявка не отправлена.');
  closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!overlay.hidden) closeModal();
    else if (!directionMenu.hidden) { setDirections(false); directionToggle.focus(); }
    else if (nav.classList.contains('is-open')) { setMenu(false); menu.focus(); }
  }
  if (event.key === 'Tab' && !overlay.hidden) {
    const items = [...overlay.querySelectorAll('button, input')];
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

const cookie = document.querySelector('.cookie');
document.querySelectorAll('[data-cookie-close]').forEach(button => button.addEventListener('click', () => { cookie.hidden = true; }));
