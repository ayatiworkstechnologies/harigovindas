'use client';
import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Editable slide data — colours follow the brand reference. */
export type Slide = {
  top: string; bottom: string; eyebrow: string; tagline: string;
  bg: string; ink: string; block: string; dish: string; pack: string; band: string;
};
export const slides: Slide[] = [
  {top: 'Gourmet', bottom: 'Sev', eyebrow: "Hari Govinda's", tagline: 'Crisp, golden, irresistible', bg: '#E9D65B', ink: '#124C36', block: '#B97719', dish: '', pack: 'package', band: 'band-sev.jpg'},
  {top: 'Madras', bottom: 'Mixture', eyebrow: "Hari Govinda's", tagline: 'A crunch for every mood', bg: '#E5A229', ink: '#5E1219', block: '#9D5B11', dish: '', pack: 'package', band: 'band-mixture.jpg'},
  {top: 'Crunchy', bottom: 'Khakhra', eyebrow: "Hari Govinda's", tagline: 'Thin, toasty, wholesome', bg: '#345B42', ink: '#F3E7C4', block: '#1C3A28', dish: '', pack: 'package', band: 'band-khakhra.jpg'},
  {top: 'Golden', bottom: 'Murukku', eyebrow: "Hari Govinda's", tagline: 'Hand-pressed. Butter-crisp.', bg: '#982731', ink: '#FCE7B4', block: '#5E1219', dish: '', pack: 'package', band: 'band-murukku.jpg'},
  {top: 'The Royal', bottom: 'Mysore Pak', eyebrow: "Hari Govinda's", tagline: 'Tradition in every bite', bg: '#F2C14E', ink: '#124C36', block: '#8C1C2B', dish: '', pack: 'package', band: 'band-mysorepak.jpg'},
];

const AUTOPLAY = 4.5; // seconds per slide

/** Builds an SVG path whose top edge is a sine wave at height y (0–100). */
function wavePath(y: number, phase: number, amp: number) {
  let d = `M0 100 L0 ${y}`;
  for (let x = 0; x <= 100; x += 5) d += ` L${x} ${y + Math.sin(x / 100 * Math.PI * 2 + phase) * amp}`;
  return d + ' L100 100 Z';
}

export default function FeatureCarousel() {
  const root = useRef<HTMLElement>(null);
  const wave = useRef<SVGPathElement>(null);
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  const s = slides[index];
  const prev = slides[(index - 1 + slides.length) % slides.length];
  const next = slides[(index + 1) % slides.length];

  const go = (dir: 1 | -1) => {
    if (busy.current || !root.current) return;
    busy.current = true;
    const to = slides[(index + dir + slides.length) % slides.length];
    const q = gsap.utils.selector(root);
    const w = {y: 110, phase: 0, amp: 6};
    wave.current?.setAttribute('fill', to.bg);
    const tl = gsap.timeline({
      defaults: {ease: 'power3.inOut'},
      onComplete: () => { setIndex(i => (i + dir + slides.length) % slides.length); busy.current = false; },
    });
    // content out
    tl.to(q('[data-word="top"]'), {xPercent: -30 * dir, opacity: 0, duration: .6}, 0)
      .to(q('[data-word="bottom"]'), {xPercent: 30 * dir, opacity: 0, duration: .6}, 0)
      .to(q('[data-block]'), {xPercent: -110 * dir, scale: .85, duration: .8}, 0)
      .to(q('[data-pack]'), {xPercent: -50, yPercent: -50, x: 0, y: 60, scale: .7, rotate: -8 * dir, opacity: 0, duration: .6}, 0)
      .to(q('[data-peek]'), {opacity: 0, duration: .4}, 0)
      .to(q('[data-small]'), {opacity: 0, y: -10, duration: .4}, 0)
      // liquid wave sweeps the next colour up
      .to(w, {y: -12, phase: Math.PI * 3, amp: 10, duration: 1.1, ease: 'power2.inOut',
        onUpdate: () => wave.current?.setAttribute('d', wavePath(w.y, w.phase, w.amp * Math.sin(Math.min(1, (110 - w.y) / 122) * Math.PI) + .01))}, 0.1);
  };

  // Animate the new slide in whenever the index changes.
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      wave.current?.setAttribute('d', wavePath(110, 0, 0));
      const tl = gsap.timeline({defaults: {ease: 'power4.out'}});
      tl.fromTo('[data-word="top"]', {xPercent: 25, opacity: 0}, {xPercent: 0, opacity: 1, duration: 1})
        .fromTo('[data-word="bottom"]', {xPercent: -25, opacity: 0}, {xPercent: 0, opacity: 1, duration: 1}, 0)
        .fromTo('[data-block]', {xPercent: 110, scale: .85}, {xPercent: 0, scale: 1, duration: 1.1}, 0)
        .fromTo('[data-dish]', {scale: 1.25}, {scale: 1, duration: 1.4}, 0)
        .fromTo('[data-pack]', {xPercent: -50, yPercent: -50, x: 0, y: 90, scale: .6, rotate: 10, opacity: 0}, {xPercent: -50, yPercent: -50, y: 0, scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: 'back.out(1.4)'}, .25)
        .fromTo('[data-peek]', {opacity: 0}, {opacity: 1, duration: .6}, .3)
        .fromTo('[data-small]', {opacity: 0, y: 10}, {opacity: 1, y: 0, duration: .6, stagger: .08}, .3);
    }, root);
    return () => ctx.revert();
  }, [index]);

  // Seamless autoplay (paused on hover, off-screen, or reduced motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let hover = false, visible = true;
    const el = root.current!;
    const on = () => (hover = true), off = () => (hover = false);
    el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off);
    const st = ScrollTrigger.create({trigger: el, onToggle: self => (visible = self.isActive)});
    const call = gsap.delayedCall(AUTOPLAY, () => { if (!hover && visible) go(1); else call.restart(true); });
    return () => { call.kill(); st.kill(); el.removeEventListener('mouseenter', on); el.removeEventListener('mouseleave', off); };
  });

  // Parallax: big words drift against the scroll.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('[data-parallax="up"]', {yPercent: -18, ease: 'none', scrollTrigger: {trigger: root.current, scrub: true}});
      gsap.to('[data-parallax="down"]', {yPercent: 18, ease: 'none', scrollTrigger: {trigger: root.current, scrub: true}});
    }, root);
    return () => ctx.revert();
  }, []);

  const word = 'heading block whitespace-nowrap uppercase font-black leading-[.85] tracking-tight text-[clamp(3.25rem,10vw,8.5rem)] [transform:scaleY(1.15)]';

  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured sweets"
      className="relative mt-3 overflow-hidden rounded-xl transition-colors duration-0 select-none"
      style={{backgroundColor: s.bg, color: s.ink}}>
      {/* liquid wave layer */}
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path ref={wave} d={wavePath(110, 0, 0)} />
      </svg>

      <div className="relative z-10 flex h-[600px] flex-col items-center justify-center px-4 py-8">
        <p data-small className="text-[10px] font-bold uppercase tracking-[.3em] sm:text-xs">{s.eyebrow}</p>

        <div className="relative mt-4 flex w-full flex-col items-center">
          <div data-parallax="up" className="relative z-0"><span data-word="top" className={word}>{s.top}</span></div>

          {/* middle band: peeks + main block + pack */}
          <div className="relative z-10 my-[-4%] flex h-[clamp(180px,20vw,250px)] w-full items-center justify-center">
            <div data-peek className="absolute left-0 h-[80%] w-[12%] -translate-x-1/3 overflow-hidden rounded-[30px]" style={{backgroundColor: prev.block}}>
              <img src={`/images/${prev.band}`} alt="" className="h-full w-full object-cover" />
            </div>
            <div data-peek className="absolute right-0 h-[80%] w-[12%] translate-x-1/3 overflow-hidden rounded-[30px]" style={{backgroundColor: next.block}}>
              <img src={`/images/${next.band}`} alt="" className="h-full w-full object-cover" />
            </div>

            <div data-block className="relative h-full w-[88%] sm:w-[min(72%,860px)] overflow-hidden rounded-[30px]" style={{backgroundColor: s.block}}>
              <img data-dish src={`/images/${s.band}`} alt={`${s.top} ${s.bottom}`} className="h-full w-full object-cover" />
            </div>

            {s.pack && <div data-pack className="pointer-events-none absolute left-1/2 top-1/2 z-20 aspect-[168/279] h-[120%]" style={{transform: "translate(-50%,-50%)"}}>
              <img src={`/images/${s.pack}.png`} alt={`${s.bottom} pack`} className="h-full w-full rounded-[10px] object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.35)]" />
            </div>}
          </div>

          <div data-parallax="down" className="relative z-0"><span data-word="bottom" className={word}>{s.bottom}</span></div>
        </div>

        <p data-small className="relative z-30 mt-8 text-[10px] uppercase tracking-[.25em] sm:text-xs">{s.tagline}</p>

        <div data-small className="mt-6 flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous slide" className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition hover:scale-110">‹</button>
          <div className="flex gap-2" role="tablist">
            {slides.map((_, i) => <span key={i} className={`h-1.5 rounded-full bg-current transition-all ${i === index ? 'w-6' : 'w-1.5 opacity-40'}`} />)}
          </div>
          <button onClick={() => go(1)} aria-label="Next slide" className="flex h-9 w-9 items-center justify-center rounded-full border border-current transition hover:scale-110">›</button>
        </div>
      </div>
    </section>
  );
}
