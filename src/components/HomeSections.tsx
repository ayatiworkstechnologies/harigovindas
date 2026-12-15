'use client';
import {useRef} from 'react';
import Link from 'next/link';
import {ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Star, MapPin, Phone, Leaf, Flame, Truck, PackageCheck} from 'lucide-react';
import {gifts, inr} from '@/lib/catalog';
import {ShopCard} from './ListingUI';
import {useCart} from './CartProvider';

/* Homepage sections modelled on a typical sweets-shop storefront layout:
   trust strip → shop by category → product rows → gifting → testimonials → visit us. */

const navBtn = 'flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition hover:border-brand';

/** Shared section heading: title + one-line subtitle + optional arrows / View All. */
function SectionHead({title, text, href, scroll}: {title: string; text?: string; href?: string; scroll?: (d: number) => void}) {
  return <div className="flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="heading text-2xl font-bold md:text-3xl">{title}</h2>
      {text && <p className="mt-3 max-w-[620px] text-sm tracking-wide text-gray-500 md:text-base">{text}</p>}
    </div>
    <div className="flex shrink-0 gap-2">
      {scroll && <><button aria-label={`Previous: ${title}`} onClick={() => scroll(-1)} className={navBtn}><ChevronLeft size={18} /></button>
        <button aria-label={`Next: ${title}`} onClick={() => scroll(1)} className={navBtn}><ChevronRight size={18} /></button></>}
      {href && <Link href={href} className="flex h-9 items-center rounded-full border border-gray-200 px-4 text-sm transition hover:border-brand">View All</Link>}
    </div>
  </div>;
}

function useStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => { const el = ref.current; if (!el) return; const w = (el.lastElementChild as HTMLElement)?.offsetWidth ?? 280; el.scrollBy({left: d * (w + 16), behavior: 'smooth'}); };
  return [ref, scroll] as const;
}

/* ---------- 1. Trust strip (under the hero) ---------- */
const trust = [
  [Flame, 'Freshly made', 'Small batches, every day'],
  [Leaf, 'No preservatives', 'Just honest ingredients'],
  [Truck, 'Pan-India delivery', 'Free above Rs.499'],
  [PackageCheck, 'Sealed fresh', 'Packed the day it’s made'],
] as const;
export function TrustStrip() {
  return <section data-motion="early" className="reveal px-[3%]">
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 border-y border-gray-200 py-7 lg:grid-cols-4 lg:py-8">
      {trust.map(([I, t, d]) => <div key={t} className="flex items-start gap-3 text-brand lg:justify-center lg:gap-4">
        <I size={24} strokeWidth={1.25} aria-hidden className="mt-0.5 shrink-0" />
        <div><p className="heading text-base leading-snug md:text-lg">{t}</p><p className="mt-1 text-xs leading-snug text-gray-500 md:text-[13px]">{d}</p></div>
      </div>)}
    </div>
  </section>;
}

/* ---------- 2. Shop by category ---------- */
const categories = [
  {name: 'Sweets', image: 'mysore-pak-plate.webp', href: '/#collection'},
  {name: 'Savouries', image: 'madras-mixture-plate.webp', href: '/products'},
  {name: 'Best Sellers', image: 'crunchy-khakhra-plate.webp', href: '/#bestsellers'},
  {name: 'Kaju Sweets', image: 'kaju-katli-plate.webp', href: '/#collection'},
  {name: 'Gift Boxes', image: 'gift-mysore-pak-box.webp', href: '/gifting'},
];
export function ShopByCategory() {
  return <section className="reveal px-[3%] py-5">
    <h2 className="heading text-center text-2xl font-bold md:text-3xl">Shop By Category</h2>
    <div className="strip mt-8 flex snap-x divide-x divide-gray-200 overflow-x-auto md:grid md:grid-cols-5 md:overflow-visible">
      {categories.map(c => <Link key={c.name} href={c.href} className="group w-[42%] shrink-0 snap-start px-4 py-2 text-center sm:w-[30%] md:w-auto lg:px-8">
        <img src={`/images/${c.image}`} alt="" className="mx-auto h-28 w-full object-contain transition-transform duration-500 group-hover:scale-105 md:h-32 lg:h-40" />
        <h3 className="heading mt-5 text-base underline-offset-4 group-hover:underline md:text-lg">{c.name}</h3>
      </Link>)}
    </div>
  </section>;
}

/* ---------- 3. Gift boxes product row ---------- */
export function GiftBoxes() {
  const cart = useCart();
  const [ref, scroll] = useStrip();
  return <section className="reveal px-[3%] py-5">
    <SectionHead title="Gift Boxes & Hampers" text="Curated boxes of our sweets and savouries — for festivals, weddings, corporate thank-yous and everything in between." href="/gifting" scroll={scroll} />
    <div ref={ref} className="strip mt-7 flex snap-x gap-4 overflow-x-auto pb-2">
      {gifts.map(g => <div key={g.slug} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[calc((100%-48px)/4)]">
        <ShopCard image={g.image} name={g.name} meta={g.occasion.join(' · ')} tag={g.tag} rating={g.rating}
          off={Math.round((1 - g.price / g.mrp) * 100)} price={inr(g.price)} mrp={inr(g.mrp)} addLabel="Add box"
          onAdd={() => cart.add({slug: `gift-${g.slug}`, name: g.name, weight: 'Gift box', price: g.price, qty: 1, image: g.image})}>
          <p className="mt-2 line-clamp-1 text-sm text-gray-600"><span className="font-semibold text-brand">{g.contents.length} items · </span>{g.contents.join(', ')}</p>
        </ShopCard>
      </div>)}
    </div>
  </section>;
}

/* ---------- 4. Testimonials ---------- */
// NOTE: placeholder testimonials — replace with real customer reviews before launch.
const testimonials = [
  {name: 'Priya R.', city: 'Bengaluru', text: 'Tastes exactly like the Mysore Pak we used to buy as kids. Rich, ghee-soft and not overly sweet.'},
  {name: 'Arjun K.', city: 'Chennai', text: 'The murukku arrived perfectly crisp and very well packed. Already placed my second order.'},
  {name: 'Meena S.', city: 'Hyderabad', text: 'Ordered gift hampers for Diwali — every single family asked where they were from!'},
  {name: 'Rahul D.', city: 'Pune', text: 'Madras Mixture is now a permanent fixture with our evening coffee. Fresh every time.'},
  {name: 'Lakshmi V.', city: 'Mysuru', text: 'Lovely to see our hometown flavours reach the rest of India. The khakhra is a hit with my kids.'},
  {name: 'Sanjay M.', city: 'Mumbai', text: 'Used them for corporate gifting. Beautiful boxes, on-time delivery and great feedback from clients.'},
];
const cell = 'w-[82%] shrink-0 snap-start sm:w-[46%] md:w-[36%] lg:w-[27%]';
export function Testimonials() {
  const [ref, scroll] = useStrip();
  return <section className="reveal px-[3%] py-12 md:py-20">
    <p className="mb-3 text-xs font-bold tracking-[.3em] sm:hidden">TESTIMONIALS</p>
    <h2 className="heading max-w-[620px] text-balance text-[2rem] font-semibold leading-[1.15] md:text-5xl md:leading-[1.12]">Hear what our customers have to say</h2>
    <div className="mt-9 overflow-hidden rounded-2xl border border-gray-200 md:mt-12">
      <div ref={ref} className="strip flex snap-x divide-x divide-gray-200 overflow-x-auto">
        <div className={`${cell} hidden flex-col items-center justify-center p-7 sm:flex`}>
          <span aria-hidden className="heading h-[4.2rem] text-[10rem] font-bold leading-[.95] md:h-[5rem] md:text-[12rem]">“</span>
          <div aria-hidden className="mt-5 flex gap-1.5 text-[#D9962B]">{Array.from({length: 5}, (_, i) => <Star key={i} size={19} fill="currentColor" />)}</div>
          <p className="mt-4 text-xs font-bold tracking-[.3em]">TESTIMONIALS</p>
        </div>
        {testimonials.map(t => <figure key={t.name} className={`${cell} flex min-h-[340px] flex-col p-7 md:min-h-[400px]`}>
          <blockquote className="flex-1 text-xl leading-[1.42] md:text-[1.4rem]">“{t.text}”</blockquote>
          <figcaption className="mt-10 flex items-center gap-3.5">
            <span aria-hidden className="heading flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-lg font-semibold">{t.name[0]}</span>
            <span><span className="block font-semibold">{t.name}</span><span className="block text-sm text-gray-500">{t.city}</span></span>
          </figcaption>
        </figure>)}
      </div>
    </div>
    <div className="mt-7 flex gap-4">
      <button aria-label="Previous testimonial" onClick={() => scroll(-1)} className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6f4ee] transition-colors hover:bg-lime"><ArrowLeft size={20} strokeWidth={1.7} /></button>
      <button aria-label="Next testimonial" onClick={() => scroll(1)} className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6f4ee] transition-colors hover:bg-lime"><ArrowRight size={20} strokeWidth={1.7} /></button>
    </div>
  </section>;
}

/* ---------- 5. Visit us ---------- */
const store = {
  name: 'Hotel Hari Govinda’s',
  address: 'Mysore - Bangalore Highway, Kalasthavadi (Payana), Mandya, Karnataka - 571477',
  phone: '+91 8167825665',
};
const mapQuery = encodeURIComponent(`${store.name}, ${store.address}`);
export function VisitUs() {
  return <section className="reveal px-[3%] py-12 md:py-20">
    <div className="grid overflow-hidden rounded-[1.75rem] bg-brand text-white lg:min-h-[600px] lg:grid-cols-[1fr_1.25fr]">
      <div className="flex flex-col px-7 py-11 sm:px-12 md:py-14 lg:px-[12%]">
        <h2 className="heading text-5xl font-light leading-none md:text-6xl lg:text-7xl">Visit <strong className="font-bold">Us</strong></h2>
        <p className="mt-6 max-w-[400px] text-[15px] leading-relaxed text-white/75 md:text-base">Stop by on the Mysore–Bangalore highway for fresh sweets, hot savouries and a cup of filter coffee.</p>
        <div className="mt-12 lg:mt-auto lg:pt-14">
          <h3 className="heading text-2xl font-semibold text-lime">{store.name}</h3>
          <p className="mt-5 flex gap-4 border-t border-white/20 py-5 text-[15px] leading-relaxed"><MapPin size={19} strokeWidth={1.6} className="mt-0.5 shrink-0 text-lime" />{store.address}</p>
          <a href={`tel:${store.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 border-y border-white/20 py-5 text-[15px] font-semibold transition-colors hover:text-lime"><Phone size={19} strokeWidth={1.6} className="shrink-0 text-lime" />{store.phone}</a>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 rounded-full bg-lime px-7 py-3.5 text-sm font-bold text-brand transition-colors hover:bg-white">Get Directions <ArrowRight size={17} /></a>
            <Link href="/contact" className="border-b border-white/50 pb-0.5 text-sm font-semibold transition-colors hover:border-lime hover:text-lime">Contact Us</Link>
          </div>
        </div>
      </div>
      <iframe title="Map to Hari Govinda’s" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[360px] w-full border-0 bg-[#f6f4ee] md:h-[440px] lg:h-full" />
    </div>
  </section>;
}
