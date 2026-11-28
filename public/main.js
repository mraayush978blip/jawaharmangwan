// mobile menu
const menuBtn = document.querySelector('.menu-btn');
const links = document.querySelector('.links');
if (menuBtn) {
  menuBtn.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// scroll reveal + counters
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

function countUp(el) {
  const end = +el.dataset.count, suffix = el.dataset.suffix || '';
  const t0 = performance.now(), dur = 1400;
  const step = t => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// tabs
document.querySelectorAll('.tabs button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', 'false'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// lightbox (any figure with data-full inside [data-lightbox])
const items = [...document.querySelectorAll('[data-lightbox] figure')];
if (items.length) {
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="x" aria-label="बंद करें">✕</button><button class="p" aria-label="पिछला">‹</button><img alt=""><button class="n" aria-label="अगला">›</button>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  let i = 0;
  const show = n => { i = (n + items.length) % items.length; const el = items[i]; img.src = el.dataset.full || el.querySelector('img').src; img.alt = el.querySelector('img').alt; };
  items.forEach((f, n) => f.addEventListener('click', () => { show(n); lb.classList.add('open'); }));
  lb.querySelector('.x').onclick = () => lb.classList.remove('open');
  lb.querySelector('.p').onclick = e => { e.stopPropagation(); show(i - 1); };
  lb.querySelector('.n').onclick = e => { e.stopPropagation(); show(i + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open');
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// countdown
document.querySelectorAll('[data-countdown]').forEach(el => {
  const target = new Date(el.dataset.countdown).getTime();
  const end = target + 5 * 3600 * 1000;
  const set = (sel, v) => { el.querySelector(sel).textContent = String(v).padStart(2, '0'); };
  const tick = () => {
    const now = Date.now(), diff = target - now;
    if (diff <= 0) {
      clearInterval(timer);
      if (now < end) { el.className = 'cd live'; el.textContent = 'कार्यक्रम आज — अभी जारी है'; }
      else el.remove();
      return;
    }
    set('[data-d]', Math.floor(diff / 864e5));
    set('[data-h]', Math.floor(diff / 36e5) % 24);
    set('[data-m]', Math.floor(diff / 6e4) % 60);
    set('[data-s]', Math.floor(diff / 1e3) % 60);
  };
  const timer = setInterval(tick, 1000);
  tick();
});

// youtube click-to-load
document.querySelectorAll('.yt-facade').forEach(btn => btn.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.id + '?autoplay=1&rel=0';
  f.title = 'YouTube video';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  f.allowFullscreen = true;
  btn.replaceWith(f);
}));
