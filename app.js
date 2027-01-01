const nav=document.querySelector('#main-nav'),toggle=document.querySelector('.mobile-toggle');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)});
document.querySelectorAll('.drop').forEach(b=>{b.addEventListener('click',()=>{let o=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',o)});b.addEventListener('keydown',e=>{if(e.key==='Escape'){b.parentElement.classList.remove('open');b.setAttribute('aria-expanded','false')}})});
document.querySelectorAll('.estimate-form').forEach(f=>{
 const next=f.querySelector('input[name="_next"]');
 if(next) next.value=location.origin+'/thank-you/';
 const btn=f.querySelector('button[type="submit"]'),status=f.querySelector('.form-status');
 const resetButton=()=>{if(btn){btn.disabled=false;btn.textContent='Request free estimate ↗';}};
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(btn.disabled)return;
  btn.disabled=true;btn.textContent='Submitting…';status.textContent='Submitting your request…';
  const data=new FormData(f), controller=new AbortController(), timer=setTimeout(()=>controller.abort(),10000);
  try{
   const response=await fetch('https://formsubmit.co/ajax/impactgeneralconstructioninc@gmail.com',{method:'POST',headers:{Accept:'application/json'},body:data,signal:controller.signal});
   const result=await response.json();
   if(!response.ok||!([true,'true'].includes(result.success))||/activat|confirm/i.test(result.message||''))throw Error('Submission unavailable');
   location.assign(next?.value||location.origin+'/thank-you/');
  }catch{
   resetButton();status.textContent='We could not confirm your submission. Please call ';
   const phone=document.createElement('a');phone.href='tel:8454942399';phone.textContent='(845) 494-2399';status.append(phone, ' or ');
   const email=document.createElement('a');email.textContent='email your request directly';email.href='mailto:impactgeneralconstructioninc@gmail.com?subject='+encodeURIComponent('Impact General Construction estimate request')+'&body='+encodeURIComponent(['Name: '+data.get('name'),'Email: '+data.get('email'),'Phone: '+data.get('phone'),'Service: '+data.get('service'),'Details: '+data.get('message')].join('\n'));
   status.append(email,'. Your form entries have been preserved.');
  }finally{clearTimeout(timer);}
 });
 window.addEventListener('pageshow',()=>{resetButton();status.textContent='';});
});
const dialog=document.querySelector('#lightbox');document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.dataset.photo;dialog.showModal()}));dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
