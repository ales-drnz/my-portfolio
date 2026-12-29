/* What opens the first time it is seen, once its top is past a share of the window (data-opens-at): .is-waiting until
   then, .is-opening from there on. Without script, or with reduced motion, it is open from the start. */
let watching: IntersectionObserver[] = [];
document.addEventListener('astro:page-load', () => {
  watching.forEach((w) => w.disconnect());
  watching = [];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const el of document.querySelectorAll<HTMLElement>('[data-opens-at]')) {
    const line = Number(el.dataset.opensAt);
    if (el.getBoundingClientRect().top <= innerHeight * line) continue;
    el.classList.add('is-waiting');
    const watch = new IntersectionObserver(
      ([e]) => {
        // jumped past, it counts as seen
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        el.classList.replace('is-waiting', 'is-opening');
        watch.disconnect();
      },
      { rootMargin: `0px 0px ${(line - 1) * 100}% 0px` },
    );
    watch.observe(el);
    watching.push(watch);
  }
});
export {};
