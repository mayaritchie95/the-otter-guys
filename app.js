{
  // Paste the address that should receive service requests (for example the Housecall Pro
  // or form-service endpoint). Until this is set, the form tells visitors to call or email.
  const FORM_ENDPOINT = '';

  const $ = (s, r = document) => r.querySelector(s);

  // Menu
  const menu = $('.menu'), nav = $('#nav');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  const drop = $('.drop'), dropBtn = $('.drop button');
  dropBtn.addEventListener('click', () => dropBtn.setAttribute('aria-expanded', drop.classList.toggle('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { drop.classList.remove('open'); dropBtn.setAttribute('aria-expanded', 'false'); } });

  // Review arrows
  document.querySelectorAll('[data-rail]').forEach(b => b.addEventListener('click', () => $('.rail', b.closest('.rail-w')).scrollBy({ left: b.dataset.rail * 388, behavior: 'smooth' })));

  // Brand lookup
  const key = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  document.querySelectorAll('#brand').forEach(input => {
    const box = $('.answer', input.parentNode), start = box.innerHTML;
    const line = (t, c) => { const p = document.createElement('p'); p.textContent = t; if (c) p.className = c; box.append(p); return p; };
    input.addEventListener('input', () => {
      const q = key(input.value);
      if (q.length < 2) { box.innerHTML = start; return; }
      box.textContent = '';
      const names = b => b[0].split(' / ').map(key);
      const hits = BRANDS.filter(b => names(b).some(n => n.startsWith(q) || (q.length > 2 && (n.includes(q) || q.includes(n)))) ||
        (/^ro(system|filter|membrane)?s?$/.test(q) && b[0].startsWith('Reverse')));
      if (!hits.length) { line('We don’t have that one listed.', 'yes'); line('Call 403-872-6378 and tell us what’s on the label. We’ll let you know whether we can help.'); return; }
      hits.slice(0, 3).forEach(b => { line(b[1], 'yes'); const a = document.createElement('a'); a.href = window.OTTER_LINK ? window.OTTER_LINK(b[2]) : b[2]; a.textContent = b[3]; line('').append(a); });
    });
  });

  // Service request forms
  document.querySelectorAll('[data-request]').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault();
    const status = $('.status', form), btn = $('button', form);
    if (!FORM_ENDPOINT) { status.textContent = 'Online requests aren’t connected yet, so this wasn’t sent. Please call 403-872-6378 or email info@otterguys.ca.'; return; }
    btn.disabled = true;
    try {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset(); status.textContent = 'Request sent. Our office will follow up to confirm your visit.';
    } catch { status.textContent = 'That didn’t go through. Please try again, or call 403-872-6378.'; }
    btn.disabled = false;
  }));
}
