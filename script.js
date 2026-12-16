document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Profile photo: fall back to initials if photo.jpg is missing
const photo = document.querySelector('.ph img');
if (photo) {
  if (photo.complete && !photo.naturalWidth) photo.remove();
  else photo.addEventListener('error', () => photo.remove());
}

// Mobile menu
const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
const setMenu = open => {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));

// Copy email
const copy = document.querySelector('.copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    copy.textContent = 'Copied';
  } catch {
    copy.textContent = 'Select the address above';
  }
  setTimeout(() => (copy.textContent = 'Copy email'), 2000);
});

if (!reduce && 'IntersectionObserver' in window) {
  // Fade sections in as they appear
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll('.case, .job, .node, section .c, details').forEach(el => {
    el.classList.add('reveal');
    reveal.observe(el);
  });

  // Count up the headline numbers
  document.querySelectorAll('.stats b').forEach(el => {
    const [, pre, num, post] = el.textContent.match(/^(\D*)([\d.]+)(.*)$/) || [];
    if (!num) return;
    const places = (num.split('.')[1] || '').length;
    let start;
    const tick = t => {
      start ??= t;
      const p = Math.min((t - start) / 1200, 1);
      el.textContent = pre + (num * p).toFixed(places) + post;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// Highlight the current section in the menu
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.querySelectorAll('a').forEach(a =>
      a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section[id], footer[id]').forEach(s => spy.observe(s));
}
