const DRIVE_LINK = ''; // Apna Google Drive portfolio link yahan quotes mein paste karein

const $ = s => document.querySelectorAll(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (DRIVE_LINK) Object.assign(document.querySelector('.drive'), { href: DRIVE_LINK, target: '_blank', rel: 'noopener' });

const ticker = document.getElementById('ticker');
ticker.textContent = ticker.textContent.repeat(6);

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.15 });
$('.reveal').forEach(el => io.observe(el));

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById('progress').style.transform = `scaleX(${scrollY / max})`;
}, { passive: true });

$('.filters button').forEach(b => b.onclick = () => {
  $('.filters button').forEach(x => x.classList.toggle('on', x === b));
  $('.shot').forEach(c => {
    const show = b.dataset.f === 'all' || c.dataset.c.includes(b.dataset.f);
    c.classList.toggle('hide', !show);
    if (show && !calm) c.animate([{ opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1 }], 350);
  });
});

if (!calm) {
  const start = Date.now(), tc = document.getElementById('tc');
  const two = n => String(Math.floor(n)).padStart(2, '0');
  setInterval(() => {
    const t = (Date.now() - start) / 1000;
    tc.textContent = [t / 3600, (t / 60) % 60, t % 60, (t % 1) * 24].map(two).join(':');
  }, 42);
}

if (!calm && matchMedia('(pointer: fine)').matches) {
  const ring = document.getElementById('focus'), head = document.querySelector('header');
  addEventListener('mousemove', e => {
    ring.style.opacity = 1;
    ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    ring.classList.toggle('hot', !!e.target.closest('a, button, .shot'));
    head.style.setProperty('--x', e.clientX + 'px');
    head.style.setProperty('--y', e.clientY + scrollY + 'px');
  });
  $('.shot').forEach(c => {
    c.onmousemove = e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    };
    c.onmouseleave = () => c.style.transform = '';
  });
}
