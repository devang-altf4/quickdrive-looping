import { useEffect, useRef, useState } from 'react';

declare const __MEDIA_FILES__: string[];
const files = new Set(__MEDIA_FILES__);
const phone = '(max-width: 767px)';
const reduced = '(prefers-reduced-motion: reduce)';

export default function HeroFilm({ name, hero = false }: { name: string; hero?: boolean }) {
  const [portrait, setPortrait] = useState(() => matchMedia(phone).matches);
  const [still, setStill] = useState(() => matchMedia(reduced).matches);
  useEffect(() => {
    const mq = matchMedia(phone);
    const rm = matchMedia(reduced);
    const update = () => { setPortrait(mq.matches); setStill(rm.matches); };
    mq.addEventListener('change', update);
    rm.addEventListener('change', update);
    return () => { mq.removeEventListener('change', update); rm.removeEventListener('change', update); };
  }, []);
  const path = hero ? '/media/hero/hero-' + (portrait ? 'portrait' : 'landscape') : '/media/loops/' + name;
  const alternate = '/media/hero/hero-landscape.jpg';
  const poster = files.has(path + '.jpg') ? path + '.jpg' : hero && files.has(alternate) ? alternate : undefined;
  const video = !still && files.has(path + '.mp4') ? path + '.mp4' : undefined;

  return (
    <div className={'film ' + (hero ? 'hero-film' : 'loop-film')} aria-hidden="true">
      <span className="film-light" />
      {poster && <img src={poster} alt="" fetchPriority={hero ? 'high' : 'auto'} loading={hero ? 'eager' : 'lazy'} />}
      {video && <Loop key={video} src={video} />}
    </div>
  );
}

function Loop({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) void el.play().catch(() => setPlaying(false));
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); el.pause(); };
  }, []);
  return <video ref={ref} src={src} className={playing ? 'is-playing' : ''} muted playsInline loop preload="none"
    disablePictureInPicture onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)} />;
}

