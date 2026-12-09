import { Footer, Header, Intro, MobileActions } from './components/Layout';
import { usePageMotion } from './components/Motion';
import { useEffect, useState } from 'react';
import Home from './pages/Home';
import Car from './pages/Car';
import { BookingProvider } from './lib/booking';

const current = () => location.pathname;

export default function App() {
  const [path, setPath] = useState(current);
  useEffect(() => {
    const sync = () => setPath(current());
    window.addEventListener('popstate', sync);
    window.addEventListener('qd:navigate', sync);
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('qd:navigate', sync); };
  }, []);
  useEffect(() => {
    if (path === '/') document.title = 'Quick Drive — Rent a car in Dubai';
    if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
    else if (path === '/') window.scrollTo(0, 0);
  }, [path]);
  usePageMotion(path);
  const car = path.match(/^\/cars\/([a-z0-9-]+)\/?$/);
  return (
    <BookingProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <span className="scroll-progress" aria-hidden="true" />
      {!car && <Intro />}
      <Header />
      <main id="main" key={path}>{car ? <Car slug={car[1]} /> : <Home />}</main>
      <Footer />
      <MobileActions />
    </BookingProvider>
  );
}

