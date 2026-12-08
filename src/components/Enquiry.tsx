import { useState, type FormEvent } from 'react';
import { branches, fleet, periods } from '../content';
import type { Enquire } from './Fleet';

export type Selection = { car?: string; plan?: NonNullable<Parameters<Enquire>[1]>; revision?: number };
const emirates = [...branches.map(([city]) => city), 'Umm Al Quwain', 'Fujairah'];

function today() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export default function Enquiry({ selection }: { selection: Selection }) {
  const [pickup, setPickup] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Hi Quick Drive, I’d like a rental quote.',
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Pickup emirate: ' + data.get('emirate'),
      'Pickup date: ' + data.get('pickup'),
      'Return date: ' + data.get('return'),
      'Car: ' + data.get('car'),
      'Plan: ' + data.get('plan'),
    ].join('\n');
    window.open('https://wa.me/971505259245?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <h3>Booking enquiry</h3>
      <div className="form-fields">
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label><span id="label-emirate">Pickup emirate</span><select aria-labelledby="label-emirate" name="emirate" defaultValue="" required>
          <option value="" disabled>Choose an emirate</option>
          {emirates.map((city) => <option key={city}>{city}</option>)}
        </select></label>
        <label><span id="label-plan">Plan</span><select key={selection.revision} aria-labelledby="label-plan" name="plan" defaultValue={selection.plan ?? ''} required>
          <option value="" disabled>Choose a plan</option>
          {[...periods, 'Lease-to-own'].map((plan) => <option key={plan}>{plan}</option>)}
        </select></label>
        <label>Pickup date<input name="pickup" type="date" min={today()} value={pickup} onChange={(event) => setPickup(event.target.value)} required /></label>
        <label>Return date<input name="return" type="date" min={pickup || today()} required /></label>
        <label className="form-wide"><span id="label-car">Car</span><select key={selection.revision} aria-labelledby="label-car" name="car" defaultValue={selection.car ?? 'Help me choose'} required>
          <option>Help me choose</option>
          {fleet.map(([car]) => <option key={car}>{car}</option>)}
        </select></label>
      </div>
      <button className="btn btn-orange" type="submit">Send enquiry on WhatsApp <span aria-hidden="true">↗</span></button>
    </form>
  );
}

