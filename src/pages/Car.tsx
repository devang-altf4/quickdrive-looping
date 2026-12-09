import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';
import { bookingIncludes, call, carCopy, carTypes, extras, fleet, mileage, number, phone, policies, reviewsLink } from '../content';
import { DateTime, LocationSelect } from '../components/BookingWidget';
import Icon, { type IconName } from '../components/Icon';
import { addDays, carBySlug, emptyBooking, formatDay, navigate, rentalDays, rentalPrice, useBooking, type Booking } from '../lib/booking';

const go = (href: string) => (e: MouseEvent) => { e.preventDefault(); navigate(href); };

export default function Car({ slug }: { slug: string }) {
  const car = carBySlug(slug);
  const { booking, setBooking } = useBooking();
  const [form, setForm] = useState<Booking>(() => booking ?? emptyBooking());
  const [picked, setPicked] = useState<number[]>([]);
  const [error, setError] = useState('');
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  useEffect(() => { document.title = car ? 'Rent ' + car[0] + ' in Dubai | Quick Drive' : 'Car not found | Quick Drive'; }, [car]);

  if (!car) {
    return <section className="wrap section car-missing"><h1 className="h2">Car not found.</h1>
      <a className="btn btn-orange" href="/#fleet" onClick={go('/#fleet')}>Browse the fleet <Icon name="right" /></a></section>;
  }
  const [name, category, seats, rates] = car;
  const copy = carCopy[slug];
  const days = rentalDays(form);
  const base = days ? rentalPrice(rates, days) : 0;
  const monthly = days >= 30;
  const extraCost = picked.reduce((sum, i) => sum + (monthly ? Math.ceil(days / 30) * extras[i][2] : days * extras[i][1]), 0);
  const total = base + extraCost;
  const set = (patch: Partial<Booking>) => { setForm((f) => ({ ...f, ...patch })); setError(''); };
  const similar = fleet.filter((c) => c[4] !== slug && c[1] === category).concat(fleet.filter((c) => c[4] !== slug && c[1] !== category)).slice(0, 3);

  const specs: [IconName, string][] = [
    ['seat', seats + ' seater'], ['gear', 'Automatic'], ['fuel', 'Petrol'], ['bag', '2 bags'], ['door', '4 doors'], ['road', 'Fuel: same to same'],
  ];

  const book = (event: FormEvent) => {
    event.preventDefault();
    if (!form.pickup) return setError('Choose a pick-up location.');
    if (!form.same && !form.dropoff) return setError('Choose a drop-off location.');
    if (days < 2) return setError('A minimum booking of two days is required.');
    const b = { ...form, dropoff: form.same ? form.pickup : form.dropoff };
    setBooking(b);
    const message = [
      'Hi Quick Drive, I’d like to book the ' + name + '.',
      'Pick-up: ' + b.pickup + ', ' + formatDay(b.fromDate) + ' ' + b.fromTime,
      'Drop-off: ' + b.dropoff + ', ' + formatDay(b.toDate) + ' ' + b.toTime,
      'Days: ' + days,
      picked.length ? 'Extras: ' + picked.map((i) => extras[i][0]).join(', ') : '',
      'Estimated total: AED ' + number.format(total),
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/971505259245?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="car-page light">
      <div className="wrap car-crumbs">
        <a href="/" onClick={go('/')}>Home</a><span>/</span><a href="/#fleet" onClick={go('/#fleet')}>Our fleet</a><span>/</span><span aria-current="page">{name}</span>
      </div>
      <section className="wrap car-hero">
        <div className="car-gallery">
          <img src={'/fleet/' + slug + '-1600.webp'} alt={name} width="1600" height="1000" />
          <span className="car-category">{carTypes[category] ?? category} · Automatic</span>
        </div>
        <div className="car-head">
          <p className="eyebrow">Automatic · {carTypes[category] ?? category}</p>
          <h1 className="car-name">{name}</h1>
          <a className="car-rating" href={reviewsLink} target="_blank" rel="noreferrer"><span className="stars" aria-hidden="true">★★★★★</span> 4.6 on Google · 1,400+ reviews</a>
          <div className="car-rates">
            {(['Daily', 'Weekly', 'Monthly'] as const).map((label, i) => <div key={label}>
              <span>{label}</span><strong>AED {number.format(rates[i])}</strong><small>{mileage[i]}</small>
            </div>)}
          </div>
          <ul className="car-specs">{specs.map(([icon, text]) => <li key={text}><Icon name={icon} size={18} />{text}</li>)}</ul>
          <div className="actions">
            <a className="btn btn-orange" href="#book">Book this car <Icon name="down" /></a>
            <a className="btn btn-line" href={'https://wa.me/971505259245?text=' + encodeURIComponent('I’m interested in the ' + name)}>WhatsApp</a>
            <a className="btn btn-line" href={call}>Call now</a>
          </div>
        </div>
      </section>

      <section className="wrap car-body">
        <div className="car-main">
          {copy && <div className="car-block"><h2>About the {name}</h2><p>{copy.intro}</p>
            <ul className="tick-list">{copy.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul></div>}
          <div className="car-block"><h2>Your booking includes</h2>
            <ul className="tick-list two">{bookingIncludes.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul></div>
          <div className="car-block"><h2>Rental prices</h2>
            <table className="car-table">
              <thead><tr><th>Plan</th><th>Price</th><th>Mileage included</th></tr></thead>
              <tbody>{(['Daily', 'Weekly', 'Monthly'] as const).map((label, i) => <tr key={label}>
                <td>{label}</td><td>AED {number.format(rates[i])} / {['day', 'week', 'month'][i]}</td><td>{mileage[i]}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <div className="car-block faq-list">
            {policies.map(([title, lines]) => <details key={title} name="car-policy"><summary>{title}<span aria-hidden="true" /></summary>
              <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul></details>)}
          </div>
        </div>

        <aside className="car-book" id="book">
          <form onSubmit={book} noValidate>
            <h2>Book the {name}</h2>
            <div className="bk-field"><label htmlFor="cb-pick">Pick-up location</label>
              <LocationSelect id="cb-pick" value={form.pickup} onChange={(pickup) => set({ pickup })} /></div>
            <label className="bk-same"><input type="checkbox" checked={form.same} onChange={(e) => set({ same: e.target.checked })} />
              <span className="bk-tick"><Icon name="check" size={13} /></span>Return to the same location</label>
            {!form.same && <div className="bk-field"><label htmlFor="cb-drop">Drop-off location</label>
              <LocationSelect id="cb-drop" value={form.dropoff} onChange={(dropoff) => set({ dropoff })} /></div>}
            <DateTime label="From" date={form.fromDate} time={form.fromTime} min={addDays(0)} onDate={(fromDate) => set({ fromDate })} onTime={(fromTime) => set({ fromTime })} />
            <DateTime label="To" date={form.toDate} time={form.toTime} min={form.fromDate} onDate={(toDate) => set({ toDate })} onTime={(toTime) => set({ toTime })} />
            <div className="cb-line"><span>Rental price for {days || 0} day{days === 1 ? '' : 's'}</span><strong>AED {number.format(base)}</strong></div>
            <fieldset className="cb-extras"><legend>Extras &amp; add-ons</legend>
              {extras.map(([label, daily, month, note], i) => <label key={label}>
                <input type="checkbox" checked={picked.includes(i)} onChange={() => setPicked((p) => p.includes(i) ? p.filter((x) => x !== i) : [...p, i])} />
                <span className="bk-tick"><Icon name="check" size={13} /></span>
                <span>{label}{note && <small>{note}</small>}</span><em>AED {daily}/day · {month}/mo</em>
              </label>)}
            </fieldset>
            <div className="cb-line"><span>Refundable deposit</span><span>AED 1,000</span></div>
            <div className="cb-line cb-total"><span>Estimated total</span><strong>AED {number.format(total)}</strong></div>
            {error && <p className="bk-error" role="alert">{error}</p>}
            <button className="btn btn-orange" type="submit">Book now on WhatsApp</button>
            <p className="cb-note">Free cancellation up to 24 hours before pickup. Or call <a href={call}>{phone}</a>.</p>
          </form>
        </aside>
      </section>

      <section className="wrap section car-similar">
        <div className="section-head"><p className="eyebrow">Similar models</p><h2 className="h2">You may also like.</h2></div>
        <div className="similar-grid">{similar.map(([n, c, s, r, sl]) => <a key={sl} className="similar-card" href={'/cars/' + sl} onClick={go('/cars/' + sl)}>
          <img src={'/fleet/' + sl + '-800.webp'} alt="" loading="lazy" width="800" height="500" />
          <div><h3>{n}</h3><p>{carTypes[c] ?? c} · {s} seats</p><p className="similar-rate">AED {r[0]} <small>/ day</small><Icon name="right" /></p></div>
        </a>)}</div>
      </section>
    </div>
  );
}
