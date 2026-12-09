import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroFilm from '../components/HeroFilm';
import Fleet, { type Enquire } from '../components/Fleet';
import Enquiry, { type Selection } from '../components/Enquiry';
import { motionQuery } from '../components/Motion';
import BookingWidget from '../components/BookingWidget';
import Icon from '../components/Icon';
import { useMedia } from '../lib/useMedia';
import { branches, call, categories, contacts, faqs, films, hours, included, phone, plans, reviews, reviewsLink, steps, whatsapp } from '../content';

function Hero({ wide }: { wide: boolean }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-sticky">
        <div className="hero-window"><HeroFilm name="hero" hero /></div>
        <div className="hero-copy wrap">
          <div className="hero-sub promo-row"><span className="promo"><i />Pay online · 10% off instantly</span></div>
          <h1 id="hero-title" className="hero-title">
            <span className="ht-line"><span className="ht-in">Rent a car</span></span>
            <span className="ht-line"><span className="ht-in foil">in Dubai.</span></span>
          </h1>
          <div className="hero-sub hero-details" data-reveal data-now>
            <p>Affordable daily, weekly &amp; monthly car hire</p>
            <div className="actions">
              <a className="btn btn-orange" href="#fleet">Browse fleet <Icon name="down" /></a>
              <a className="btn btn-line" href={whatsapp}>WhatsApp quote</a>
            </div>
          </div>
          {wide && <div className="hero-book"><BookingWidget className="booking-hero" /></div>}
          <dl className="hero-foot">
            <div><dt><span data-count="1000">1,000</span>+</dt><dd>Cars on fleet</dd></div>
            <div><dt><span data-count="4.6" data-decimals="1">4.6</span>★</dt><dd><span data-count="1400">1,400</span>+ Google reviews</dd></div>
            <div><dt>Free delivery</dt><dd>Across the UAE</dd></div>
            <div><dt>24/7 roadside</dt><dd>Assistance</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="showcase" aria-labelledby="about-title">
      <div className="wrap showcase-inner">
        <p className="eyebrow">About Quick Drive</p>
        <div>
          <h2 id="about-title" className="statement" data-fill>A reliable car, a fair price, and someone who picks up the phone when you call.</h2>
          <p>We’re not a global chain with a call centre in another country… our team lives in the same traffic as you.</p>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(motionQuery, () => {
      const band = root.current!;
      const loop = gsap.to(band.querySelector('.areas-track'), { xPercent: -50, duration: 44, repeat: -1, ease: 'none', paused: true });
      const setSkew = gsap.quickSetter(band.querySelector('.areas-row')!, 'skewX', 'deg');
      let speed = 1;
      let skew = 0;
      let targetSpeed = 1;
      let targetSkew = 0;
      const tick = () => {
        targetSpeed += (1 - targetSpeed) * 0.06;
        targetSkew *= 0.92;
        speed += (targetSpeed - speed) * 0.2;
        skew += (targetSkew - skew) * 0.2;
        loop.timeScale(speed);
        setSkew(skew);
      };
      ScrollTrigger.create({
        trigger: band, start: 'top bottom', end: 'bottom top',
        onToggle: (self) => {
          if (self.isActive) { loop.play(); gsap.ticker.add(tick); }
          else { loop.pause(); gsap.ticker.remove(tick); }
        },
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          targetSpeed = 1 + Math.min(Math.abs(velocity) / 470, 4);
          targetSkew = gsap.utils.clamp(-7, 7, velocity / -320);
        },
      });
      return () => { gsap.ticker.remove(tick); setSkew(0); };
    }, root);
    return () => mm.revert();
  }, []);
  return (
    <section className="areas" ref={root} aria-labelledby="categories-title">
      <h2 className="wrap eyebrow" id="categories-title">Fleet categories</h2>
      <div className="areas-row"><div className="areas-track">
        {[false, true].map((copy) => <ul className="areas-group" key={String(copy)} aria-hidden={copy || undefined}>
          {categories.map(([label, image]) => <li key={label}><img src={'/img/' + image} alt="" loading="lazy" /><span>{label}</span><i /></li>)}
        </ul>)}
      </div></div>
    </section>
  );
}

function Plans({ enquire }: { enquire: Enquire }) {
  return (
    <section className="section light" id="plans" aria-labelledby="plans-title"><div className="wrap">
      <div className="section-head"><p className="eyebrow">Plans</p><h2 id="plans-title" className="h2" data-split>Rent on your terms.</h2></div>
      <div className="plan-grid" data-reveal="stagger">
        {plans.map(([name, rate, copy], i) => <article className={'plan-card ' + (i === 2 ? 'plan-featured' : '')} key={name}>
          <h3>{name}</h3>
          {i === 2 && <span className="best">Best value</span>}
          <p className="plan-rate">{rate}</p><p>{copy}</p>
          <button className={'btn btn-sm ' + (i === 2 ? 'btn-orange' : 'btn-line')} type="button" onClick={() => enquire(undefined, name as Selection['plan'])}>Enquire <Icon name="right" /></button>
        </article>)}
      </div>
    </div></section>
  );
}

function Why() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 620px) and ' + motionQuery, () => {
      const cards = Array.from(root.current!.querySelectorAll<HTMLElement>('.reason-band'));
      cards.slice(1).forEach((panel, i) => {
        gsap.from(panel.querySelector('.reason-panel'), {
          clipPath: 'inset(0% 0% 100% 0% round 24px)', ease: 'none',
          scrollTrigger: {
            trigger: panel, start: 'top 76%', end: 'top 133px', scrub: true,
            onLeave: () => { cards[i].style.visibility = 'hidden'; },
            onEnterBack: () => { cards[i].style.visibility = ''; },
          },
        });
      });
      return () => cards.forEach((card) => { card.style.visibility = ''; });
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="section why" id="why-us" aria-labelledby="why-title">
      <div className="wrap section-head"><p className="eyebrow">Why Quick Drive</p><h2 className="h2" id="why-title" data-split>Here when you need us.</h2></div>
      <div className="wrap reasons-stack" ref={root}>
        {films.map(([title, copy, media], i) => <article className="reason-band" key={media} style={{ zIndex: i + 1 }}>
          <div className="reason-panel"><div className={'reason-media reason-' + media}><HeroFilm name={media} /></div>
            <div className="reason-copy"><h3>{title}</h3><p>{copy}</p></div>
          </div>
        </article>)}
      </div>
      <div className="wrap reason-grid">
        <article><h3>Lowest security deposits</h3><p>Refundable deposits from AED 500.</p></article>
        <article><h3>Real people answer</h3><p>Simon, Amandeep, Junaid, Tess and Rico are mentioned by name in Google reviews.</p><img src="/img/team.jpg" loading="lazy" alt="The Quick Drive team in orange polos outside the branch" /></article>
        <article><h3>Transparent pricing</h3><p>Salik costs AED 5 per gate. No processing fees, no surprise charges.</p></article>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="journey section">
      <div className="wrap">
        <div className="section-head"><p className="eyebrow">How to book</p><h2 className="h2" data-split>From browse to drive.</h2></div>
        <div className="journey-body">
          <div className="jr-line" aria-hidden="true"><span className="jr-line-fill" /></div>
          <ol className="jr-steps">{steps.map(([title, copy], i) => <li key={title}>
            <span className="jr-num" aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{copy}</p>
          </li>)}</ol>
        </div>
      </div>
    </section>
  );
}

function Included() {
  return (
    <section className="section light included"><div className="wrap split-section">
      <div><p className="eyebrow">Every rental</p><h2 className="h2" data-split>What’s included.</h2></div>
      <div>
        <ul className="included-list">{included.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
        <p className="section-note">Super CDW is available at AED 25/day or AED 250/month.</p>
      </div>
    </div></section>
  );
}

function Reviews() {
  return (
    <section className="section reviews light">
      <div className="wrap">
        <div className="section-head section-head-row">
          <div><p className="eyebrow">Google reviews</p><h2 className="h2" data-split>From our renters.</h2></div>
          <a className="text-link" href={reviewsLink} target="_blank" rel="noreferrer">4.6★ · 1,400+ Google reviews</a>
        </div>
        <div className="review-grid" data-reveal="stagger">{reviews.map(([name, copy]) => <figure key={name}>
          <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
          <blockquote>“{copy}”</blockquote><figcaption>{name}</figcaption>
        </figure>)}</div>
      </div>
    </section>
  );
}

function Branches() {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const active = preview ?? selected;
  return (
    <section className="section wrap" id="branches" aria-labelledby="branch-title">
      <div className="section-head"><p className="eyebrow">Branches</p><h2 id="branch-title" className="h2" data-split>Find us across the UAE.</h2></div>
      <div className="branch-grid">
        <div className="branch-list" onPointerLeave={() => setPreview(null)}>
          {branches.map(([city, branch, address], i) => (
            <button className={active === i ? 'active' : ''} key={city} aria-pressed={selected === i} type="button"
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPreview(i); }}
              onFocus={() => setPreview(i)} onBlur={() => setPreview(null)} onClick={() => setSelected(i)}>
              <span><strong>{city}</strong><span>{branch} · {address}</span></span><Icon name="up-right" />
            </button>
          ))}
        </div>
        <div className="map-card">
          <svg viewBox="45 15 436 284" role="img" aria-labelledby="map-title">
            <title id="map-title">Map of UAE branches. Highlighted branch: {branches[active][0]}</title>
            <path className="map-outline" d="M66 204 83 189 105 191 124 182 151 189 177 182 193 166 218 164 232 172 250 163 268 166 284 152 296 133 320 127 337 111 348 98 367 90 374 74 390 65 399 42 415 30 424 41 427 72 446 86 455 111 438 125 441 153 422 162 414 189 379 200 359 217 339 215 324 244 286 256 254 284 195 273 163 250 114 237Z" />
            <path className="map-lines" d="M267 166 299 180 317 193 332 225M325 124 342 146 358 149 378 200M348 98 359 118 379 124 403 149 423 162M367 90 382 108 401 103 427 72M400 43 415 56 408 77 429 95 438 125" />
            {branches.map(([city, , , x, y], i) => <g key={city} className={active === i ? 'map-dot active' : 'map-dot'}>
              <circle className="map-halo" cx={x} cy={y} r="12" /><circle cx={x} cy={y} r="4" />
            </g>)}
          </svg>
          <p className="map-caption"><i />{branches[active][0]} · {branches[active][1]}</p>
        </div>
      </div>
      <div className="branch-contacts">
        {contacts.map(([title, tel, href]) => <div key={title}><span>{title}</span><a href={href}>{tel}</a></div>)}
        <div><span>Opening hours</span><p>{hours}</p></div>
      </div>
    </section>
  );
}

function Documents() {
  return (
    <section className="documents section">
      <div className="wrap split-section">
        <div><p className="eyebrow">Documents</p><h2 className="h2" data-split>What to bring.</h2><p className="section-note">No employment letter, no bank statement, no utility bill.</p></div>
        <div className="doc-grid">
          <article><h3>UAE residents</h3><ul><li>UAE driving licence</li><li>Emirates ID</li></ul></article>
          <article><h3>Tourists</h3><ul><li>Passport</li><li>Visit visa</li><li>Home-country driving licence</li><li>International Driving Permit when required</li></ul></article>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section light faq" id="faq" aria-labelledby="faq-title"><div className="wrap split-section">
      <div><p className="eyebrow">FAQ</p><h2 id="faq-title" className="h2" data-split>Good to know.</h2></div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => <details key={question} name="rental-faq"><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}
      </div>
    </div></section>
  );
}

export default function Home() {
  const [selection, setSelection] = useState<Selection>({});
  const wide = useMedia('(min-width: 1100px) and (min-height: 640px)');
  const enquiry = useRef<HTMLHeadingElement>(null);
  const enquire: Enquire = (car, plan) => {
    setSelection((previous) => ({ car, plan, revision: (previous.revision ?? 0) + 1 }));
    enquiry.current?.focus({ preventScroll: true });
    document.getElementById('enquiry')?.scrollIntoView();
  };

  return (
    <>
      <Hero wide={wide} />
      {!wide && <section className="booking-band" aria-label="Find a car"><div className="wrap"><BookingWidget /></div></section>}
      <About /><Fleet enquire={enquire} /><Categories /><Plans enquire={enquire} /><Why />
      <Journey /><Included /><Reviews /><Branches /><Documents /><FAQ />
      <section className="final" id="enquiry" aria-labelledby="enquiry-title">
        <HeroFilm name="open-road" />
        <div className="final-curtain" aria-hidden="true" />
        <div className="wrap final-inner">
          <div className="final-copy">
            <h2 className="h2 foil" id="enquiry-title" ref={enquiry} tabIndex={-1}>Ready to hit<br />the road?</h2>
            <div className="actions"><a className="btn btn-line" href={call}>Call {phone}</a><a className="btn btn-line" href={whatsapp}>WhatsApp</a></div>
          </div>
          <Enquiry selection={selection} />
        </div>
      </section>
    </>
  );
}

