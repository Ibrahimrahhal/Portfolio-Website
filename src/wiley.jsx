// Wiley, as a scroll slideshow in three scenes: the projects as a chart, the cake and the management job, the team photos.
import { notes, wiley } from './content.js';
import { useLightbox } from './components/cinematic.jsx';
import { useScenes } from './scenes.js';

const CUTS = [0, 1.35, 3.5, 4.5];
const CAKE = CUTS[1], TEAM = CUTS[2];
const webpack = notes.posts.find((p) => p.title.startsWith('Speeding up webpack'));

export function Wiley() {
  const { track, stage } = useScenes(CUTS);
  const lb = useLightbox(wiley.photos);
  const { manager, extra } = wiley;
  return (
    <section className="cg wl" id="before" aria-labelledby="wl-h" ref={track} style={{ '--screens': CUTS.at(-1) }}>
      <div className="cg-stage" ref={stage}>

        <div className="cg-scene wl-work">
          <span className="cg-num" aria-hidden="true">02</span>
          <div className="wl-head"><h2 className="cg-xl" id="wl-h">{wiley.heading}</h2><p>{wiley.lead}</p></div>
          <ul className="wl-chart">
            {wiley.projects.map((x, k) => (
              <li key={x.name} data-from={k ? k * .2 - .1 : -1} data-for=".34" style={{ '--k': k }}>
                <h3>{x.href ? <a href={x.href} target="_blank" rel="noreferrer">{x.name}</a> : x.name}</h3>
                {x.role && <p>{x.role}</p>}
                <img decoding="async" src={x.src} alt={`The ${x.name} home page`} loading="lazy" />
              </li>
            ))}
          </ul>
          <p className="wl-extra">{extra.text} <a href={webpack.href} target="_blank" rel="noreferrer">{extra.label}</a></p>
        </div>

        <div className="cg-scene wl-boss">
          <div className="wl-say" data-from={CAKE + 1.1} data-for=".35">
            <h2 className="cg-xl">{manager.heading}</h2>
            <p className="cg-sub">{manager.text}</p>
          </div>
          <figure className="wl-cake" data-from={CAKE + .85} data-for=".55" data-var="--m">
            <div>
              <img decoding="async" src="/story/cake.webp" width="750" height="740" alt="A blueberry cake with Best manager and friend written on it in icing" />
              <img decoding="async" className="wl-shade" data-from={CAKE + .2} data-for=".3" src="/story/cake-shade.webp" width="750" height="740" alt="" />
            </div>
            <figcaption data-from={CAKE + .2} data-for=".3">{manager.cake}</figcaption>
          </figure>
        </div>

        <div className="cg-scene wl-team">
          <h2 data-from={TEAM + .05} data-for=".2">{wiley.photosHeading}</h2>
          {wiley.photos.map((x, k) => (
            <figure key={x.src} data-from={TEAM - .05 + k * .35} data-for=".38">
              <button type="button" onClick={() => lb.open(k)} aria-label={`Open photo: ${x.alt}`}><img decoding="async" src={x.src} width="1280" height="960" alt={x.alt} loading="lazy" /></button>
              <figcaption>{x.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      {lb.node}
    </section>
  );
}
