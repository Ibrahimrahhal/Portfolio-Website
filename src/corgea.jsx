// A scroll slideshow in five scenes: the Corgea fox turning into Ibrahim's portrait, the products, the AI Pentest agents (top to bottom), IDC, the launch video.
import React, { useEffect, useRef, useState } from 'react';
import { now } from './content.js';
import { reducedMotion } from './components/index.jsx';
import { clamp, useScenes, useBeforePaint } from './scenes.js';
import { AGENTS, GROUPS, ICONS, down } from './agents.jsx';
import { morph } from './components/pixels.js';

// Where each scene starts, in screens of scrolling. The last number is the end.
const CUTS = [0, 1.75, 3.35, 5.9, 6.85, 7.35];
// The fox becomes the portrait between these two points.
const MORPH = [.08, 1.15];
const TREE = CUTS[2] + .1;
const rowAt = (k) => TREE + .62 + k * .095;

function plan(W, avail, narrow) {
  if (narrow) {
    const R = 24, rowH = 48, top = 390;
    const root = [W / 2, 34], groups = GROUPS.map((_, i) => [W * (i + .5) / 4, 166]), agent = [R + 2, 312];
    return { narrow, R, H: top + rowH * 16, root, groups, agent,
      toGroup: groups.map((g) => down([W / 2, 34 + R + 30], [g[0], g[1] - R])),
      toAgent: down([groups[2][0], 166 + R + 26], [agent[0], agent[1] - R]),
      toRow: AGENTS.map((_, i) => `M${agent[0]} ${agent[1] + R}V${top + rowH * (i + .5) - 12}q0 12 12 12h8`),
      cell: (i) => ({ left: 52, right: 0, top: top + rowH * i, height: rowH }) };
  }
  const f = Math.min(1.35, Math.max(.94, avail / 640)), col = W / 8.5, R = 28, gap = Math.min(172, W * .125);
  const root = [W / 2, 40 * f], groups = GROUPS.map((_, k) => [W / 2 + (k - 1.5) * gap, 160 * f]), agent = [W / 2, 308 * f];
  const y = [410 * f, 526 * f], x = (i) => col * (i % 8 + .5 + (i > 7 ? .5 : 0));
  return { R, H: y[1] + 84, root, groups, agent,
    toGroup: groups.map((g) => down([root[0], root[1] + R + 5], [g[0], g[1] - R])),
    toAgent: down([groups[2][0], groups[2][1] + R + 26], [agent[0], agent[1] - R]),
    // The second row's lines drop through the gaps between the names of the first.
    toRow: AGENTS.map((_, i) => down([agent[0], agent[1] + R], [x(i), y[0] - 8]) + (i > 7 ? `V${y[1] - 8}` : '')),
    cell: (i) => ({ left: x(i) - col / 2 + 5, width: col - 10, top: y[i > 7 ? 1 : 0] - 8 }) };
}

function Node({ at, R, icon, label, count, from, on, side }) {
  return (
    <g data-from={from} data-for=".08" className={on ? 'is-on' : ''} transform={`translate(${at[0]} ${at[1]})`}>
      <g className="cg-pop">
        <circle className="cg-disc" r={R} />
        <svg x="-13" y="-13" width="26" height="26" viewBox="0 0 24 24" className="cg-icon">{ICONS[icon]}</svg>
        {side ? <text className="cg-label is-side" x={R + 24} y="6">{label[0]}</text>
          : <text className="cg-label" y={R + 21}>{label.map((l, i) => <tspan key={l} x="0" dy={i ? 17 : 0}>{l}</tspan>)}</text>}
        <g transform={`translate(${R * .8} ${-R * .8})`}><rect className="cg-pill" x="-21" y="-11" width="42" height="22" rx="11" /><text className="cg-count" y="4.5">{count.toLocaleString('en-US')}</text></g>
      </g>
    </g>
  );
}

function Player() {
  const ref = useRef(null);
  useEffect(() => ref.current.focus(), []);
  return <iframe ref={ref} title={now.video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen src={`https://www.youtube-nocookie.com/embed/${now.video.id}?autoplay=1&rel=0`} />;
}

const pageColour = () => getComputedStyle(document.documentElement).getPropertyValue('--paper').trim().slice(1).match(/../g).map((x) => parseInt(x, 16));

/* The space inside a scene, without its padding. */
const room = (el) => { const s = getComputedStyle(el); return el.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom); };

export function Now() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState(null);
  const tree = useRef(null), auto = useRef(0);
  const canvas = useRef(null), me = useRef(null), art = useRef(null);
  const [live, setLive] = useState(true);
  const [theme, setTheme] = useState('');
  useBeforePaint(() => { if (reducedMotion()) setLive(false); }, []);
  const g = size && plan(size.W, size.avail, size.narrow);

  const { track, stage, paint } = useScenes(CUTS, (p) => {
    if (p < CUTS[1]) art.current?.draw(clamp((p - MORPH[0]) / (MORPH[1] - MORPH[0])));
    // On small screens the tree is taller than the screen, so it slides up as it grows.
    if (tree.current) {
      const over = Math.max(0, tree.current.scrollHeight - room(tree.current.parentElement));
      tree.current.style.transform = over ? `translateY(${-over * clamp((p - rowAt(2)) / (rowAt(15) - rowAt(2)))}px)` : '';
    }
    const k = Math.min(15, Math.max(0, Math.floor((p - rowAt(0)) / .095)));
    if (k !== auto.current) { auto.current = k; setI(k); }
  });

  useBeforePaint(() => {
    const measure = () => { const box = tree.current; setSize({ W: box.clientWidth, avail: room(box.parentElement), narrow: box.clientWidth < 860 }); };
    const ro = new ResizeObserver(measure);
    ro.observe(stage.current); measure();
    return () => ro.disconnect();
  }, []);
  // The canvas is painted in the page colour, so it is rebuilt when the theme changes.
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme(document.documentElement.dataset.theme));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  useEffect(() => {
    if (!live) return;
    let off = false, ro;
    morph(canvas.current, me.current, '/pixel/fox.webp', '/pixel/me.webp', pageColour()).then((a) => {
      if (off) return;
      art.current = a; paint();
      ro = new ResizeObserver(a.measure); ro.observe(canvas.current); ro.observe(me.current);
    }).catch(() => setLive(false)); // The plain portrait shows instead.
    return () => { off = true; ro?.disconnect(); };
  }, [live, theme]);
  const [name, calls, done, tool] = AGENTS[i];
  const doing = done ? 'finished' : `still working in ${tool === 'python' ? 'Python' : `the ${tool}`}`;
  return (
    <section className="cg" id="now" aria-labelledby="cg-h" ref={track} style={{ '--screens': CUTS.at(-1) }}>
      <div className="cg-stage" ref={stage}>

        <div className="cg-scene cg-one">
          <span className="cg-num" aria-hidden="true" data-from={MORPH[0]} data-for=".5">01</span>
          <div className="cg-hello" data-from={MORPH[0] + .55} data-for=".4">
            <h2 className="cg-xl" id="cg-h">{now.heading}</h2>
            <p className="cg-sub">{now.lead}</p>
          </div>
          {live && <canvas ref={canvas} aria-hidden="true" />}
          <img ref={me} className={live ? 'is-ghost' : ''} src="/pixel/portrait.webp" width="1176" height="1204" alt="Pixel portrait of Ibrahim in a Corgea T-shirt" />
        </div>

        <div className="cg-scene cg-two" >
          <div className="cg-pick" data-from={CUTS[1] + .95} data-for=".2" data-var="--d">
            <ul>{now.products.map((x, k) => <li key={x} className={x === now.pick ? 'is-pick' : ''} data-from={CUTS[1] + .1 + k * .1} data-for=".12">{x}</li>)}</ul>
            <p className="cg-hint">{now.pickText}</p>
          </div>
        </div>

        <div className="cg-scene cg-three">
          <div className="cg-tree" ref={tree}>
            <div className="cg-side">
              <h3>Inside a real pentest</h3>
              <p>3,707 tool calls and 26 findings so far. These are sixteen of the agents.</p>
            </div>
            <div className="cg-now" data-from={rowAt(0) + .06} data-for=".06"><strong>{name}</strong><span>{calls} tool calls, {doing}</span></div>
            {g && (
              <div className={`cg-map${g.narrow ? ' is-narrow' : ''}`} style={{ height: g.H }}>
                <svg width={size.W} height={g.H} role="img" aria-label="The agent tree: Corgea Pentest at the top, four groups below it, and one root agent in the injection group that leads the sixteen agents listed">
                  <g className="cg-lines">
                    {g.toGroup.map((d, k) => <path key={k} d={d} pathLength="1" data-from={TREE + .08 + k * .03} data-for=".16" />)}
                    <path d={g.toAgent} pathLength="1" data-from={TREE + .38} data-for=".12" />
                    {g.toRow.map((d, k) => <path key={k} d={d} pathLength="1" data-from={rowAt(k) - .1} data-for=".13" />)}
                  </g>
                  <g className="cg-hot">
                    {[[g.toGroup[2], TREE + .14, .16], [g.toAgent, TREE + .38, .12], [g.toRow[i], rowAt(i) - .1, .13]].map(([d, a, b], k) => <path key={k} d={d} pathLength="1" data-from={a} data-for={b} />)}
                  </g>
                  <Node at={g.root} R={g.R + (g.narrow ? 4 : 5)} icon="target" label={['Corgea Pentest']} count={3707} from={TREE} on side={!g.narrow} />
                  {GROUPS.map((x, k) => <Node key={x.short} at={g.groups[k]} R={g.R} icon={x.icon} label={g.narrow ? [x.short] : x.name} count={x.n} from={TREE + .22 + k * .03} on={k === 2} />)}
                  <Node at={g.agent} R={g.R} icon="robot" label={['Root Agent']} count={78} from={TREE + .48} on side />
                </svg>
                <ul aria-label="Agents, with their number of tool calls">
                  {AGENTS.map(([n, c, ok], k) => (
                    <li key={n} data-from={rowAt(k)} data-for=".07" style={g.cell(k)}>
                      <button type="button" aria-pressed={k === i} onClick={() => setI(k)}><i className={ok ? 'is-done' : ''} /><span>{n}</span><b>{c}</b></button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="cg-scene cg-four">
          <h3 className="cg-xl">{now.award}</h3>
          <div className="cg-facts">
            {now.facts.map(([big, small], k) => <p key={big} data-from={CUTS[3] + .22 + k * .1} data-for=".12"><strong>{big}</strong>{small}</p>)}
          </div>
        </div>

        <div className="cg-scene cg-five">
          <div className="cg-film">
            {playing ? <Player /> : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Play the launch video: ${now.video.title}`}>
                <img src="/story/pentest-video.jpg" width="1600" height="900" alt="" loading="lazy" />
                <span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 1.6v12.8L14 8z" fill="currentColor" /></svg><b>Play</b></span>
              </button>
            )}
          </div>
          <p>{now.video.text} <a href={now.href} target="_blank" rel="noreferrer">AI Pentest on corgea.com</a></p>
        </div>
      </div>
    </section>
  );
}
