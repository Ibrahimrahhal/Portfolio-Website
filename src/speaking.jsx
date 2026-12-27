import React, { useMemo, useState } from 'react';
import { Button } from './components/index.jsx';
import { VideoEmbed } from './components/cinematic.jsx';
import { ThemeToggle } from './components/shared.jsx';
import { links } from './content.js';
import { speaking as sp } from './speaking-content.js';
import { useTheme } from './hooks.js';
import './styles/tokens.css';
import './styles/components.css';
import './styles/site.css';
import './styles/speaking.css';

const anchors = [
  { label: 'Watch', href: '#watch' },
  { label: 'Questions', href: '#questions' },
  { label: 'Invite me', href: '#invite' },
];

function CopyText({ text, label }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) { /* clipboard blocked: the text is on the page to select */ }
  };
  return (
    <button type="button" className="rh-btn rh-btn--ghost" onClick={copy}>
      <span className="rh-btn__label" aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}

const fields = [
  { name: 'event', label: 'Event or organisation', type: 'text', autoComplete: 'organization' },
  { name: 'date', label: 'Date', type: 'text', placeholder: 'For example 14 March 2027' },
  { name: 'place', label: 'City, or online', type: 'text' },
  { name: 'topic', label: 'Topic', type: 'text', placeholder: 'Or leave it open' },
  { name: 'audience', label: 'Who will be in the room', type: 'text', placeholder: 'For example 200 students, or a 40-person engineering team' },
];

/* InviteForm: nothing is sent from this page. It writes a message to copy and send on LinkedIn. */
function InviteForm() {
  const [v, setV] = useState({ event: '', date: '', place: '', audience: '', language: 'English', topic: '', notes: '' });
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));
  const body = useMemo(() => [
    'Hi Ibrahim,',
    '',
    `We would like to invite you to speak${v.event ? ` at ${v.event}` : ''}.`,
    '',
    `Date: ${v.date || '(to be confirmed)'}`,
    `Place: ${v.place || '(to be confirmed)'}`,
    `Audience: ${v.audience || '(to be confirmed)'}`,
    `Language: ${v.language}`,
    `Topic: ${v.topic || 'Open to your suggestion'}`,
    ...(v.notes ? ['', v.notes] : []),
  ].join('\n'), [v]);
  return (
    <form className="invite__form" onSubmit={(e) => e.preventDefault()}>
      <div className="invite__fields">
        {fields.map((f) => (
          <label key={f.name} className="field">
            <span className="field__label">{f.label}</span>
            <input className="field__input" type={f.type} name={f.name} value={v[f.name]} onChange={set(f.name)} placeholder={f.placeholder} autoComplete={f.autoComplete || 'off'} />
          </label>
        ))}
        <label className="field">
          <span className="field__label">Language</span>
          <select className="field__input" name="language" value={v.language} onChange={set('language')}>
            <option>English</option>
            <option>Arabic</option>
            <option>Either</option>
          </select>
        </label>
        <label className="field field--wide">
          <span className="field__label">Anything else I should know</span>
          <textarea className="field__input" name="notes" rows={3} value={v.notes} onChange={set('notes')} />
        </label>
      </div>
      <div className="invite__out">
        <p className="field__label" id="invite-preview-label">The message it writes</p>
        <pre className="invite__preview" aria-labelledby="invite-preview-label">{body}</pre>
        <div className="invite__actions">
          <CopyText text={body} label="Copy the message" />
          <Button arrow={false} href={sp.invite.linkedin} target="_blank" rel="noreferrer">Message me on LinkedIn<span className="sr-only"> (opens in a new tab)</span></Button>
        </div>
      </div>
    </form>
  );
}

export function Speaking() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="spk">
      <header className="spk__bar">
        <a className="spk__home" href="/">Ibrahim Rahhal</a>
        <nav className="spk__nav" aria-label="On this page">
          {anchors.map((a) => <a key={a.href} href={a.href}>{a.label}</a>)}
        </nav>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <main>
        <section className="spk__hero" aria-labelledby="spk-title">
          <div className="spk__hero-text">
            <h1 id="spk-title" className="spk__title">{sp.hero.heading}</h1>
            <p className="spk__lead">{sp.hero.lead}</p>
            <p className="spk__where">{sp.hero.where}</p>
            <div className="spk__actions">
              <Button href="#invite" arrow={false}>Invite me to your event</Button>
              <Button variant="ghost" href="#watch">Watch me present</Button>
            </div>
          </div>
          <figure className="spk__photo">
            <img src={sp.hero.second.src} alt={sp.hero.second.alt} width="1280" height="720" />
            <figcaption>{sp.hero.second.caption}</figcaption>
          </figure>
        </section>

        <figure className="spk__stage">
          <img src={sp.hero.photo.src} alt={sp.hero.photo.alt} width="2400" height="1432" />
          <figcaption>{sp.hero.photo.caption}</figcaption>
        </figure>

        <section className="spk__sec spk__bio" aria-labelledby="spk-bio">
          <div>
            <h2 id="spk-bio" className="spk__h2">{sp.bio.heading}</h2>
            <p className="spk__bio-text">{sp.bio.text}</p>
            <p className="spk__note">{sp.bio.note}</p>
            <div className="spk__actions">
              <CopyText text={sp.bio.text} label="Copy the bio" />
              <Button variant="ghost" href={links.resume}>View my résumé</Button>
            </div>
          </div>
          <dl className="facts">
            {sp.bio.facts.map((f) => (
              <div key={f.label} className="facts__row">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="spk__sec" id="watch" aria-labelledby="spk-watch">
          <h2 id="spk-watch" className="spk__h2">{sp.watch.heading}</h2>
          <p className="spk__sub">{sp.watch.lead}</p>
          <div className="watch">
            <figure className="watch__video">
              <VideoEmbed id={sp.watch.video.id} title={sp.watch.video.title} />
              <figcaption>{sp.watch.video.caption}</figcaption>
            </figure>
            <ul className="watch__links">
              {sp.watch.links.map((l) => (
                <li key={l.label}>
                  <h3 className="watch__label">{l.href ? <a href={l.href} target="_blank" rel="noreferrer">{l.label}<span className="sr-only"> (opens in a new tab)</span></a> : l.label}</h3>
                  <p>{l.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="spk__sec" id="questions" aria-labelledby="spk-faq">
          <h2 id="spk-faq" className="spk__h2">{sp.faq.heading}</h2>
          <div className="faq">
            {sp.faq.items.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="spk__sec spk__invite" id="invite" aria-labelledby="spk-invite">
          <h2 id="spk-invite" className="spk__h2">{sp.invite.heading}</h2>
          <p className="spk__sub">{sp.invite.lead}</p>
          <InviteForm />
        </section>
      </main>

      <footer className="spk__foot">
        <a href="/">Back to the main site</a>
        <span>Last updated {sp.updated}</span>
      </footer>
    </div>
  );
}
