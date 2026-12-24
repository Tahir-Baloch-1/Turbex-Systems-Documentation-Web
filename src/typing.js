import { highlight } from './highlight.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Code block screen par aaye to type hona shuru ho. Click se foran poora ho jata hai.
export function typeCode(blocks) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const timers = new Map();
  const watcher = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    watcher.unobserve(target);
    const text = target.dataset.full;
    const step = Math.max(2, Math.ceil(text.length / 160));
    let n = 0;
    const draw = () => {
      const done = n >= text.length;
      target.innerHTML = highlight(text.slice(0, n)) +
        (done ? '' : `<i class="caret"></i><span class="ghost">${esc(text.slice(n))}</span>`);
      if (done) clearInterval(timers.get(target));
    };
    timers.set(target, setInterval(() => { n += step; draw(); }, 24));
    target.onclick = () => { n = text.length; draw(); };
  }), { threshold: 0.2 });
  blocks.forEach(code => {
    code.dataset.full ??= code.textContent;
    code.innerHTML = `<span class="ghost">${esc(code.dataset.full)}</span>`;
    watcher.observe(code);
  });
  return () => { watcher.disconnect(); timers.forEach(clearInterval); };
}
