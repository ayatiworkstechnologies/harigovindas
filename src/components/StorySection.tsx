'use client';
import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// NOTE: story copy is placeholder — replace with the brand's real story.
export default function StorySection() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const body = root.current?.querySelector('[data-st="body"]'); if (!body) return;
    // Split every text node into per-character spans (keeps <em>/<strong> styling intact).
    const chars: HTMLSpanElement[] = [];
    const walk = (n: Node) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (n.textContent ?? '').split(/(\s+)/).forEach(word => {
          if (!word) return;
          if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(word)); return; }
          const w = document.createElement('span'); w.style.whiteSpace = 'nowrap';
          for (const c of word) { const sp = document.createElement('span'); sp.textContent = c; sp.dataset.ch = '1'; sp.style.opacity = '0.12'; w.appendChild(sp); chars.push(sp); }
          frag.appendChild(w);
        });
        n.parentNode?.replaceChild(frag, n);
      } else n.childNodes.forEach(c => walk(c));
    };
    // Split only once (effects can run twice in dev); reuse existing spans afterwards.
    if ((body as HTMLElement).dataset.split) chars.push(...Array.from(body.querySelectorAll<HTMLSpanElement>('[data-ch]')));
    else { Array.from(body.childNodes).forEach(walk); (body as HTMLElement).dataset.split = '1'; }
    const ctx = gsap.context(() => {
      gsap.from('[data-st="title"]', {clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'steps(9)', scrollTrigger: {trigger: root.current, start: 'top 75%'}});
      // Type-on-scroll: characters fill in as the visitor scrolls through the story.
      gsap.to(chars, {opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: {trigger: body, start: 'top 75%', end: 'bottom 55%', scrub: 0.4}});
    }, root);
    return () => ctx.revert();
  }, []);

  return <section ref={root} className="relative mt-3 overflow-hidden rounded-xl bg-white px-[6%] py-20 text-brand md:py-28">
    
    <div className="relative mx-auto max-w-3xl">
      <p className="text-center text-xs font-bold tracking-[.3em] text-[#8C1C2B]">ABOUT HARI GOVINDA’S</p>
      <h2 data-st="title" className="heading mt-3 text-center text-5xl md:text-7xl">Our <span className="italic">Story</span></h2>
      <div className="mx-auto mb-12 mt-5 h-px w-24 bg-brand/30" />
      <div data-st="body" className="space-y-6 text-[15px] leading-[1.85] text-[#3d4a3f] md:text-[17px]">
        <p className="heading text-xl text-brand md:text-2xl">Our story started the way most good recipes do — in a family kitchen in Mysore.</p>
        <p>Long before Hari Govinda’s had a name, there was a kadai of ghee warming on the stove, a tin of gram flour, and the patience to stir Mysore Pak until it was just right. <em className="text-brand">(And we mean just right — the kind you can only learn by watching, not reading.)</em> Every festival, every visit from relatives, every evening cup of filter coffee came with something freshly made.</p>
        <p>Over the years, friends started asking for “just one more box”. Neighbours placed orders. Relatives carried our Murukku and Madras Mixture across the country in their suitcases. We realised the recipes we grew up with deserved to reach more homes — without losing a single step of how they were made.</p>
        <p>So we kept it simple: small batches, real ghee, cold-pressed oils, hand-pressed shapes and no preservatives. Every batch tasted, every pack sealed fresh the same day.</p>
        <p>Today, Hari Govinda’s brings Mysore’s sweet and savoury heritage to tables across India — crafted with tradition, served with love and freshness, and shared <strong className="heading italic text-brand">together</strong>.</p>
        <p className="heading pt-2 text-center text-xl text-[#8C1C2B]">And that’s what brings us here.</p>
      </div>
    </div>
  </section>;
}
