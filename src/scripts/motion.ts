/**
 * Site-wide interaction layer, loaded once by BaseLayout. Built on Motion (motion.dev).
 *
 * What it does:
 *   1. Scroll reveal: elements marked data-reveal fade + rise into place the first time
 *      they scroll into view (see <Reveal>).
 *   2. Card spotlight: interactive cards get a soft glow that follows the mouse.
 *   3. Replay buttons on the styleguide (data-replay="id").
 *
 * Rules it follows (from the ui-ux-pro-max motion guidelines):
 *   - Only `opacity` and `transform` are animated. They run on the GPU and never cause
 *     layout shift, unlike animating height/top/margin.
 *   - Every motion has a cause: scrolling something into view, moving the mouse.
 *   - Visitors with "reduce motion" turned on get the final state immediately. That
 *     decision is made by the inline script in BaseLayout, which sets data-motion on <html>.
 *   - Nothing blocks input: content is clickable while it animates.
 */
// motion/mini drives the browser's built-in animation engine (WAAPI): about a tenth of
// the size of the full build, and it still supports springs and stagger.
import { inView, stagger } from 'motion';
import { animate } from 'motion/mini';

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const root = document.documentElement;
const motionAllowed = () => root.hasAttribute('data-motion');

/**
 * A spring with no bounce settles naturally, as if it has weight, instead of following a
 * fixed curve. visualDuration ≈ how long it LOOKS like it takes (0.5s, the skill's
 * "standard" tier for section reveals).
 */
const SPRING = { type: 'spring', visualDuration: 0.5, bounce: 0 } as const;

/* ---------------------------------------------------------------- 1. Reveal */

function reveal(el: HTMLElement) {
  const targets =
    el.dataset.reveal === 'stagger' ? (Array.from(el.children) as HTMLElement[]) : [el];

  // Mark as revealed first: CSS stops hiding it, and the animation below starts from
  // opacity 0 in the same frame, so there's no flash.
  el.setAttribute('data-revealed', '');
  if (!motionAllowed()) return;

  const startDelay = Number(el.dataset.revealDelay ?? 0);
  animate(
    targets,
    { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0)'] },
    // 50ms between siblings: fast enough to feel like one motion, slow enough to read
    // as a sequence (the skill recommends 30–50ms per item).
    { ...SPRING, delay: stagger(0.05, { startDelay }) },
  );
}

// amount: 0.15 = start once 15% of the element is visible, so it's clearly "arriving".
inView(
  '[data-reveal]',
  (element) => {
    const el = element as HTMLElement;
    if (!el.hasAttribute('data-revealed')) reveal(el);
  },
  { amount: 0.15 },
);

/* --------------------------------------------------------------- 2. Spotlight */

// Only for real mice: on touch screens there's no hover, so the glow would just flash.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

document.addEventListener(
  'pointermove',
  (event) => {
    if (!finePointer.matches) return;
    const card = (event.target as Element | null)?.closest<HTMLElement>('[data-spotlight]');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    // CSS reads these to position the radial gradient (see [data-spotlight] in global.css).
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  },
  { passive: true },
);

/* ------------------------------------------------------------------ 3. Replay */

document.addEventListener('click', (event) => {
  const button = (event.target as Element | null)?.closest<HTMLElement>('[data-replay]');
  const target = button && document.getElementById(button.dataset.replay ?? '');
  if (!target) return;
  target.removeAttribute('data-revealed');
  requestAnimationFrame(() => reveal(target));
});

// Tells the safety timer in BaseLayout that this script loaded (see the comment there).
window.__motionReady = true;
