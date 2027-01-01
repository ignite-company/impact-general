const nav=document.querySelector('#main-nav'),toggle=document.querySelector('.mobile-toggle');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});
document.querySelectorAll('.drop').forEach(b=>{b.addEventListener('click',()=>{let o=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',o)});b.addEventListener('keydown',e=>{if(e.key==='Escape'){b.parentElement.classList.remove('open');b.setAttribute('aria-expanded','false')}})});
document.querySelectorAll('.estimate-form').forEach(f=>{
  const next=f.querySelector('input[name="_next"]');
  if(next) next.value=location.origin+'/thank-you/';
  f.addEventListener('submit',()=>{const btn=f.querySelector('button[type="submit"]');if(btn){btn.disabled=true;btn.textContent='Submitting…';}f.querySelector('.form-status').textContent='Submitting your request…';});
  window.addEventListener('pageshow',()=>{const btn=f.querySelector('button[type="submit"]');if(btn){btn.disabled=false;btn.textContent='Request free estimate ↗';}f.querySelector('.form-status').textContent='';});
});
const dialog=document.querySelector('#lightbox');document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.dataset.photo;dialog.showModal()}));dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
