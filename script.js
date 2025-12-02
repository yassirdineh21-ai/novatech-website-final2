
// script.js - small interactions for NovaTech site
document.addEventListener('DOMContentLoaded', ()=>{
  // simple slide show (if present)
  const slides = document.querySelectorAll('.slide');
  if(slides.length){
    let i=0;
    slides.forEach((s,idx)=> s.style.display = idx===0 ? 'block' : 'none');
    setInterval(()=>{ slides[i].style.display='none'; i=(i+1)%slides.length; slides[i].style.display='block'; }, 4500);
  }

  // basic form validation hook (demo only)
  const form = document.getElementById('contactForm');
  if(form) form.addEventListener('submit', (e)=>{
    const name = form.querySelector('[name=name]').value.trim();
    const email = form.querySelector('[name=email]').value.trim();
    if(!name || !email){ e.preventDefault(); alert('Please provide name and email. (Form is demo-only)'); }
  });

  // mobile nav toggle
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if(toggle && nav) toggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });
});
