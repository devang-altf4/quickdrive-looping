// POST /api/lead: the car page's booking form. Checks the request, prices the rental from the catalogue
// (never trusting the browser's total) and forwards it to the Quick Drive CRM with the source secret, which
// never reaches the browser. The CRM then sends the quote and photo on WhatsApp.
import catalog from './_catalog.json' with { type: 'json' };

const cars = new Map(catalog.fleet.map(([name, type, seats, rates, slug]) => [slug, { name, type, seats, rates, slug }]));
const extras = new Map(catalog.extras.map(([label, daily, monthly]) => [label, { label, daily, monthly }]));
const failed = 'We could not confirm your booking. Please try again or message us on WhatsApp.';
// Defaults so the form works even before the Vercel variables are set. The public key is the CRM's browser key:
// it is meant to be public and only works from the origins the CRM allows for this source.
const CRM_URL = process.env.CRM_URL || 'https://quickdrive-crm.axtrait.com';
const PUBLIC_KEY = process.env.CRM_PUBLIC_KEY || 'qd_pub_Nx1sfHrpAr6TaEsT';

function reply(res, status, message) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ ok: status === 200, ...(message && { message }) }));
}

const clean = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

async function readBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 8192) throw new Error('too large'); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

/** "2026-12-12T10:00" typed in the UAE → an ISO instant (UAE is UTC+4 all year). */
function dubaiIso(local) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return null;
  const d = new Date(local + ':00+04:00');
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Same tiers as quickdrive.ae: daily under a week, weekly rate under a month, monthly rate after. */
function price(rates, days) {
  if (days >= 30) return { tier: 'monthly', rate: rates[2], total: Math.round((rates[2] / 30) * days) };
  if (days >= 7) return { tier: 'weekly', rate: rates[1], total: Math.round((rates[1] / 7) * days) };
  return { tier: 'daily', rate: rates[0], total: rates[0] * days };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return reply(res, 405, 'Method not allowed.');
  const origin = req.headers.origin;
  const site = process.env.SITE_ORIGIN;
  const sameHost = req.headers.host && origin === `https://${req.headers.host}`;
  if (origin !== site && !sameHost && !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin || '')) return reply(res, 403, 'Open the Quick Drive page to book.');
  const key = req.headers['idempotency-key'];
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(key || '')) return reply(res, 400, 'Reload the page and try again.');
  let input;
  try { input = await readBody(req); } catch { return reply(res, 400, 'Invalid booking.'); }
  if (!input || typeof input !== 'object' || input.website) return reply(res, 400, 'Invalid booking.');

  const name = clean(input.name, 80);
  const raw = clean(input.phone, 25).replace(/[\s().-]/g, '');
  const uae = /^(?:0)?(5\d{8})$/.exec(raw);
  const phone = uae ? `+971${uae[1]}` : raw.replace(/^00/, '+').replace(/^971(?=5\d{8}$)/, '+971');
  if (name.length < 2 || !/^\+[1-9]\d{7,14}$/.test(phone)) return reply(res, 400, 'Enter your full name and a valid WhatsApp number (with country code if outside the UAE).');
  if (input.consent !== true) return reply(res, 400, 'Please agree to be contacted on WhatsApp.');
  const car = cars.get(clean(input.car, 60));
  if (!car) return reply(res, 400, 'Choose a car from the fleet.');
  const pickupLocation = clean(input.pickupLocation, 120);
  const dropoffLocation = clean(input.dropoffLocation, 120) || pickupLocation;
  const from = dubaiIso(clean(input.pickupAt, 16));
  const to = dubaiIso(clean(input.returnAt, 16));
  if (!pickupLocation || !from || !to || to <= from) return reply(res, 400, 'Check the pick-up and return details.');
  const days = Math.max(1, Math.ceil((to - from) / 86400000 - 0.04));
  if (days < 2) return reply(res, 400, 'A minimum booking of two days is required.');

  const quote = price(car.rates, days);
  const picked = (Array.isArray(input.extras) ? input.extras : []).map((l) => extras.get(l)).filter(Boolean).slice(0, 5);
  const extraLines = picked.map((x) => ({ key: x.label.toLowerCase().replace(/[^a-z]+/g, '-'), label: x.label, total: days >= 30 ? Math.ceil(days / 30) * x.monthly : days * x.daily }));
  const total = quote.total + extraLines.reduce((s, x) => s + x.total, 0);
  const landing = site || `https://${req.headers.host}`;

  const payload = {
    name, phone, source: 'website_form', pageUrl: clean(input.pageUrl, 900) || landing,
    interest: {
      kind: 'rental', ref: car.slug, name: car.name, price: total,
      link: new URL(`/cars/${car.slug}`, landing).href,
      photo: new URL(`/fleet/${car.slug}-800.jpg`, landing).href,
      details: `${car.type} · ${car.seats} seats · automatic`,
    },
    rental: {
      carSlug: car.slug, pickupLocation, dropoffLocation, pickupAt: from.toISOString(), returnAt: to.toISOString(),
      days, tier: quote.tier, rate: quote.rate, total, deposit: 1000, extras: extraLines,
    },
  };
  const clientIp = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? '').split(',')[0].trim();
  try {
    const secret = process.env.CRM_SOURCE_KEY;
    const endpoint = new URL('/api/v1/leads/inbound', CRM_URL);
    if (!secret) endpoint.searchParams.set('key', PUBLIC_KEY);
    const crm = await fetch(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(12000),
      headers: {
        'Content-Type': 'application/json', 'Idempotency-Key': key,
        ...(secret ? { Authorization: `Bearer ${secret}` } : { Origin: origin || 'https://quickdrive-demo-v2.vercel.app' }),
        ...(clientIp && { 'X-Client-IP': clientIp.slice(0, 60) }),
      },
      body: JSON.stringify(payload),
    });
    const result = await crm.json().catch(() => ({}));
    if (crm.ok && result.ok === true && result.leadId) return reply(res, 200);
    if (crm.status === 400 && result.fields?.phone) return reply(res, 400, 'Check the WhatsApp number and country code.');
    if (crm.status === 429) return reply(res, 429, 'Too many attempts. Please wait a minute and try again.');
    console.error('CRM rejected booking', crm.status, JSON.stringify(result).slice(0, 300));
  } catch (error) {
    console.error('CRM unavailable', error?.message);
  }
  return reply(res, 503, failed);
}
