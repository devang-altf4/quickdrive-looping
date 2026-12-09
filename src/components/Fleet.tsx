import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { carTypes, fleet, number, periods, sorts, type Period } from '../content';
import { formatDay, navigate, rentalDays, rentalPrice, useBooking } from '../lib/booking';
import Icon from './Icon';

type Car = typeof fleet[number];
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

function Rail({ cars, period, days }: { cars: readonly Car[]; period: Period; days: number }) {
  const [active, setActive] = useState(0);
  const pin = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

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
    const next = active === cars.length - 1 && direction < 0
      ? Array.from(track.current!.children).findLastIndex((child) => (child as HTMLElement).offsetLeft < (track.current!.scrollWidth - viewport.current!.clientWidth) - 8)
      : active + direction;
    move(Math.max(0, next));
  };

  return (
    <div className="rail-pin" ref={pin}>
      <div className="wrap rail-head">
        <p className="rail-count">{cars.length} car{cars.length === 1 ? '' : 's'}{days ? ' · prices for ' + days + ' days' : ''}</p>
        <div className="rail-nav">
          <button type="button" disabled={active === 0} aria-label="Previous car" onClick={() => adjacent(-1)}><Icon name="left" /></button>
          <span>{String(active + 1).padStart(2, '0')} / {String(cars.length).padStart(2, '0')}</span>
          <button type="button" disabled={active === cars.length - 1} aria-label="Next car" onClick={() => adjacent(1)}><Icon name="right" /></button>
        </div>
      </div>
      <div className="rail-viewport" ref={viewport}>
        <div className="rail-track" ref={track}>
          {cars.map(([car, category, seats, rates, slug], i) => (
            <article className="rail-card" key={slug} onFocus={(event) => {
              if (!trigger.current || !event.currentTarget.matches(':focus-within') || !event.target.matches(':focus-visible')) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              if (bounds.left < 0 || bounds.right > window.innerWidth) move(i, true);
            }}>
              <a className="rail-media" href={'/cars/' + slug} onClick={(e) => { e.preventDefault(); navigate('/cars/' + slug); }} tabIndex={-1} aria-hidden="true">
                <img src={'/fleet/' + slug + '-800.webp'} srcSet={'/fleet/' + slug + '-800.webp 800w, /fleet/' + slug + '-1600.webp 1600w'}
                  sizes="(min-width: 900px) 510px, 86vw" alt="" width="800" height="500" loading={i < 3 ? 'eager' : 'lazy'} />
                <span className="car-category">{carTypes[category] ?? category} · {seats} seats</span>
              </a>
              <div className="rail-info">
                <h3><a href={'/cars/' + slug} onClick={(e) => { e.preventDefault(); navigate('/cars/' + slug); }}>{car}</a></h3>
                <p className="rail-specs">Automatic · Petrol · {seats} seats · 2 bags</p>
                <div className="rail-rate">
                  {days ? <p><small>AED</small> <Price amount={rentalPrice(rates, days)} /><small> total</small></p>
                    : <p><small>AED</small> <Price amount={rates[periods.indexOf(period)]} /><small> / {['day', 'week', 'month'][periods.indexOf(period)]}</small></p>}
                  <a className="btn btn-orange btn-sm" href={'/cars/' + slug} onClick={(e) => { e.preventDefault(); navigate('/cars/' + slug); }}>Book now <Icon name="right" /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const types = Array.from(new Set(fleet.map((car) => car[1])));
const brands = Array.from(new Set(fleet.map(([name]) => name.split(' ')[0]))).sort();
const seatOptions = Array.from(new Set(fleet.map((car) => car[2]))).sort();

export default function Fleet({ enquire }: { enquire: Enquire }) {
  const { booking, setBooking } = useBooking();
  const [period, setPeriod] = useState<Period>('Daily');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState<typeof sorts[number]>('Featured');
  const [type, setType] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [brand, setBrand] = useState<string[]>([]);
  const [seats, setSeats] = useState<number[]>([]);
  const days = booking ? rentalDays(booking) : 0;

  const cars = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = fleet.filter(([name, category, seat, rates]) =>
      (!q || name.toLowerCase().includes(q)) && (!type || category === type)
      && (!min || rates[0] >= Number(min)) && (!max || rates[0] <= Number(max))
      && (!brand.length || brand.includes(name.split(' ')[0])) && (!seats.length || seats.includes(seat)));
    const by = { 'Daily (low to high)': [0, 1], 'Daily (high to low)': [0, -1], 'Weekly (low to high)': [1, 1], 'Monthly (low to high)': [2, 1] } as const;
    if (sort !== 'Featured') { const [k, dir] = by[sort]; list.sort((a, b) => (a[3][k] - b[3][k]) * dir); }
    return list;
  }, [query, type, min, max, brand, seats, sort]);
  const signature = cars.map((car) => car[4]).join() + '|' + days;
  useEffect(() => { requestAnimationFrame(() => ScrollTrigger.refresh()); }, [signature]);

  const toggle = <T,>(list: T[], value: T, set: (v: T[]) => void) => set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  const reset = () => { setQuery(''); setDraft(''); setType(''); setMin(''); setMax(''); setBrand([]); setSeats([]); setSort('Featured'); };
  const extra = brand.length + seats.length;

  return (
    <section id="fleet" className="rail light" aria-labelledby="fleet-title">
      <div className="wrap fleet-top">
        <div className="fleet-title-row">
          <div><p className="eyebrow">Quick Drive fleet</p><h2 id="fleet-title" className="h2">Find your drive.</h2></div>
          {!days && <div className="rate-switch" aria-label="Rental period" role="group">
            {periods.map((item) => <button key={item} type="button" aria-pressed={period === item} onClick={() => setPeriod(item)}>{item}</button>)}
          </div>}
        </div>
        {booking && <div className="trip-chip">
          <Icon name="calendar" />
          <span><strong>{booking.pickup}</strong>{booking.dropoff !== booking.pickup ? ' to ' + booking.dropoff : ''} · {formatDay(booking.fromDate)} {booking.fromTime} – {formatDay(booking.toDate)} {booking.toTime} · {days} days</span>
          <button type="button" onClick={() => setBooking(null)}>Clear</button>
        </div>}
        <form className="fleet-tools" role="search" onSubmit={(e) => { e.preventDefault(); setQuery(draft); }}>
          <label className="ft-search"><Icon name="search" /><span className="sr-only">Search by fleet name</span>
            <input type="search" placeholder="Search by fleet name" value={draft} onChange={(e) => { setDraft(e.target.value); setQuery(e.target.value); }} /></label>
          <button className="btn btn-orange ft-find" type="submit">Find your car</button>
          <label className="ft-select"><span className="sr-only">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>{sorts.map((s) => <option key={s} value={s}>Sort: {s}</option>)}</select></label>
          <label className="ft-select"><span className="sr-only">Car type</span>
            <select value={type} onChange={(e) => setType(e.target.value)}><option value="">Car type: all</option>{types.map((t) => <option key={t} value={t}>{carTypes[t] ?? t}</option>)}</select></label>
          <details className="ft-pop">
            <summary>Price{min || max ? ' · set' : ''}<Icon name="chevron" size={14} /></summary>
            <div className="ft-panel">
              <p>Daily price (AED)</p>
              <div className="ft-range">
                <input type="number" inputMode="numeric" placeholder="Minimum" value={min} onChange={(e) => setMin(e.target.value)} aria-label="Minimum daily price" />
                <input type="number" inputMode="numeric" placeholder="Maximum" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Maximum daily price" />
              </div>
              <button type="button" className="text-link" onClick={() => { setMin(''); setMax(''); }}>Reset</button>
            </div>
          </details>
          <details className="ft-pop ft-more">
            <summary><Icon name="sliders" />More filters{extra ? ' · ' + extra : ''}</summary>
            <div className="ft-panel">
              <p>Car brand</p>
              <div className="ft-chips">{brands.map((b) => <button type="button" key={b} aria-pressed={brand.includes(b)} onClick={() => toggle(brand, b, setBrand)}>{b}</button>)}</div>
              <p>No. of seats</p>
              <div className="ft-chips">{seatOptions.map((n) => <button type="button" key={n} aria-pressed={seats.includes(n)} onClick={() => toggle(seats, n, setSeats)}>{n} seater</button>)}</div>
              <button type="button" className="text-link" onClick={reset}>Clear filters</button>
            </div>
          </details>
        </form>
      </div>
      {cars.length ? <Rail key={signature} cars={cars} period={period} days={days} />
        : <div className="wrap fleet-empty"><p>No cars match those filters.</p><button className="btn btn-line btn-sm" type="button" onClick={reset}>Clear filters</button></div>}
      <p className="wrap rail-note">Refundable deposit from AED 500 · Salik AED 5 per gate · Minimum booking two days · Seasonal rates may vary
        <button type="button" className="text-link" onClick={() => enquire(undefined, period)}>Not sure? Ask us</button></p>
    </section>
  );
}
