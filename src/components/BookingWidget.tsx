import { useId, useState, type FormEvent } from 'react';
import { call, locations, phone } from '../content';
import { addDays, emptyBooking, navigate, rentalDays, times, useBooking, type Booking } from '../lib/booking';
import Icon from './Icon';

export function LocationSelect({ id, value, onChange, required }: { id: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} required={required}>
      <option value="" disabled>Select airport or city</option>
      {locations.map(([city, points]) => <optgroup key={city} label={city}>
        {points.map(([point, airport]) => <option key={point} value={point}>{(airport ? 'Airport · ' : '') + point.replace(/ ?\(all locations\)/, ' — any address')}</option>)}
      </optgroup>)}
    </select>
  );
}

export function DateTime({ label, date, time, min, onDate, onTime }: {
  label: string; date: string; time: string; min: string; onDate: (v: string) => void; onTime: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="bk-field bk-when">
      <label htmlFor={id}>{label}</label>
      <div className="bk-pair">
        <input id={id} type="date" value={date} min={min} required onChange={(e) => onDate(e.target.value)} />
        <select aria-label={label + ' time'} value={time} onChange={(e) => onTime(e.target.value)}>
          {times.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
    </div>
  );
}

/** Pick-up / drop-off search, same fields as the quickdrive.ae booking card. */
export default function BookingWidget({ className = '' }: { className?: string }) {
  const { booking, setBooking } = useBooking();
  const [form, setForm] = useState<Booking>(() => booking ?? emptyBooking());
  const [error, setError] = useState('');
  const id = useId();
  const set = (patch: Partial<Booking>) => { setForm((f) => ({ ...f, ...patch })); setError(''); };
  const days = rentalDays(form);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.pickup) return setError('Choose a pick-up location.');
    if (!form.same && !form.dropoff) return setError('Choose a drop-off location.');
    if (days < 2) return setError('A minimum booking of two days is required.');
    setBooking({ ...form, dropoff: form.same ? form.pickup : form.dropoff });
    navigate('/#fleet');
  };

  return (
    <form className={'booking ' + className} onSubmit={submit} noValidate>
      <div className="bk-field bk-where">
        <label htmlFor={id + 'p'}><Icon name="pin" size={14} />Pick-up location</label>
        <LocationSelect id={id + 'p'} value={form.pickup} onChange={(pickup) => set({ pickup })} />
      </div>
      <label className="bk-same">
        <input type="checkbox" checked={form.same} onChange={(e) => set({ same: e.target.checked })} />
        <span className="bk-tick"><Icon name="check" size={13} /></span>Return car in same location
      </label>
      {!form.same && <div className="bk-field bk-where">
        <label htmlFor={id + 'd'}><Icon name="pin" size={14} />Drop-off location</label>
        <LocationSelect id={id + 'd'} value={form.dropoff} onChange={(dropoff) => set({ dropoff })} />
      </div>}
      <div className="bk-row">
        <DateTime label="Pick-up date" date={form.fromDate} time={form.fromTime} min={addDays(0)}
          onDate={(fromDate) => set({ fromDate, toDate: form.toDate <= fromDate ? addOne(fromDate, 2) : form.toDate })}
          onTime={(fromTime) => set({ fromTime })} />
        <DateTime label="Drop-off date" date={form.toDate} time={form.toTime} min={form.fromDate}
          onDate={(toDate) => set({ toDate })} onTime={(toTime) => set({ toTime })} />
        <button className="btn btn-orange bk-go" type="submit">Search cars <Icon name="right" /></button>
      </div>
      <p className="bk-note" aria-live="polite">
        {error ? <span className="bk-error">{error}</span>
          : <>{days > 0 ? <strong>{days} day{days > 1 ? 's' : ''}</strong> : null} Or call us directly: <a href={call}>{phone}</a> — a real person answers, not a bot.</>}
      </p>
    </form>
  );
}

function addOne(iso: string, n: number) {
  const d = new Date(iso + 'T00:00');
  d.setDate(d.getDate() + n);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
