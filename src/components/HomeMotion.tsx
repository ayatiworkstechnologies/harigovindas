'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/** Homepage section reveals: headings rise in, then cards follow one by one. Plays in reverse when scrolling back up.
 *  Movement uses the `translate` property (via --ry) so it never fights the cards' own `transform` hover effects. */
export default function HomeMotion() {
  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>('main > .reveal');
    sections.forEach(s => s.classList.add('in'));
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const touched: HTMLElement[] = [];
      const rise = (els: Element[], trigger: Element, stagger = 0.09, start = 'top 90%') => {
        if (!els.length) return;
        els.forEach(e => { e.classList.add('rise'); touched.push(e as HTMLElement); });
        gsap.fromTo(els, {opacity: 0, '--ry': '36px'}, {opacity: 1, '--ry': '0px', duration: 0.9, ease: 'power3.out', stagger,
          scrollTrigger: {trigger, start, toggleActions: 'play none none reverse'}});
      };
      sections.forEach(s => {
        s.style.transition = 'none'; // the sections' CSS fade is replaced by the timelines below
        if (s.matches('footer')) return rise([s], s, 0, 'top bottom');
        const start = s.dataset.motion === 'early' ? 'top bottom' : undefined; // the brand tiles rise as the intro lands
        if (s.matches('.grid')) { // picture + text split
          const img = s.querySelector('img'), text = s.lastElementChild!;
          if (img) gsap.fromTo(img, {yPercent: -4, scale: 1.09}, {yPercent: 4, scale: 1.09, ease: 'none', scrollTrigger: {trigger: s, start: 'top bottom', end: 'bottom top', scrub: true}});
          return rise([...text.children].flatMap(c => c.tagName === 'UL' ? [...c.children] : [c]), text);
        }
        [...s.children].forEach(c => {
          if (getComputedStyle(c).position === 'absolute') return;
          rise(c.matches('.strip, .grid') ? [...c.children] : [c], c, undefined, start);
        });
      });
      return () => { touched.forEach(e => e.classList.remove('rise')); sections.forEach(s => { s.style.transition = ''; }); };
    });
    return () => mm.revert();
  }, []);
  return null;
}
