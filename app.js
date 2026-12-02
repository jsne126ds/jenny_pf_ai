'use strict';
const filmDialog = document.getElementById('film-dialog');
const film = document.getElementById('film');
const stillDialog = document.getElementById('still-dialog');
let lastTrigger = null;

function openDialog(dialog, trigger) {
  lastTrigger = trigger;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

// 1화 영상은 YouTube(일부 공개)에 있습니다. data-start(초)가 있으면 그 장면부터 재생합니다.
const FILM_ID = 'e77LeI7JEk8';
document.querySelectorAll('[data-play]').forEach(button => {
  button.addEventListener('click', () => {
    const start = parseInt(button.dataset.start || '0', 10) || 0;
    film.src = `https://www.youtube-nocookie.com/embed/${FILM_ID}?autoplay=1&rel=0&playsinline=1&start=${start}`;
    openDialog(filmDialog, button);
  });
});

document.querySelector('[data-lightbox]').addEventListener('click', event => {
  openDialog(stillDialog, event.currentTarget);
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog === filmDialog) film.src = 'about:blank';
    document.body.style.overflow = '';
    lastTrigger?.focus();
  });
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
const tablist = document.querySelector('[role="tablist"]');
const mobileQuery = window.matchMedia('(max-width: 740px)');
function setOrientation() { tablist.setAttribute('aria-orientation', mobileQuery.matches ? 'horizontal' : 'vertical'); }
setOrientation();
mobileQuery.addEventListener('change', setOrientation);
function activateTab(tab, moveFocus = false) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (moveFocus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    const next = mobileQuery.matches ? 'ArrowRight' : 'ArrowDown';
    const previous = mobileQuery.matches ? 'ArrowLeft' : 'ArrowUp';
    let target;
    if (event.key === next) target = (index + 1) % tabs.length;
    if (event.key === previous) target = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = tabs.length - 1;
    if (target !== undefined) { event.preventDefault(); activateTab(tabs[target], true); }
  });
});

// 상단 로고: 누르면 맨 위로 이동한 뒤 페이지를 새로 불러옵니다.
document.querySelector('[data-reload]')?.addEventListener('click', event => {
  event.preventDefault();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  window.location.replace(window.location.pathname + window.location.search);
});
