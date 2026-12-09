import { createContext, useContext, useState, type ReactNode } from 'react';
import { fleet } from '../content';

export type Booking = {
  pickup: string; dropoff: string; same: boolean;
  fromDate: string; fromTime: string; toDate: string; toTime: string;
};

const pad = (n: number) => String(n).padStart(2, '0');
export const isoDay = (date: Date) => date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
export function addDays(days: number) { const d = new Date(); d.setDate(d.getDate() + days); return isoDay(d); }

export const emptyBooking = (): Booking => ({
  pickup: '', dropoff: '', same: true, fromDate: addDays(1), fromTime: '10:00', toDate: addDays(3), toTime: '10:00',
});

/** Whole rental days between pickup and return, rounding any extra hours up. */
export function rentalDays(b: Booking) {
  const from = new Date(b.fromDate + 'T' + b.fromTime);
  const to = new Date(b.toDate + 'T' + b.toTime);
  const ms = to.getTime() - from.getTime();
  if (!Number.isFinite(ms) || ms <= 0) return 0;
  return Math.max(1, Math.ceil(ms / 86400000 - 0.04));
}

type Rates = readonly [number, number, number];
/** Same tiers as quickdrive.ae: daily under a week, weekly rate under a month, monthly rate after. */
export function rentalPrice(rates: Rates, days: number) {
  if (days >= 30) return Math.round((rates[2] / 30) * days);
  if (days >= 7) return Math.round((rates[1] / 7) * days);
  return rates[0] * days;
}

export const times = Array.from({ length: 48 }, (_, i) => pad(Math.floor(i / 2)) + ':' + (i % 2 ? '30' : '00'));
export const formatDay = (iso: string) => new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const carBySlug = (slug: string) => fleet.find((car) => car[4] === slug);

const Ctx = createContext<{ booking: Booking | null; setBooking: (b: Booking | null) => void }>({ booking: null, setBooking: () => {} });
export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Booking | null>(null);
  return <Ctx.Provider value={{ booking, setBooking }}>{children}</Ctx.Provider>;
}
export const useBooking = () => useContext(Ctx);

// Minimal client-side routing: "/" and "/cars/<slug>".
export function navigate(href: string) {
  const url = new URL(href, location.href);
  if (url.pathname === location.pathname) {
    history.pushState(null, '', url.pathname + url.hash);
    // Let React and ScrollTrigger settle first, or the refresh cancels the scroll.
    if (url.hash) setTimeout(() => {
      const el = document.querySelector<HTMLElement>(url.hash);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
    }, 120);
    return;
  }
  history.pushState(null, '', url.pathname + url.hash);
  window.dispatchEvent(new Event('qd:navigate'));
}
