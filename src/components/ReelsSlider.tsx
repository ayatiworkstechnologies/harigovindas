'use client';
import {useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Play, Volume2, VolumeX} from 'lucide-react';

/** Reels — 9:16 videos in public/videos (compressed 540×960 copies of the originals). */
export const reels = [
  {src: '/videos/reel-1.mp4', title: 'Special Murukku'},
  {src: '/videos/reel-2.mp4', title: 'Garlic Mixture'},
  {src: '/videos/reel-3.mp4', title: 'Rose Burfi'},
  {src: '/videos/reel-4.mp4', title: 'Kaju Sitaphal'},
  {src: '/videos/reel-5.mp4', title: 'Mysore Mixture'},
  {src: '/videos/reel-6.mp4', title: 'Paka Sandwich'},
];

function Reel({r}: {r: typeof reels[number]}) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const el = v.current; if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, {threshold: .6});
    io.observe(el); return () => io.disconnect();
  }, []);
  return <article className="lift relative aspect-[9/16] w-[70%] shrink-0 snap-start overflow-hidden rounded-2xl bg-brand sm:w-[42%] md:w-[30%] lg:w-[calc((100%-48px)/4)]">
    <video ref={v} src={`${r.src}#t=0.1`} muted={muted} loop playsInline preload="metadata" className="h-full w-full object-cover"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={e => { const el = e.currentTarget; el.paused ? el.play().catch(() => {}) : el.pause(); }} aria-label={r.title} />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
    {!playing && <Play className="pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-4 text-brand" />}
    <p className="heading pointer-events-none absolute bottom-4 left-4 right-14 text-lg text-white">{r.title}</p>
    <button onClick={() => setMuted(m => !m)} aria-label={muted ? 'Unmute' : 'Mute'} className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand hover:bg-lime">{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
  </article>;
}

export default function ReelsSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => { const el = ref.current; if (!el) return; const w = (el.firstElementChild as HTMLElement)?.offsetWidth ?? 250; el.scrollBy({left: d * (w + 16), behavior: 'smooth'}); };
  const btn = 'flex h-9 w-9 items-center justify-center rounded-full border border-gray-200';
  return <section className="reveal px-[3%] py-5">
    <div className="flex items-end justify-between gap-3">
      <div><h2 className="heading text-2xl font-bold md:text-3xl">Watch &amp; Crave</h2><p className="mt-3 max-w-[620px] text-sm tracking-wide text-gray-500 md:text-base">A peek into our kitchen — fresh batches, hand-pressed murukku and the crunch you can hear.</p></div>
      <div className="flex shrink-0 gap-2"><button aria-label="Previous reel" onClick={() => go(-1)} className={btn}><ChevronLeft size={18} /></button><button aria-label="Next reel" onClick={() => go(1)} className={btn}><ChevronRight size={18} /></button></div>
    </div>
    <div ref={ref} className="strip mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">{reels.map(r => <Reel key={r.src} r={r} />)}</div>
  </section>;
}
