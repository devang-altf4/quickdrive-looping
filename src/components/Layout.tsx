import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { branches, call, phone, socials, whatsapp } from '../content';
import { motionQuery, reducedMotion } from './Motion';
import Icon from './Icon';
import { navigate } from '../lib/booking';

const links = [['Fleet', '/#fleet'], ['Plans', '/#plans'], ['Why us', '/#why-us'], ['Branches', '/#branches'], ['FAQ', '/#faq']];
const route = (href: string, after?: () => void) => (e: MouseEvent) => { e.preventDefault(); after?.(); navigate(href); };

export function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let last = Math.max(0, window.scrollY);
    const sync = () => {
      const y = Math.max(0, window.scrollY);
      bar.current?.classList.toggle('is-solid', y > 60);
      if (open || y < 180 || y !== last) bar.current?.classList.toggle('is-hidden', !open && y > 180 && y > last);
      last = y;
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [open]);

  const navLinks = links.map(([label, href]) => <a key={href} href={href} onClick={route(href, () => setOpen(false))}>{label}</a>);
  return (
    <header className="site-header" ref={bar}>
      <div className="header-bar wrap">
        <a className="logo" href="/" aria-label="Quick Drive, home" onClick={route('/', () => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); })}>
          <img src="/img/qd-logo-light.svg" width="118" height="40" alt="" />
        </a>
        <nav className="nav" aria-label="Main navigation">{navLinks}</nav>
        <div className="header-actions">
          <a href={whatsapp} className="btn btn-line btn-sm">WhatsApp</a>
          <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div>
      <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" hidden={!open}>{navLinks}</nav>
    </header>
  );
}

export function Intro() {
  const [show, setShow] = useState(() => {
    if (reducedMotion() || location.hash) return false;
    try { return !sessionStorage.getItem('qd-intro'); } catch { return true; }
  });
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!show || !root.current) return;
    const finish = () => {
      try { sessionStorage.setItem('qd-intro', '1'); } catch { /* Storage is optional. */ }
      document.documentElement.classList.remove('intro-running');
      setShow(false);
    };
    const preference = matchMedia(motionQuery);
    const sync = () => { if (!preference.matches) finish(); };
    preference.addEventListener('change', sync);
    window.addEventListener('pointerdown', finish, { once: true });
    window.addEventListener('keydown', finish, { once: true });
    document.documentElement.classList.add('intro-running');
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: finish })
        .from('.intro-mark', { clipPath: 'inset(0 100% 0 0)', duration: 0.75, ease: 'power3.inOut' })
        .from('.intro-letters span', { yPercent: 110, duration: 0.55, stagger: 0.035, ease: 'expo.out' }, 0.35)
        .to('.intro-seam', { scaleY: 1, duration: 0.65, ease: 'expo.inOut' }, 0.6)
        .to('.intro-brand', { opacity: 0, y: -12, duration: 0.25 }, 1.22)
        .to('.intro-door.left', { xPercent: -102, duration: 1, ease: 'expo.inOut' }, 1.4)
        .to('.intro-door.right', { xPercent: 102, duration: 1, ease: 'expo.inOut' }, 1.4)
        .to('.intro-seam', { opacity: 0, duration: 0.24 }, 1.4);
    }, root);
    return () => {
      ctx.revert();
      preference.removeEventListener('change', sync);
      window.removeEventListener('pointerdown', finish);
      window.removeEventListener('keydown', finish);
      document.documentElement.classList.remove('intro-running');
    };
  }, [show]);
  return show && (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro-door left" /><div className="intro-door right" /><div className="intro-seam" />
      <div className="intro-brand">
        <img className="intro-mark" src="/img/qd-mark.svg" alt="" />
        <div className="intro-letters">{Array.from('QUICK DRIVE', (letter, i) => <span key={i}>{letter === ' ' ? '\u00a0' : letter}</span>)}</div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div><img className="footer-logo" src="/img/qd-logo-light.svg" alt="Quick Drive" /><p>Rent smart, drive easy.</p></div>
        <div><h2>Branches</h2>{branches.map(([city]) => <a key={city} href="/#branches" onClick={route('/#branches')}>{city}</a>)}</div>
        <div><h2>Contact</h2><a href={call}>{phone}</a><a href="mailto:info@quickdrive.ae">info@quickdrive.ae</a><a href={whatsapp}>WhatsApp</a></div>
        <div><h2>Socials</h2>{socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>
      </div>
      <div className="footer-word wrap" aria-hidden="true">{Array.from('QUICK DRIVE', (c, i) => <span className="foil" key={i}>{c === ' ' ? '\u00a0' : c}</span>)}</div>
      <div className="wrap footer-base"><span>© 2026 Quick Drive Car Rentals LLC</span><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top <Icon name="up" size={13} /></a></div>
    </footer>
  );
}

export function MobileActions() {
  return <nav className="mobile-actions" aria-label="Quick contact"><a href={call}>Call</a><a href={whatsapp}>WhatsApp</a></nav>;
}

