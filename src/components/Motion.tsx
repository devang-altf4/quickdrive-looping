import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { number } from '../content';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.ticker.lagSmoothing(0);

export const motionQuery = '(prefers-reduced-motion: no-preference)';
export const reducedMotion = () => !matchMedia(motionQuery).matches;

export function usePageMotion(route: string) {
  useLayoutEffect(() => {
    const root = document.getElementById('main');
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(motionQuery, () => {
      const element = (selector: string) => root.querySelector<HTMLElement>(selector);
      const elements = (selector: string) => root.querySelectorAll<HTMLElement>(selector);
      const splits: SplitText[] = [];
      const resetCounts: (() => void)[] = [];
      const wait = document.documentElement.classList.contains('intro-running') ? 1.55 : 0;

      elements('[data-split], [data-fill]').forEach((el) => {
        const fill = el.hasAttribute('data-fill');
        const split = SplitText.create(el, { type: 'words', wordsClass: 'split-word' });
        splits.push(split);
        if (fill) {
          gsap.fromTo(split.words, { opacity: 0.25 }, {
            opacity: 1, stagger: 0.09, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 52%', scrub: true },
          });
        } else {
          gsap.from(split.words, {
            yPercent: 45, opacity: 0, stagger: 0.045, duration: 0.85, ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 91%', once: true },
          });
        }
      });

      elements('[data-reveal]').forEach((el) => {
        gsap.from(el.dataset.reveal === 'stagger' ? el.children : el, {
          y: 36, opacity: 0, duration: 0.9, ease: 'expo.out',
          stagger: 0.09, delay: el.hasAttribute('data-now') ? wait + 0.3 : 0,
          scrollTrigger: el.hasAttribute('data-now') ? undefined : { trigger: el, start: 'top 92%', once: true },
        });
      });

      elements('[data-count]').forEach((el) => {
        const initial = el.textContent;
        const end = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const count = { value: 0 };
        gsap.to(count, {
          value: end, duration: 1.65, ease: 'expo.out', delay: wait + 0.24,
          onUpdate: () => { el.textContent = decimals ? count.value.toFixed(decimals) : number.format(Math.round(count.value)); },
        });
        resetCounts.push(() => { el.textContent = initial; });
      });

      if (element('.hero')) {
      gsap.from('.ht-in', { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: wait });
      const hero = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: element('.hero'), start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true },
      });
      hero.to('.hero-film', { scale: 1.16 }, 0)
        .to('.hero-sub, .hero-foot', { y: -28, opacity: 0, duration: 0.35 }, 0)
        .to('.ht-line:first-child', { x: () => -window.innerWidth * 0.65, opacity: 0, duration: 0.72 }, 0.12)
        .to('.ht-line:last-child', { x: () => window.innerWidth * 0.65, opacity: 0, duration: 0.72 }, 0.12);
      if (element('.hero-book')) hero.to('.hero-book', { y: -40, opacity: 0, duration: 0.4 }, 0.05);
      }

      if (element('.journey')) gsap.from('.jr-line-fill', {
        scaleX: 0, scaleY: 0, ease: 'none',
        scrollTrigger: { trigger: element('.journey'), start: 'top 80%', end: 'bottom 70%', scrub: true },
      });

      if (element('.final')) gsap.from('.final-curtain', {
        scaleY: 1, duration: 1.25, ease: 'expo.inOut',
        scrollTrigger: { trigger: element('.final'), start: 'top 85%', once: true },
      });

      gsap.from('.footer-word span', {
        yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.038,
        scrollTrigger: { trigger: '.footer-word', start: 'top 96%', once: true },
      });
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

      let alive = true;
      void document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      return () => {
        alive = false;
        splits.forEach((split) => split.revert());
        resetCounts.forEach((reset) => reset());
      };
    }, root);
    return () => mm.revert();
  }, [route]);
}

