import { Footer, Header, Intro, MobileActions } from './components/Layout';
import { usePageMotion } from './components/Motion';
import Home from './pages/Home';

export default function App() {
  usePageMotion();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <span className="scroll-progress" aria-hidden="true" />
      <Intro />
      <Header />
      <main id="main"><Home /></main>
      <Footer />
      <MobileActions />
    </>
  );
}

