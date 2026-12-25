'use strict';
const filmDialog=document.getElementById('film-dialog');
const film=document.getElementById('film');
const filmTitle=document.getElementById('film-dialog-title');
const filmLink=document.getElementById('film-link');
let lastTrigger=null;
const videos={'fQQ2vje8CuM':'EP.01 · 1화','8JGrbOx4mxY':'EP.00 · 공식 예고편'};
document.querySelectorAll('[data-play]').forEach(button=>{
 button.addEventListener('click',()=>{
   const id=button.dataset.video;
   if(!Object.hasOwn(videos,id))return;
   lastTrigger=button;
   filmTitle.textContent='뜻밖의 우연 · '+videos[id];
   film.title='뜻밖의 우연 '+videos[id];
   filmLink.href='https://youtu.be/'+id;
   film.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&playsinline=1';
   filmDialog.showModal();
   document.body.style.overflow='hidden';
 });
});
filmDialog.querySelector('.close-dialog').addEventListener('click',()=>filmDialog.close());
filmDialog.addEventListener('click',e=>{
 const r=filmDialog.getBoundingClientRect();
 if(e.target===filmDialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))filmDialog.close();
});
filmDialog.addEventListener('close',()=>{
 film.src='about:blank';
 document.body.style.overflow='';
 lastTrigger?.focus();
});
document.querySelector('[data-reload]')?.addEventListener('click',e=>{
 e.preventDefault();
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 window.scrollTo(0,0);
 window.location.replace(window.location.pathname+window.location.search);
});
