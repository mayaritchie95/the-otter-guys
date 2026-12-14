/* ---- tiny hash router ---- */
function route(){
  let path = location.hash.replace(/^#/, '') || '/';
  if(path === '' ) path = '/';
  const render = PAGES[path] || PAGES['404'];
  const app = document.getElementById('app');
  app.innerHTML = render();
  // active nav state
  document.querySelectorAll('.nav-links a[data-nav]').forEach(a=>{
    a.classList.toggle('active', a.getAttribute('data-nav') === path);
  });
  // close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  // scroll: to anchor within page, or top
  const anchor = location.hash.includes('#', 1) ? null : null;
  window.scrollTo({top:0, behavior:'instant'});
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);

/* mobile menu toggle */
document.getElementById('hamburger').addEventListener('click', ()=>{
  document.getElementById('navLinks').classList.toggle('open');
});

/* FAQ accordion */
function toggleFaq(btn){
  const item = btn.closest('.faq-item');
  item.classList.toggle('open');
}

/* demo form handler */
function otterSubmit(e){
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.textContent = '✓ Thank you — we\'ll be in touch';
  btn.style.background = 'var(--purple-deep)';
  btn.disabled = true;
  return false;
}
