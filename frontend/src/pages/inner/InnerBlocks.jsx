import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./innerPages.css";

const Icon = ({ n }) => <i className={`fa-solid fa-${n}`} aria-hidden="true" />;
const initials = (name = "") =>
  name.replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, "").split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// ---------- Hero (5 visual variants) ----------
export function PageHero({ page, sectionLabel }) {
  return (
    <header className={`ip-hero ip-hero--${page.hero || "wave"}`}>
      <div className="ip-wrap ip-hero__grid">
        <div className="ip-hero__text">
          <nav className="ip-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><span>{sectionLabel}</span><span>/</span><b>{page.title}</b>
          </nav>
          <small className="ip-eyebrow">{page.eyebrow}</small>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          {page.cta && <Link className="ip-btn" to={page.cta.to}>{page.cta.label} <Icon n="arrow-right" /></Link>}
        </div>
        {page.icon && (
          <div className="ip-hero__art" aria-hidden="true"><Icon n={page.icon} /></div>
        )}
      </div>
    </header>
  );
}

function Block({ b, children }) {
  return (
    <section className={`ip-block ip-tone-${b.tone || "plain"}`}>
      <div className="ip-wrap">
        {(b.title || b.eyebrow) && (
          <div className="ip-head">
            {b.eyebrow && <small className="ip-eyebrow">{b.eyebrow}</small>}
            {b.title && <h2>{b.title}</h2>}
            {b.text && <p>{b.text}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

// ---------- Individual layouts ----------
const Stats = ({ b }) => (
  <Block b={b}><div className="ip-stats">{b.items.map((s) => (
    <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>))}</div></Block>
);

const Timeline = ({ b }) => (
  <Block b={b}><ol className="ip-timeline">{b.items.map((s, i) => (
    <li key={s.title}>
      <span className="ip-timeline__dot">{b.numbered ? i + 1 : <Icon n="circle" />}</span>
      <div><small>{s.label}</small><h3>{s.title}</h3><p>{s.text}</p></div>
    </li>))}</ol></Block>
);

const Pillars = ({ b }) => (
  <Block b={b}><div className={`ip-grid ip-cols-${b.items.length > 3 ? 4 : 3}`}>{b.items.map((p, i) => (
    <article className="ip-pillar" key={p.title}>
      <span className="ip-pillar__no">0{i + 1}</span>
      <div className="ip-ico"><Icon n={p.icon} /></div>
      <h3>{p.title}</h3><p>{p.text}</p>
    </article>))}</div></Block>
);

const People = ({ b }) => (
  <Block b={b}><div className="ip-grid ip-cols-4">{b.items.map((p) => (
    <article className="ip-person" key={p.name}>
      <div className="ip-avatar">{initials(p.name)}</div>
      <h3>{p.name}</h3><small>{p.role}</small><p>{p.text}</p>
    </article>))}</div></Block>
);

const Split = ({ b }) => (
  <Block b={b}><div className="ip-split">{b.items.map((s, i) => (
    <div className={`ip-split__row ${i % 2 ? "is-flip" : ""}`} key={s.title}>
      <div className="ip-split__art"><Icon n={s.icon} /><span>0{i + 1}</span></div>
      <div className="ip-split__body">
        <h3>{s.title}</h3><p>{s.text}</p>
        {!!s.points && <ul>{s.points.map((p) => <li key={p}><Icon n="check" />{p}</li>)}</ul>}
      </div>
    </div>))}</div></Block>
);

const Accordion = ({ b }) => (
  <Block b={b}><div className="ip-acc">{b.items.map((q, i) => (
    <details key={q.q} open={i === 0}><summary>{q.q}<Icon n="plus" /></summary><p>{q.a}</p></details>))}</div></Block>
);

const Table = ({ b }) => (
  <Block b={b}>
    <div className="ip-table-wrap"><table className="ip-table">
      <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-label={b.head[i]}>{c}</td>)}</tr>)}</tbody>
    </table></div>
    {b.note && <p className="ip-note"><Icon n="circle-info" /> {b.note}</p>}
  </Block>
);

const Cards = ({ b }) => (
  <Block b={b}><div className={`ip-grid ip-cols-${b.cols || 3}`}>{b.items.map((c) => (
    <article className="ip-card" key={c.title}>
      <div className="ip-ico ip-ico--soft"><Icon n={c.icon} /></div>
      {c.tag && <em className="ip-tag">{c.tag}</em>}
      <h3>{c.title}</h3><p>{c.text}</p>
      {c.meta && <small><Icon n="clock" /> {c.meta}</small>}
    </article>))}</div></Block>
);

const Checklist = ({ b }) => (
  <Block b={b}><ul className="ip-check">{b.items.map((t) => <li key={t}><Icon n="circle-check" />{t}</li>)}</ul></Block>
);

const Quotes = ({ b }) => (
  <Block b={b}><div className="ip-grid ip-cols-3">{b.items.map((q) => (
    <figure className="ip-quote" key={q.name}>
      <Icon n="quote-left" />
      <blockquote>{q.text}</blockquote>
      <figcaption><span className="ip-avatar ip-avatar--sm">{initials(q.name)}</span><div><b>{q.name}</b><small>{q.role}</small></div></figcaption>
    </figure>))}</div></Block>
);

const Events = ({ b }) => (
  <Block b={b}><div className="ip-events">{b.items.map((e) => (
    <article key={e.title + e.day}>
      <div className="ip-date"><b>{e.day}</b><span>{e.month}</span></div>
      <div><h3>{e.title}</h3><p>{e.text}</p></div>
      {e.tag && <em className="ip-tag">{e.tag}</em>}
    </article>))}</div></Block>
);

const Downloads = ({ b }) => (
  <Block b={b}><div className="ip-downloads">{b.items.map((d) => (
    <Link to={d.to || "/parents/contact"} key={d.title}>
      <span className="ip-ico ip-ico--soft"><Icon n={d.icon || "file-lines"} /></span>
      <div><b>{d.title}</b><small>{d.meta}</small></div><Icon n="arrow-right" />
    </Link>))}</div></Block>
);

const Contact = ({ b }) => (
  <Block b={b}>
    <div className="ip-grid ip-cols-3">{b.items.map((c) => (
      <article className="ip-contact" key={c.title}>
        <div className="ip-ico"><Icon n={c.icon} /></div><h3>{c.title}</h3>
        {c.lines.map((l) => <p key={l}>{l}</p>)}
      </article>))}</div>
  </Block>
);

const Statement = ({ b }) => (
  <Block b={b}><div className="ip-statements">{b.items.map((s) => (
    <article key={s.label}><small>{s.label}</small><p>{s.text}</p></article>))}</div></Block>
);

const Gallery = ({ b }) => (
  <Block b={b}><div className="ip-gallery">{b.items.map((g, i) => (
    <figure className={`ip-tile ip-tile--${(i % 5) + 1}`} key={g.title}>
      <Icon n={g.icon} /><figcaption><b>{g.title}</b><span>{g.text}</span></figcaption>
    </figure>))}</div></Block>
);

function Tabs({ b }) {
  const [i, setI] = useState(0);
  const t = b.items[i];
  return (
    <Block b={b}>
      <div className="ip-tabs" role="tablist">{b.items.map((x, n) => (
        <button key={x.label} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{x.label}</button>))}</div>
      <div className="ip-tabpanel">
        <div><small className="ip-eyebrow">{t.grades}</small><h3>{t.title}</h3><p>{t.text}</p>
          <ul className="ip-check ip-check--col">{t.points.map((p) => <li key={p}><Icon n="circle-check" />{p}</li>)}</ul></div>
        <div className="ip-chips"><small>Core subjects</small>{t.subjects.map((s) => <span key={s}>{s}</span>)}</div>
      </div>
    </Block>
  );
}

const Message = ({ b }) => (
  <Block b={b}><div className="ip-message">
    <div className="ip-avatar ip-avatar--lg">{initials(b.name)}</div>
    <div><blockquote>{b.text}</blockquote><b>{b.name}</b><small>{b.role}</small></div>
  </div></Block>
);

const Cta = ({ b }) => (
  <section className="ip-cta"><div className="ip-wrap">
    <div><h2>{b.title}</h2><p>{b.text}</p></div>
    <div className="ip-cta__btns">
      <Link className="ip-btn" to={b.primary.to}>{b.primary.label}</Link>
      {b.secondary && <Link className="ip-btn ip-btn--ghost" to={b.secondary.to}>{b.secondary.label}</Link>}
    </div>
  </div></section>
);

const MAP = { stats: Stats, timeline: Timeline, pillars: Pillars, people: People, split: Split, accordion: Accordion,
  table: Table, cards: Cards, checklist: Checklist, quotes: Quotes, events: Events, downloads: Downloads,
  contact: Contact, statement: Statement, gallery: Gallery, tabs: Tabs, message: Message, cta: Cta };

export function Blocks({ blocks = [] }) {
  return blocks.map((b, i) => { const C = MAP[b.type]; return C ? <C b={b} key={i} /> : null; });
}
