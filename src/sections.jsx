import { useEffect, useRef, useState } from 'react';
import { Arrow, Button, ChapterHeading, Chip, Commit, Marquee, cx, reducedMotion } from './components/index.jsx';
import { Counter, Magnetic, Scanner, SectionHead, Showcase, useLightbox } from './components/cinematic.jsx';
import { Reveal } from './components/shared.jsx';
import { useReveal } from './hooks.js';
import { code, contact, hero, links, marquee, notes, photos, shift, ventures } from './content.js';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <Scanner avoid=".hero__inner .rh-ch, .hero__line, .hero__actions, .hero__stage" />
      <div className="hero__inner">
        <div className="hero__copy">
          <ChapterHeading as="h1" id="hero-title" size="xl" eyebrow={hero.eyebrow} emphasis={hero.emphasis}>
            {hero.name}
          </ChapterHeading>
          <Reveal className="hero__line" delay={500}>
            <p className="lead">{hero.line}</p>
          </Reveal>
          <Reveal className="hero__actions" delay={700}>
            <Magnetic><Button href={hero.primary.href}>{hero.primary.label}</Button></Magnetic>
            <Magnetic><Button variant="ghost" href={hero.secondary.href}>{hero.secondary.label}</Button></Magnetic>
          </Reveal>
        </div>
        <img className="hero__stage" src="/pixel/stage.webp" width="736" height="1208" fetchpriority="high" alt="Pixel picture of Ibrahim speaking on stage, holding a microphone and pointing over his shoulder" />
      </div>
      <div className="hero__proof">
        <Marquee items={marquee} speed={56} />
      </div>
    </section>
  );
}

export function Shift() {
  const [ref, on] = useReveal(0.4);
  return (
    <section className="sec sec--shift" id="shift" aria-labelledby="shift-title">
      <div className="shift__inner">
        <p className="rh-eyebrow">{shift.eyebrow}</p>
        <h2 id="shift-title" ref={ref} className={cx('shift__title', on && 'is-on')}>
          <span className="shift__from display-xl"><span className="shift__strike">{shift.from}</span><span className="sr-only"> to </span></span>
          <span className="shift__to display-xl">{shift.to}</span>
        </h2>
        <div className="shift__grid">
          <ul className="shift__lines">
            {shift.lines.map((l, i) => (
              <Reveal as="li" key={l.from} delay={i * 120} className="shift__line">
                <span className="shift__old code">{l.from}</span>
                <span className="shift__arrow" aria-hidden="true">→</span>
                <span className="shift__new code">{l.to}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <Commit typing {...shift.commit} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* The short version: company, role and dates, like a LinkedIn list. Sits under the story. */
/* Band: one product in its own colours. The background behind it belongs to <Bands>, which blends it. */
function Band({ product: pr, flip }) {
  const t = pr.theme;
  const style = { '--band-ink': t.ink, '--band-muted': t.muted, '--band-accent': t.accent, '--band-on-accent': t.onAccent, '--band-line': t.line, '--band-raised': t.raised };
  return (
    <article className={cx('band', flip && 'band--flip')} style={style}>
      <div className="band__inner">
        <Reveal className="band__text">
          <h3 className="band__name">{pr.name}</h3>
          <p className="band__status">{pr.status}</p>
          <p className="band__headline">{pr.headline}</p>
          <p className="band__body">{pr.text}</p>
          <div className="band__actions">
            <Button href={pr.href} target="_blank" rel="noreferrer" arrow={false}>{pr.cta}<span className="sr-only"> (opens in a new tab)</span></Button>
          </div>
          <p className="band__meta">{pr.meta}</p>
        </Reveal>
        <span className="band__glow" aria-hidden="true" />
        <Showcase className="band__shot" src={pr.site.src} alt={pr.site.alt} url={pr.site.url} href={pr.href} chrome="bar" depth={20} align={pr.site.align} />
      </div>
    </article>
  );
}

const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/* Bands: one continuous backdrop for all products. Its colour follows the scroll position, mixing from one
   product's colour to the next, so there is no hard line between them. */
function Bands({ products }) {
  const ref = useRef(null);
  useEffect(() => {
    const wrap = ref.current;
    if (!wrap) return;
    const colours = products.map((pr) => hexToRgb(pr.theme.bg));
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = (window.innerHeight || 800) / 2;
      const centres = Array.from(wrap.querySelectorAll('.band')).map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
      let i = 0;
      while (i < centres.length - 2 && centres[i + 1] < mid) i += 1;
      const span = centres[i + 1] - centres[i];
      const t = span > 0 ? Math.max(0, Math.min(1, (mid - centres[i]) / span)) : 0;
      // Hold each colour while its product is centred, and mix across the middle half of the gap.
      const k = Math.max(0, Math.min(1, (t - 0.25) / 0.5));
      const e = k * k * (3 - 2 * k);
      const [a, b] = [colours[i], colours[i + 1] || colours[i]];
      wrap.style.setProperty('--bands-bg', `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * e)).join(' ')})`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [products]);
  return (
    <div className="bands" ref={ref} style={{ '--bands-first': products[0].theme.bg }}>
      {products.map((pr, i) => <Band key={pr.name} product={pr} flip={i % 2 === 1} />)}
    </div>
  );
}

/* Eight lights are one byte. They spell the podcast's name, one letter at a time, while the block is on screen. */
function ByteLights({ word, caption }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => setI((n) => (n + 1) % word.length), 1100);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [word]);
  const ch = word[i];
  const bits = ch.charCodeAt(0).toString(2).padStart(8, '0');
  return (
    <div className="byte" ref={ref}>
      <div className="byte__lights" role="img" aria-label="Eight lights spelling the podcast name in binary, one letter at a time">
        {bits.split('').map((b, k) => <i key={k} className={b === '1' ? 'is-on' : undefined} />)}
      </div>
      <p className="byte__read" aria-hidden="true"><span>{bits}</span><b>{ch === ' ' ? 'space' : ch}</b></p>
      <p className="byte__caption">{caption}</p>
    </div>
  );
}

function Studio({ podcast: p }) {
  const lb = useLightbox(p.photos);
  const [main, ...rest] = p.photos;
  return (
    <section className="studio" aria-labelledby="studio-title">
      <div className="studio__wrap">
        <div className="studio__inner">
          <div className="studio__text">
            <p className="studio__label">{p.label}</p>
            <h3 id="studio-title" className="studio__title">
              <Reveal as="span" className="studio__neon" lang="ar" dir="rtl">{p.arabic}</Reveal>
              <span className="studio__latin">{p.name}</span>
            </h3>
            <p className="studio__body">{p.text}</p>
            <ByteLights word={p.bits.word} caption={p.bits.caption} />
            <p className="studio__where">{p.platforms}</p>
          </div>
          <span className="studio__glow" aria-hidden="true" />
          <Showcase className="studio__shot" src={main.src} alt={main.alt} url={p.name} chrome="bar" depth={0} align="top" onClick={() => lb.open(0)} />
        </div>
        <div className="studio__more">
          {rest.map((ph, i) => (
            <Showcase key={ph.src} src={ph.src} alt={ph.alt} caption={ph.caption} chrome={false} depth={16} align="center" onClick={() => lb.open(i + 1)} />
          ))}
        </div>
      </div>
      {lb.node}
    </section>
  );
}

function Stage({ speaking: sp }) {
  return (
    <section className="stage" id="speak" aria-labelledby="stage-title">
      <div className="stage__in">
        <img className="stage__img" src={sp.photo.src} srcSet={`${sp.photo.small} 1300w, ${sp.photo.src} 2400w`} sizes="(max-width: 760px) 210vw, 100vw" alt={sp.photo.alt} width="2400" height="1432" loading="lazy" decoding="async" />
        <Reveal className="stage__text">
          <h2 id="stage-title" className="display-xl">{sp.heading}</h2>
          <p className="lead">{sp.text}</p>
          <Button href={sp.href} arrow={false}>{sp.label}</Button>
        </Reveal>
      </div>
    </section>
  );
}

export function Ventures() {
  return (
    <div id="ventures">
      <section className="sec sec--ventures" aria-labelledby="ventures-title">
        <SectionHead id="ventures-title" numeral={ventures.numeral} eyebrow={ventures.eyebrow} emphasis={ventures.emphasis} lead={ventures.lead}>{ventures.heading}</SectionHead>
      </section>
      <Studio podcast={ventures.podcast} />
      <Bands products={ventures.products} />
      <Stage speaking={ventures.speaking} />
    </div>
  );
}

export function Photos() {
  const lb = useLightbox(photos.items);
  return (
    <section className="sec sec--photos" id="photos" aria-labelledby="photos-title">
      <SectionHead id="photos-title" numeral={photos.numeral} eyebrow={photos.eyebrow} emphasis={photos.emphasis} lead={photos.lead}>{photos.heading}</SectionHead>
      <div className="gallery">
        {photos.items.map((ph, i) => (
          <Showcase key={ph.src} className={cx('gallery__item', ph.size && `gallery__item--${ph.size}`)} src={ph.src} alt={ph.alt} caption={ph.caption} chrome={false} depth={16 + (i % 3) * 10} align="center" onClick={() => lb.open(i)} />
        ))}
      </div>
      {lb.node}
    </section>
  );
}

export function Code() {
  return (
    <section className="sec sec--code" id="code" aria-labelledby="code-title">
      <SectionHead id="code-title" numeral={code.numeral} eyebrow={code.eyebrow} emphasis={code.emphasis} size="md">{code.heading}</SectionHead>
      <ul className="repos">
        {code.repos.map((r, i) => (
          <Reveal as="li" key={r.name} delay={(i % 4) * 80}>
            <a className="repo" href={r.href} target="_blank" rel="noreferrer">
              <span className="repo__name code">{r.name}</span>
              <span className="repo__text body-sm">{r.text}</span>
              <span className="repo__stat caption">{r.stat}</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Notes() {
  const [featured, ...rest] = notes.posts;
  const Card = ({ p, i, featured: isFeatured }) => (
    <Reveal as="li" key={p.href} delay={(i % 2) * 100} className={cx('note', isFeatured && 'note--featured')}>
      <a className="note__link" href={p.href} target="_blank" rel="noreferrer">
        <div className="note__meta">
          <span className="rh-eyebrow">{String(i + 1).padStart(2, '0')} · {p.date} · {p.read}</span>
          <Chip tone={isFeatured ? 'petra' : undefined}>{isFeatured ? 'Latest' : p.topic}</Chip>
        </div>
        <h3 className={cx('note__title', isFeatured ? 'display-lg' : 'display-sm')}>{p.title}</h3>
        <p className="note__dek body-sm">{p.dek}</p>
        <span className="note__foot caption">
          {isFeatured ? <Chip>{p.topic}</Chip> : null}
          <span className="note__cta">Read on Medium <Arrow /></span>
        </span>
      </a>
    </Reveal>
  );
  return (
    <section className="sec sec--notes" id="notes" aria-labelledby="notes-title">
      <div className="notes">
        <div className="notes__intro">
          <SectionHead id="notes-title" numeral={notes.numeral} eyebrow={notes.eyebrow} emphasis={notes.emphasis} lead={notes.lead} size="md">{notes.heading}</SectionHead>
          <Reveal delay={200}>
            <Magnetic><Button variant="ghost" href={notes.medium} target="_blank" rel="noreferrer">All posts on Medium</Button></Magnetic>
          </Reveal>
        </div>
        <ol className="notes__grid">
          <Card p={featured} i={0} featured />
          {rest.map((p, i) => <Card key={p.href} p={p} i={i + 1} />)}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  useEffect(() => {
    // The one easter egg the brand book allows.
    // eslint-disable-next-line no-console
    console.log('%cJavascript Hashira was here', 'font-family: monospace; color: #e8734f');
  }, []);
  return (
    <section className="sec sec--contact" id="contact" aria-labelledby="contact-title">
      <ChapterHeading id="contact-title" size="xl" emphasis={contact.emphasis} lead={contact.lead} reveal>{contact.heading}</ChapterHeading>
      <Reveal className="contact__actions" delay={200}>
        <Magnetic><Button href={links.linkedin} target="_blank" rel="noreferrer" arrow={false}>Message me on LinkedIn</Button></Magnetic>
        <Magnetic><Button variant="ghost" href={links.github} target="_blank" rel="noreferrer">GitHub</Button></Magnetic>
        <Magnetic><Button variant="ghost" href="/speaking/">Invite me to speak</Button></Magnetic>
      </Reveal>
      <footer className="footer">
        <span className="caption">Ibrahim Rahhal · Amman, Jordan · <span suppressHydrationWarning>{new Date().getFullYear()}</span></span>
        <span className="caption">Set in Fraunces, Hanken Grotesk and JetBrains Mono.</span>
      </footer>
    </section>
  );
}
