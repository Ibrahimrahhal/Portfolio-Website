// Pieces both pages use: the main story page and /speaking/.
import { cx } from './index.jsx';
import { useReveal } from '../hooks.js';

/* Reveal: rises its content in once in view. */
export function Reveal({ children, delay = 0, className, as: As = 'div', ...rest }) {
  const [ref, on] = useReveal();
  return (
    <As ref={ref} className={cx('rv', on && 'is-on', className)} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </As>
  );
}

/* ThemeToggle: Night or Paper. Lives in the nav pill. */
export function ThemeToggle({ theme, onToggle }) {
  const night = theme === 'night';
  return (
    <button type="button" className="theme" onClick={onToggle} aria-label={night ? 'Switch to Paper theme' : 'Switch to Night theme'} aria-pressed={night}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <g className="theme__sun">
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <path className="theme__moon" d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
