'use client';
import {useEffect, useRef, useState} from 'react';
import {Pause, Play, Volume2, VolumeX} from 'lucide-react';

const SRC = '/videos/hero.mp4';
/** Background video for the hero. */
export default function HeroVideo() {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  // Single hero file (1440×600 web copy of video-originals/video-hero.mp4). Set muted imperatively so browsers allow autoplay.
  useEffect(() => {
    const el = v.current; if (!el) return;
    el.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.pause(); return; }
    el.play().catch(() => setPlaying(false));
  }, []);
  const toggle = () => { const el = v.current; if (!el) return; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  return <>
    <video ref={v} src={SRC} poster="/images/hero-poster.jpg" autoPlay muted={muted} loop playsInline preload="metadata" aria-label="Hari Govinda’s store video"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      className="hero-img absolute inset-0 h-full w-full object-cover" />
    <button onClick={() => { const el = v.current; if (el) { el.muted = !muted; el.play().catch(() => {}); } setMuted(m => !m); }} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      className="absolute bottom-4 right-16 z-10 flex h-10 items-center gap-2 rounded-full bg-white/85 px-4 text-sm font-semibold text-brand transition hover:bg-lime">
      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}<span className="hidden sm:inline">{muted ? 'Sound on' : 'Mute'}</span>
    </button>
    <button onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}
      className="absolute bottom-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-brand transition hover:bg-lime">
      {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
    </button>
  </>;
}
