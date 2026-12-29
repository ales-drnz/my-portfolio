/* A project opens out of the card it was pressed on: the card grows into the page. Going back to the very spot it was
   opened from, the page closes into the card again. Between any other two pages, the fade of global.css.
   Drawn on the snapshots of the View Transitions API; a browser without it just fades. */
interface Origin {
  /** the page the card is on, where it was scrolled and how large the window was */
  page: string;
  scroll: number;
  window: string;
  rect: { x: number; y: number; w: number; h: number };
  radius: number;
  color: string;
}
const MS = 520;
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
/** by the project's address */
const origins = new Map<string, Origin>();
/** where each page was left */
const leftAt = new Map<string, number>();
const pageOf = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);
const windowNow = () => `${innerWidth}x${innerHeight}`;

let opening: string | undefined;
let keepScroll: number | undefined;
let from = '';
let cameFrom: string | undefined;

/** a cubic from 0 to 1 */
const bezier = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (at(x1, x2, mid) < x) lo = mid;
    else hi = mid;
  }
  return at(y1, y2, (lo + hi) / 2);
};
/** Material's emphasized easing: two cubics that meet at (1/6, 0.4) */
const emphasized = (t: number) => {
  const [mx, my] = [0.166666, 0.4];
  return t < mx
    ? bezier(0.05 / mx, 0, 0.133333 / mx, 0.06 / my)(t / mx) * my
    : bezier((0.208333 - mx) / (1 - mx), (0.82 - my) / (1 - my), (0.25 - mx) / (1 - mx), 1)((t - mx) / (1 - mx)) * (1 - my) + my;
};
const part = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/** the page inside the card's rectangle at 0, filling the window at 1 */
function frames(o: Origin, way: 'open' | 'close'): Keyframe[] {
  const N = 40;
  return Array.from({ length: N + 1 }, (_, i) => {
    const t = i / N;
    const e = way === 'open' ? emphasized(t) : 1 - emphasized(t);
    const to = (a: number, b: number) => a + (b - a) * e;
    const x = to(o.rect.x, 0);
    const y = to(o.rect.y, 0);
    const w = to(o.rect.w, innerWidth);
    const h = to(o.rect.h, innerHeight);
    const s = w / innerWidth;
    return {
      offset: t,
      transformOrigin: '0 0',
      transform: `translate(${x}px, ${y}px) scale(${s})`,
      clipPath: `inset(0px 0px ${Math.max(0, innerHeight - h / s)}px 0px round ${to(o.radius, 0) / s}px)`,
      opacity: way === 'open' ? part(t, 0, 0.12) : 1 - part(t, 0.3, 0.85),
    };
  });
}

document.addEventListener(
  'click',
  (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin) return;
    opening = undefined;
    // "All work" goes back to the very spot of the home page the project was opened from, as Back does, when that is
    // where the visitor came from; otherwise it opens the home page on the project
    if (link.matches('[data-back-home]')) {
      if (cameFrom === pageOf(url.pathname) && history.length > 1) {
        e.preventDefault();
        history.back();
      }
      return;
    }
    if (link.matches('[data-lang-switch]')) keepScroll = scrollY;
    // the name on the home page itself goes to its top
    if (link.matches('[data-home]') && pageOf(url.pathname) === pageOf(location.pathname)) {
      e.preventDefault();
      scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
      return;
    }
    if (!url.pathname.includes('/projects/')) return;
    // what is pressed, unless it is part of a card
    const card = link.closest<HTMLElement>('[data-opens]') ?? link;
    const r = card.getBoundingClientRect();
    const [x, y] = [Math.max(0, r.left), Math.max(0, r.top)];
    const [w, h] = [Math.min(innerWidth, r.right) - x, Math.min(innerHeight, r.bottom) - y];
    if (w < 1 || h < 1) return;
    const css = getComputedStyle(card);
    opening = pageOf(url.pathname);
    origins.set(opening, {
      page: pageOf(location.pathname),
      scroll: scrollY,
      window: windowNow(),
      rect: { x, y, w, h },
      radius: parseFloat(css.borderTopLeftRadius) || 20,
      color: css.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'var(--c-bg)' : css.backgroundColor,
    });
  },
  // ahead of the router's own listener, which leaves a prevented click alone
  { capture: true },
);

document.addEventListener('astro:before-preparation', (e) => {
  from = pageOf(e.from.pathname);
  leftAt.set(from, scrollY);
});

document.addEventListener('astro:before-swap', (e) => {
  const to = pageOf(e.to.pathname);
  const back = origins.get(from);
  const open = opening === to ? origins.get(to) : undefined;
  opening = undefined;
  cameFrom = from;
  const transition = e.viewTransition;
  document.addEventListener(
    'astro:after-swap',
    () => {
      delete root.dataset.vt;
      if (keepScroll !== undefined) scrollTo({ top: keepScroll, behavior: 'instant' });
      keepScroll = undefined;
      if (reduced.matches || !('startViewTransition' in document) || !transition?.ready) return;
      let way: 'open' | 'close';
      let o: Origin;
      if (open && open.window === windowNow()) [way, o] = ['open', open];
      // only onto the very spot the page was opened from
      else if (back && back.page === to && back.window === windowNow() && Math.abs(scrollY - back.scroll) < 2) [way, o] = ['close', back];
      else return;
      root.dataset.vt = way;
      const shade = root.dataset.theme === 'dark' ? 0.4 : 0.2;
      const done = () => {
        if (root.dataset.vt === way) delete root.dataset.vt;
      };
      transition.finished.then(done, done);
      transition.ready.then(
        () => {
          const on = (piece: string, k: Keyframe[], duration = MS) =>
            root.animate(k, { duration, fill: 'both', pseudoElement: `::view-transition-${piece}(root)` });
          if (way === 'open') {
            on('new', frames(o, 'open'));
            on('old', [{ opacity: 1 }, { opacity: 1 - shade, offset: 0.4 }, { opacity: 1 - shade }]);
            root.animate([{ backgroundColor: o.color }, { backgroundColor: 'var(--c-bg)' }], { duration: MS });
          } else {
            on('old', frames(o, 'close'));
            on('new', Array.from({ length: 21 }, (_, i) => ({ opacity: 1 - shade * (1 - emphasized(i / 20)) })));
          }
        },
        () => {},
      );
    },
    { once: true },
  );
});
export {};
