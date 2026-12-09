(function(){
  const menu=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
  if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));}
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  const form=document.getElementById('demoForm');
  if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());const requests=JSON.parse(localStorage.getItem('dukaanDemoRequests')||'[]');requests.push({...data,createdAt:new Date().toISOString()});localStorage.setItem('dukaanDemoRequests',JSON.stringify(requests));const msg=document.getElementById('formMessage');msg.textContent='Thanks! Your demo request is saved in this browser. Connect a secure form service before using this for real enquiries.';msg.classList.add('success-message');form.reset();});}
})();