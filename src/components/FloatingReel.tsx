'use client';
import {useEffect, useRef, useState} from 'react';
import {X, Volume2, VolumeX, Maximize2, Minimize2} from 'lucide-react';
import {useCart} from './CartProvider';

/** Floating mini reel pinned to the bottom corner. Click to expand; X hides it until the page is reloaded. */
export default function FloatingReel({src = '/videos/reel-1.mp4', title = 'Special Murukku', href = '/products'}: {src?: string; title?: string; href?: string}) {
  const v = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(true);
  const [big, setBig] = useState(false);
  const [muted, setMuted] = useState(true);
  const {count} = useCart();
  useEffect(() => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.current?.play().catch(() => {}); }, [open]);
  if (!open) return null;
  const close = () => setOpen(false);
  const ctl = 'flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70';

  return <div className={`intro-hide fixed right-4 z-30 ${count > 0 ? 'bottom-40' : 'bottom-20'} overflow-hidden rounded-2xl bg-brand shadow-2xl ring-2 ring-white transition-all duration-300 ${big ? 'w-[260px] md:w-[300px]' : 'w-[110px] md:w-[140px]'}`} style={{aspectRatio: '9/16'}}>
    <video ref={v} src={`${src}#t=0.1`} muted={muted} loop playsInline autoPlay preload="metadata" aria-label={title}
      className="h-full w-full cursor-pointer object-cover" onClick={() => { setBig(b => !b); if (!big) setMuted(false); }} />
    <div className="absolute right-2 top-2 flex gap-1.5">
      <button onClick={() => setBig(b => !b)} aria-label={big ? 'Shrink video' : 'Expand video'} className={ctl}>{big ? <Minimize2 size={13} /> : <Maximize2 size={13} />}</button>
      <button onClick={close} aria-label="Close video" className={ctl}><X size={14} /></button>
    </div>
    {big && <>
      <button onClick={() => setMuted(m => !m)} aria-label={muted ? 'Unmute' : 'Mute'} className={`${ctl} absolute left-2 top-2`}>{muted ? <VolumeX size={13} /> : <Volume2 size={13} />}</button>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10">
        <p className="heading text-lg text-white">{title}</p>
        <a href={href} className="mt-2 block rounded-full bg-white py-2 text-center text-xs font-bold text-brand hover:bg-lime">Shop now</a>
      </div>
    </>}
  </div>;
}
