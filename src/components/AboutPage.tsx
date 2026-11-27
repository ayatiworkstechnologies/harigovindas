'use client';
import {Leaf, Store, Heart, Truck, Quote} from 'lucide-react';
import PageShell from './PageShell';
import StorySection from './StorySection';
// NOTE: story, years, numbers and quote are placeholder copy — replace with the brand's real details.
const steps = [
  ['01', 'Choose the finest', 'Hand-picked gram flour, rice, cashews and pure ghee from trusted Karnataka farms.', 'band-mysorepak.jpg'],
  ['02', 'Cook by hand', 'Every batch is stirred, pressed and fried the slow, traditional way — no shortcuts.', 'band-murukku.jpg'],
  ['03', 'Taste & seal fresh', 'Each batch is tasted, then sealed the same day to lock in crunch and aroma.', 'band-mixture.jpg'],
];
const values = [[Leaf, 'Pure Ingredients', 'Real ghee, cold-pressed oils and hand-picked grains — never any preservatives or shortcuts.'], [Store, 'Small-Batch Fresh', 'Every batch is made fresh in our Mysore kitchen and sealed the same day for full crunch and aroma.'], [Heart, 'Made With Love', 'Family recipes handed down through generations, prepared by hand the traditional way.'], [Truck, 'Fresh To Your Door', 'Carefully packed and shipped across India, so home-style taste reaches you wherever you are.']] as const;

export default function AboutPage() {
  return <PageShell>
    {/* Hero */}
    <section className="relative mt-3 overflow-hidden rounded-xl bg-[#FCE3B0]">
      <img src="/images/heritage.png" alt="" className="block h-[420px] w-full object-cover object-right md:h-[520px]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#FCE3B0] via-[#FCE3B0]/85 to-transparent" />
      <div className="hero-text absolute inset-y-0 left-0 flex max-w-2xl flex-col justify-center gap-4 px-[5%] text-[#4a3b1c]">
        <p className="text-xs font-bold tracking-[.3em] text-brand">ABOUT HARI GOVINDA’S</p>
        <h1 className="heading text-4xl leading-tight md:text-6xl">Where Mysore’s sweet &amp; savoury heritage lives</h1>
        <p className="max-w-lg md:text-lg">Crafted with tradition, served with love and freshness.</p>
      </div>
    </section>

    {/* Story */}
    <StorySection />

    {/* Values — image + numbered 2×2 grid */}
    <section className="reveal grid items-stretch gap-10 px-[5%] py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="overflow-hidden rounded-xl">
        <img src="/images/sav.png" alt="Hari Govinda’s savouries" className="h-full min-h-[320px] w-full object-cover transition duration-700 hover:scale-105" />
      </div>
      <div className="grid content-center border-y border-gray-200 sm:grid-cols-2">
        {values.map(([, t, d], i) => <div key={t} className={`group py-8 sm:px-6 ${i < 2 ? 'sm:border-b sm:border-gray-200' : ''} ${i % 2 === 0 ? 'sm:pl-0' : ''} max-sm:border-b max-sm:border-gray-200 max-sm:last:border-0`}>
          <p className="text-sm text-gray-400 transition group-hover:text-[#8C1C2B]">0{i + 1}</p>
          <h3 className="mt-4 text-xl font-semibold text-gray-900 transition group-hover:translate-x-1">{t}</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-500">{d}</p>
        </div>)}
      </div>
    </section>

    {/* Process */}
    <section className="reveal rounded-xl bg-brand px-[5%] py-20 text-white">
      <p className="text-center text-xs font-bold tracking-[.3em] text-lime">HOW WE MAKE IT</p>
      <h2 className="heading mt-3 text-center text-3xl md:text-5xl">From our kitchen to your home</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map(([n, t, d, img]) => <article key={n} className="lift overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
          <div className="aspect-[4/3] overflow-hidden"><img src={`/images/${img}`} alt="" className="zoom h-full w-full object-cover" /></div>
          <div className="p-6"><span className="heading text-4xl text-lime">{n}</span><h3 className="heading mt-2 text-xl">{t}</h3><p className="mt-2 text-sm text-white/75">{d}</p></div>
        </article>)}
      </div>
    </section>

    {/* Quote */}
    <section className="reveal mx-[5%] mt-16 rounded-2xl bg-[#f6f4ee] px-[6%] py-14 text-center">
      <Quote className="mx-auto text-[#8C1C2B]" size={36} />
      <p className="heading mx-auto mt-4 max-w-3xl text-2xl leading-snug md:text-3xl">“Every piece of Mysore Pak we make should taste like it came from a festival at home.”</p>
      <p className="mt-4 text-sm font-bold tracking-widest text-gray-500">— THE HARI GOVINDA’S FAMILY</p>
    </section>

    {/* CTA */}
    <section className="reveal relative mb-3 mt-16 overflow-hidden rounded-xl bg-[#1a2621]">
      <img src="/images/promo.png" alt="" className="absolute inset-0 h-full w-full object-cover object-left" />
      <div className="relative grid items-center gap-8 p-8 md:grid-cols-2 md:p-14">
        <div className="text-[#e8d58a]"><h2 className="heading text-3xl uppercase md:text-5xl">Taste the tradition</h2><p className="mt-4 text-white/85">Explore our full range of handcrafted sweets and savouries.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="/products" className="heading rounded-full bg-white px-6 py-2 text-brand transition hover:bg-lime">Shop all products</a><a href="/gifting" className="heading rounded-full border border-white px-6 py-2 text-white transition hover:bg-white hover:text-brand">Explore gifting</a></div></div>
        <img src="/images/pakage-promo.png" alt="Hari Govinda’s packs" className="mx-auto w-full max-w-md" />
      </div>
    </section>
  </PageShell>;
}
