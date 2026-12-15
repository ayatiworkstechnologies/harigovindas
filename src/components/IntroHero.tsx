'use client';
import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './Header';
import HeroVideo from './HeroVideo';
gsap.registerPlugin(ScrollTrigger);

/** Homepage opening: the hero video fills the screen, then shrinks into its banner as the visitor scrolls.
 *  `.intro-stage` sticks to the top while `.intro-travel` scrolls past; scroll progress drives the timeline.
 *  Starting styles live in globals.css (no flash before JS loads). With reduced motion the page is simply static. */
export default function IntroHero({count, onCart, onSearch}: {count: number; onCart: () => void; onSearch: (s: string) => void}) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const travel = useRef<HTMLDivElement>(null);
  const toSite = useRef<() => void>(() => {});

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const st = stage.current!, sl = slot.current!, fr = frame.current!, tr = travel.current!;
      const bar = st.querySelector('[data-intro-bar]'), strip = st.querySelector('[data-intro-strip]'), cue = st.querySelector('[data-intro-cue]');

      // Smooth wheel scrolling; touch devices keep their native momentum.
      const lenis = new Lenis({lerp: 0.1, anchors: true, allowNestedScroll: true});
      const tick = (t: number) => lenis.raf(t * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      const end = () => tr.offsetHeight;
      toSite.current = () => { if (window.scrollY < end()) lenis.scrollTo(end(), {duration: 1.6}); };

      const fullHeight = () => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;height:100lvh'; document.body.append(d); const h = d.offsetHeight; d.remove(); return h || window.innerHeight; };
      gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {
          trigger: track.current, start: 'top top', end: () => `+=${end()}`, scrub: true, invalidateOnRefresh: true,
          onUpdate: s => { const v = s.progress > 0.85 ? 'done' : 'active'; if (st.dataset.intro !== v) st.dataset.intro = v; },
          onRefresh: s => { st.dataset.intro = s.progress > 0.85 ? 'done' : 'active'; },
        },
      })
        .fromTo(fr,
          {marginLeft: 0, left: () => -st.getBoundingClientRect().left, top: 0, width: () => document.documentElement.clientWidth, height: fullHeight, borderRadius: 0},
          {left: 0, top: () => sl.offsetTop, width: () => sl.offsetWidth, height: () => sl.offsetHeight, borderRadius: 12, duration: 0.92, ease: 'sine.inOut'}, 0)
        .fromTo(cue, {autoAlpha: 1}, {autoAlpha: 0, duration: 0.14}, 0)
        .fromTo(bar, {yPercent: -100, opacity: 0}, {yPercent: 0, opacity: 1, duration: 0.38, ease: 'power2.out'}, 0.5)
        .fromTo(strip, {y: -28, opacity: 0}, {y: 0, opacity: 1, duration: 0.34, ease: 'power2.out'}, 0.64)
        .to({}, {duration: 0.02}, 0.98);
      // Soft shadow once the sticky header floats over page content.
      ScrollTrigger.create({start: () => end() + 60, end: 'max', onToggle: s => bar?.toggleAttribute('data-floating', s.isActive)});

      // Late-loading images and search filtering change the page height.
      let timer = 0;
      const ro = new ResizeObserver(() => { clearTimeout(timer); timer = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
      const main = st.closest('main'); if (main) ro.observe(main);
      return () => { ro.disconnect(); clearTimeout(timer); gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis.destroy(); toSite.current = () => {}; };
    });
    return () => mm.revert();
  }, []);

  return <div ref={track}>
    <div ref={stage} data-intro="active" className="intro-stage" onFocusCapture={e => { if ((e.target as HTMLElement).closest('[data-intro-bar]')) toSite.current(); }}>
      <Header intro count={count} onCart={onCart} onSearch={onSearch} />
      <section ref={slot} className="intro-slot mt-3 h-[480px] md:h-[600px]">
        <h1 className="sr-only">Hari Govinda’s — The Royal Mysore Pak</h1>
        <div ref={frame} className="intro-frame overflow-hidden rounded-xl bg-brand">
          <HeroVideo />
          <div data-intro-cue className="intro-cue">
            <button onClick={() => toSite.current()} className="flex flex-col items-center gap-3 text-white">
              <span className="text-xs font-semibold tracking-[.14em] md:text-sm">Scroll to Explore</span>
              <span aria-hidden className="intro-cue-line" />
            </button>
          </div>
        </div>
      </section>
    </div>
    <div ref={travel} aria-hidden className="intro-travel" />
  </div>;
}
