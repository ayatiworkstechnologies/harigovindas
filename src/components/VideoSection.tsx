'use client';
import {useEffect, useRef, useState} from 'react';
import {Play, Pause, Volume2, VolumeX} from 'lucide-react';

/** Brand video block — drop your file at public/videos/hari-govindas.mp4 (and optional .webm). */
export default function VideoSection({src = '/videos/hari-govindas.mp4', poster = '/images/hero.png'}: {src?: string; poster?: string}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  // Autoplay (muted) only while the section is on screen.
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, {threshold: .4});
    io.observe(v); return () => io.disconnect();
  }, []);

  const toggle = () => { const v = ref.current; if (!v) return; v.paused ? v.play() : v.pause(); };

  return (
    <section className="reveal relative mt-3 overflow-hidden rounded-xl bg-brand">
      <video ref={ref} className="block aspect-video max-h-[680px] w-full object-cover" poster={poster} muted={muted} loop playsInline preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="Hari Govinda’s brand video">
        <source src={src.replace(/\.mp4$/, '.webm')} type="video/webm" />
        <source src={src} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      <button onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}
        className={`absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand shadow-xl transition hover:scale-110 hover:bg-lime ${playing ? 'opacity-0 hover:opacity-100 focus:opacity-100' : 'opacity-100'}`}>
        {playing ? <Pause size={30} /> : <Play size={30} className="ml-1" />}
      </button>
      <button onClick={() => setMuted(m => !m)} aria-label={muted ? 'Unmute video' : 'Mute video'}
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand transition hover:bg-lime">
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </section>
  );
}
