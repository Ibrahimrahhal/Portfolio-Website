import { useEffect } from 'react';
import { Nav } from './components/index.jsx';
import { useActiveSection, useScrolledPast, useTheme } from './hooks.js';
import { nav } from './content.js';
import { ThemeToggle } from './components/shared.jsx';
import { Code, Contact, Hero, Notes, Photos, Shift, Ventures } from './sections.jsx';
import { Now } from './corgea.jsx';
import { Wiley } from './wiley.jsx';

const ids = ['top', ...nav.filter((n) => n.href.startsWith('#')).map((n) => n.href.slice(1))];

export default function App() {
  const active = useActiveSection(ids);
  const floating = useScrolledPast(320);
  const [theme, toggleTheme] = useTheme();
  useEffect(() => {
    // Dev aid: /?shot=before jumps straight to a section so headless captures can frame it.
    const id = new URLSearchParams(location.search).get('shot');
    const el = id && document.getElementById(id);
    if (el) { document.documentElement.style.scrollBehavior = 'auto'; el.scrollIntoView({ block: 'start' }); window.dispatchEvent(new Event('scroll')); }
  }, []);
  return (
    <>
      <a className="skip" href="#now">Skip to the work</a>
      <main className="page">
        <Hero />
        <Now />
        <Wiley />
        <Shift />
        <Ventures />
        <Photos />
        <Notes />
        <Code />
        <Contact />
      </main>
      <div className="nav-dock">
        <Nav
          items={nav}
          active={`#${active}`}
          floating={floating}
          onSelect={(it, e) => {
            if (!it.href.startsWith('#')) return;
            const el = document.getElementById(it.href.slice(1));
            if (!el) return;
            e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', it.href);
          }}
          trailing={<ThemeToggle theme={theme} onToggle={toggleTheme} />}
        />
      </div>
    </>
  );
}
