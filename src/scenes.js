// The scroll slideshow behind the Corgea and Wiley sections.
// cuts: where each scene starts, in screens of scrolling; the last number is the end.
// Every [data-from] element gets --t (or data-var) going 0 to 1 over data-for screens. Scenes get --a (in) and --z (out).
import { useEffect, useLayoutEffect, useRef } from 'react';
import { reducedMotion } from './components/index.jsx';

// useLayoutEffect warns while the build renders the page to HTML, where neither hook runs.
export const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const clamp = (v) => Math.min(1, Math.max(0, v));

export function useScenes(cuts, onFrame) {
  const track = useRef(null), stage = useRef(null), pos = useRef(0), seen = useRef(new WeakMap()), frame = useRef(null);
  frame.current = onFrame;

  const paint = (p = pos.current) => {
    const root = stage.current;
    if (!root) return;
    // Only touch what changed since the last frame.
    const set = (el, name, v) => {
      let old = seen.current.get(el); if (!old) seen.current.set(el, old = {});
      if (old[name] !== v) { old[name] = v; el.style.setProperty(name, v); return true; }
    };
    root.querySelectorAll('[data-from]').forEach((el) => set(el, el.dataset.var || '--t', clamp((p - el.dataset.from) / el.dataset.for)));
    [...root.children].forEach((el, k) => {
      const last = k === cuts.length - 2;
      const a = k ? clamp((p - cuts[k] + .1) / .16) : 1, z = last ? 0 : clamp((p - cuts[k + 1] + .16) / .16);
      const moved = [set(el, '--a', a), set(el, '--z', z)];
      if (moved.some(Boolean)) { const on = a * (1 - z); el.toggleAttribute('inert', on < .5); el.style.visibility = on ? '' : 'hidden'; }
    });
    frame.current?.(p);
  };
  useBeforePaint(() => paint());

  useEffect(() => {
    // Reduced motion: the scenes are plain sections, all drawn (see the CSS).
    if (reducedMotion()) {
      pos.current = 99; paint(99);
      [...stage.current.children].forEach((el) => { el.style.setProperty('--z', 0); el.style.visibility = ''; el.removeAttribute('inert'); });
      return;
    }
    let raf = 0;
    const goal = () => { const h = stage.current.clientHeight; return clamp((stage.current.getBoundingClientRect().top - track.current.getBoundingClientRect().top) / (track.current.clientHeight - h)) * cuts.at(-1); };
    const step = () => {
      const gap = goal() - pos.current;
      if (Math.abs(gap) < .001) { raf = 0; return; }
      pos.current += Math.abs(gap) < .004 ? gap : gap * .16;
      paint(pos.current);
      raf = requestAnimationFrame(step);
    };
    const wake = () => { raf ||= requestAnimationFrame(step); };
    wake();
    addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', wake); removeEventListener('resize', wake); };
  }, []);

  return { track, stage, pos, paint };
}
