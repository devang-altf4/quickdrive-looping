import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fleet, number, periods, type Period } from '../content';
import { motionQuery, reducedMotion } from './Motion';

export type Enquire = (car?: string, plan?: Period | 'Lease-to-own') => void;

function Price({ amount }: { amount: number }) {
  const text = useRef<HTMLElement>(null);
  const value = useRef({ amount });
  const initial = useRef(amount);
  useLayoutEffect(() => {
    const el = text.current!;
    if (reducedMotion()) {
      value.current.amount = amount;
      el.textContent = number.format(amount);
      return;
    }
    const tween = gsap.to(value.current, {
      amount, duration: 0.46, ease: 'power2.out',
      onUpdate: () => { el.textContent = number.format(Math.round(value.current.amount)); },
    });
    return () => { tween.kill(); };
  }, [amount]);
  return <strong ref={text}>{number.format(initial.current)}</strong>;
}

export default function Fleet({ enquire }: { enquire: Enquire }) {
  const [period, setPeriod] = useState<Period>('Daily');
  const [active, setActive] = useState(0);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const index = periods.indexOf(period);

  useLayoutEffect(() => {
    const row = track.current!;
    const frame = viewport.current!;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (min-height: 620px) and ' + motionQuery, () => {
      frame.classList.add('is-pinned');
      frame.scrollLeft = 0;
      const distance = () => Math.max(1, row.scrollWidth - frame.clientWidth);
      const skew = { value: 0 };
      const setSkew = gsap.quickSetter(row.querySelectorAll('.rail-card'), 'skewX', 'deg');
      const settle = gsap.quickTo(skew, 'value', { duration: 0.38, ease: 'power3.out', onUpdate: () => setSkew(skew.value) });
      const tween = gsap.to(row, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: pin.current, pin: true, start: 'top top', end: () => '+=' + distance(),
          scrub: 0.36, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => {
            const cards = Array.from(row.children) as HTMLElement[];
            const offset = self.progress * distance();
            const next = self.progress > 0.996 ? cards.length - 1 :
              cards.findLastIndex((card) => card.offsetLeft <= offset + cards[0].offsetLeft + 8);
            setActive(Math.max(0, next));
            skew.value = gsap.utils.clamp(-5, 5, self.getVelocity() / -370);
            settle(0, skew.value);
          },
        },
      });
      trigger.current = tween.scrollTrigger ?? null;
      return () => {
        trigger.current = null;
        frame.classList.remove('is-pinned');
        row.querySelectorAll<HTMLElement>('.rail-card').forEach((card) => card.style.removeProperty('transform'));
      };
    });
    const report = () => {
      if (trigger.current) return;
      const cards = Array.from(row.children) as HTMLElement[];
      const max = frame.scrollWidth - frame.clientWidth;
      setActive(max > 0 && frame.scrollLeft >= max - 6 ? cards.length - 1 :
        Math.max(0, cards.findLastIndex((card) => card.offsetLeft <= frame.scrollLeft + cards[0].offsetLeft + 12)));
    };
    frame.addEventListener('scroll', report, { passive: true });
    return () => { frame.removeEventListener('scroll', report); mm.revert(); };
  }, []);

  const move = (target: number, immediate = false) => {
    const frame = viewport.current!;
    const row = track.current!;
    const cards = row.children;
    const card = cards[target] as HTMLElement | undefined;
    if (!card) return;
    const max = row.scrollWidth - frame.clientWidth;
    const offset = Math.min(max, card.offsetLeft - (cards[0] as HTMLElement).offsetLeft);
    const behavior = reducedMotion() || immediate ? 'instant' : 'smooth';
    const st = trigger.current;
    if (st) {
      frame.scrollLeft = 0;
      window.scrollTo({ top: st.start + offset, behavior });
    } else frame.scrollTo({ left: offset, behavior });
  };
  const adjacent = (direction: number) => {
    const next = active === fleet.length - 1 && direction < 0
      ? Array.from(track.current!.children).findLastIndex((child) => (child as HTMLElement).offsetLeft < (track.current!.scrollWidth - viewport.current!.clientWidth) - 8)
      : active + direction;
    move(Math.max(0, next));
  };

  return (
    <section id="fleet" className="rail" aria-labelledby="fleet-title">
      <div className="rail-pin" ref={pin}>
        <div className="wrap rail-head">
          <div><p className="eyebrow">Quick Drive fleet</p><h2 id="fleet-title" className="h2">Find your drive.</h2></div>
          <div className="rail-controls">
            <div className="rate-switch" aria-label="Rental period" role="group">
              {periods.map((item) => <button key={item} type="button" aria-pressed={period === item} onClick={() => setPeriod(item)}>{item}</button>)}
            </div>
            <div className="rail-nav">
              <button type="button" disabled={active === 0} aria-label="Previous car" onClick={() => adjacent(-1)}>←</button>
              <span>{String(active + 1).padStart(2, '0')} / {fleet.length}</span>
              <button type="button" disabled={active === fleet.length - 1} aria-label="Next car" onClick={() => adjacent(1)}>→</button>
            </div>
          </div>
        </div>
        <div className="rail-viewport" ref={viewport}>
          <div className="rail-track" ref={track}>
            {fleet.map(([car, category, seats, rates, slug], i) => (
              <article className="rail-card" key={slug} onFocus={(event) => {
                if (!trigger.current || !event.currentTarget.matches(':focus-within') || !event.target.matches(':focus-visible')) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                if (bounds.left < 0 || bounds.right > window.innerWidth) move(i, true);
              }}>
                <div className="rail-media">
                  <img src={'/fleet/' + slug + '-800.webp'} srcSet={'/fleet/' + slug + '-800.webp 800w, /fleet/' + slug + '-1600.webp 1600w'}
                    sizes="(min-width: 900px) 510px, 86vw" alt={car} width="800" height="500" loading={i < 3 ? 'eager' : 'lazy'} />
                  <span className="car-category">{category} · {seats} seats</span>
                </div>
                <div className="rail-info">
                  <h3>{car}</h3>
                  <div className="rail-rate"><p><small>AED</small> <Price amount={rates[index]} /><small> / {['day', 'week', 'month'][index]}</small></p>
                    <button className="btn btn-line btn-sm" type="button" onClick={() => enquire(car, period)}>Hire now <span aria-hidden="true">↗</span></button></div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="wrap rail-note">Refundable deposit from AED 500 · Salik AED 5 per gate · Seasonal rates may vary</p>
      </div>
    </section>
  );
}

