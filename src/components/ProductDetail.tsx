'use client';
import {useEffect, useState} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {ArrowLeft, ChevronLeft, ChevronRight, Heart, Minus, Plus, Play, X, ShoppingCart, Star, Truck, Leaf, ShieldCheck, Store, RotateCcw} from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import Reveal from './Reveal';
import {useCart} from './CartProvider';
import {getProduct, products, inr} from '@/lib/catalog';

function Stars({value, size = 16}: {value: number; size?: number}) {
  return <span className="flex" aria-label={`${value} out of 5`}>{[1, 2, 3, 4, 5].map(i =>
    <span key={i} className="relative" style={{width: size, height: size}}>
      <Star size={size} className="absolute text-gray-200" fill="currentColor" />
      <span className="absolute inset-0 overflow-hidden" style={{width: `${Math.min(1, Math.max(0, value - i + 1)) * 100}%`}}><Star size={size} className="text-[#F5B700]" fill="currentColor" /></span>
    </span>)}</span>;
}

function deliveryDate() {
  const d = new Date(); d.setDate(d.getDate() + 3);
  return d.toLocaleDateString('en-IN', {weekday: 'long', day: 'numeric', month: 'short'});
}

type Media = {type: 'image' | 'video'; src: string};
/** Left: 3 stacked thumbnails (last shows +N); right: large viewer. Videos autoplay muted in the viewer. */
function Gallery({name, media}: {name: string; media: Media[]}) {
  const [active, setActive] = useState(0);
  const [pop, setPop] = useState<number | null>(null);
  const extra = media.length - 3;
  const m = media[active];
  const url = (x: Media) => x.type === 'video' ? `/videos/${x.src}` : `/images/${x.src}`;
  const view = (x: Media, cls: string, auto = true) => x.type === 'video'
    ? <video key={x.src} src={url(x)} autoPlay={auto} muted loop playsInline controls className={cls} aria-label={`${name} video`} />
    : <img key={x.src} src={url(x)} alt={name} className={cls} />;
  useEffect(() => {
    if (pop === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setPop(null); if (e.key === 'ArrowRight') setPop(i => (i! + 1) % media.length); if (e.key === 'ArrowLeft') setPop(i => (i! - 1 + media.length) % media.length); };
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [pop, media.length]);

  return <div className="relative">
    <div className="absolute inset-y-0 left-0 grid w-[calc(30%-0.5rem)] grid-rows-3 gap-4">
      {media.slice(0, 3).map((x, i) => {
        const more = i === 2 && extra > 0;
        return <button key={x.src} onClick={() => more ? setPop(2) : setActive(i)} aria-label={more ? `Open gallery, ${extra} more` : `Show ${x.type} ${i + 1}`}
          className={`relative h-full min-h-0 w-full overflow-hidden rounded-lg border-2 transition ${i === active && !more ? 'border-brand' : 'border-transparent hover:opacity-90'}`}>
          {x.type === 'video'
            ? <video src={`${url(x)}#t=0.5`} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
            : <img src={url(x)} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          {x.type === 'video' && !more && <Play className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-brand" />}
          {more && <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-3xl font-bold text-white">+{extra}</span>}
        </button>;
      })}
    </div>
    <button onClick={() => m.type === 'image' && setPop(active)} aria-label="Open gallery" className={`relative ml-[calc(30%+0.5rem)] block aspect-[4/5] w-[calc(70%-0.5rem)] overflow-hidden rounded-lg bg-[#f6f4ee] ${m.type === 'image' ? 'cursor-zoom-in' : 'cursor-default'}`}>
      {view(m, 'h-full w-full object-cover')}
    </button>

    {pop !== null && <div role="dialog" aria-modal="true" aria-label={`${name} gallery`} className="fixed inset-0 z-50 flex flex-col bg-black/90 p-4" onClick={() => setPop(null)}>
      <div className="flex items-center justify-between text-white"><span className="text-sm">{pop + 1} / {media.length}</span><button aria-label="Close gallery" onClick={() => setPop(null)}><X size={28} /></button></div>
      <div className="relative flex flex-1 items-center justify-center py-4" onClick={e => e.stopPropagation()}>
        <button aria-label="Previous" onClick={() => setPop((pop - 1 + media.length) % media.length)} className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand hover:bg-lime"><ChevronLeft /></button>
        {view(media[pop], 'max-h-[75vh] max-w-full rounded-lg object-contain')}
        <button aria-label="Next" onClick={() => setPop((pop + 1) % media.length)} className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand hover:bg-lime"><ChevronRight /></button>
      </div>
      <div className="flex justify-center gap-3" onClick={e => e.stopPropagation()}>
        {media.map((x, i) => <button key={x.src} onClick={() => setPop(i)} aria-label={`Show ${i + 1}`} className={`relative h-16 w-16 overflow-hidden rounded border-2 ${i === pop ? 'border-lime' : 'border-transparent opacity-60 hover:opacity-100'}`}>
          {x.type === 'video' ? <video src={`${url(x)}#t=0.5`} muted preload="metadata" className="h-full w-full object-cover" /> : <img src={url(x)} alt="" className="h-full w-full object-cover" />}
          {x.type === 'video' && <Play size={18} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white" />}
        </button>)}
      </div>
    </div>}
  </div>;
}

const tabs = ['Description', 'Ingredients', 'Nutrition', 'Shipping & Storage'] as const;

export default function ProductDetail({slug}: {slug: string}) {
  const p = getProduct(slug)!;
  const cart = useCart();
  const router = useRouter();
  const [size, setSize] = useState(p.sizes[0]);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [tab, setTab] = useState<(typeof tabs)[number]>('Description');
  const off = Math.round((1 - size.price / size.mrp) * 100);
  const related = products.filter(x => x.slug !== p.slug);
  const addToCart = (prod = p, s = size, q = qty) => cart.add({slug: prod.slug, name: prod.name, weight: s.weight, price: s.price, qty: q, image: prod.image});

  return <main className="mx-auto max-w-[1600px] px-[1%] pb-2">
    <Reveal />
    <Header count={cart.count} onCart={cart.open} onSearch={() => {}} />

    <div className="px-[4%] pt-8">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-sm font-medium hover:underline"><ArrowLeft size={16} /> Back</button>
      <nav aria-label="Breadcrumb" className="mt-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-brand">Home</Link><ChevronRight size={14} />
        <Link href="/#bestsellers" className="hover:text-brand">{p.category}</Link><ChevronRight size={14} />
        <span className="font-semibold text-brand">{p.name}</span>
      </nav>

      {/* ---- Main product block ---- */}
      <section className="mt-6 grid gap-10 lg:grid-cols-2">
        <Gallery name={p.name} media={[...(p.video ? [{type: 'video' as const, src: p.video}] : []), ...p.gallery.map(g => ({type: 'image' as const, src: g}))]} />

        <div className="text-brand">
          <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">{p.badge}</span>
          <h1 className="heading mt-3 text-4xl font-bold md:text-5xl">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm"><Stars value={p.rating} /><b>{p.rating}</b><a href="#reviews" className="text-gray-500 hover:underline">({p.reviewCount} reviews)</a></div>
          <p className="mt-4 max-w-lg text-gray-600">{p.short}</p>
          <div className="mt-5 flex items-end gap-3"><span className="text-4xl font-bold">{inr(size.price)}</span><span className="pb-1 text-sm text-gray-500">/{size.weight}</span><del className="pb-1 text-sm text-gray-400">{inr(size.mrp)}</del><span className="mb-1 rounded bg-lime px-2 py-0.5 text-xs font-bold">{off}% OFF</span></div>

          <p className="mt-6 text-sm font-semibold">Size</p>
          <div className="mt-2 flex flex-wrap gap-3">{p.sizes.map(s => <button key={s.weight} onClick={() => setSize(s)}
            className={`rounded-lg border px-4 py-2 text-sm transition ${s.weight === size.weight ? 'border-brand bg-brand/5 font-bold' : 'border-gray-300 text-gray-500 hover:border-brand'}`}>{s.weight}</button>)}</div>

          <div className="mt-6 flex items-center gap-3 text-sm"><span className="text-gray-600">Quantity:</span>
            <button aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))} className="flex h-8 w-8 items-center justify-center rounded border hover:border-brand"><Minus size={14} /></button>
            <span className="w-6 text-center font-bold">{qty}</span>
            <button aria-label="Increase quantity" onClick={() => setQty(q => Math.min(p.stock, q + 1))} className="flex h-8 w-8 items-center justify-center rounded border hover:border-brand"><Plus size={14} /></button></div>
          <p className="mt-4 text-sm"><span className="text-gray-600">Subtotal</span> <b className="ml-2 text-base">{inr(size.price * qty)}</b></p>
          <p className="mt-3 text-sm"><span className="text-gray-600">Delivered:</span> <b>{deliveryDate()}</b>{p.stock <= 10 && <span className="ml-4 text-xs font-semibold text-red-700">Only {p.stock} items left</span>}</p>

          <div className="mt-6 flex gap-3">
            <button onClick={() => addToCart()} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-brand font-semibold text-white transition hover:bg-[#0d3a29]"><ShoppingCart size={18} /> Add to cart</button>
            <button onClick={() => setLiked(l => !l)} aria-label="Add to wishlist" aria-pressed={liked} className="flex h-12 w-12 items-center justify-center rounded-lg border hover:border-brand"><Heart size={18} fill={liked ? 'currentColor' : 'none'} className={liked ? 'text-red-600' : ''} /></button>
          </div>

          <div className="mt-6 flex flex-wrap justify-between gap-4 border-t pt-5 text-sm">
            <span className="flex items-center gap-2"><Store size={16} /> Fresh from our Mysore kitchen</span>
            <span className="flex items-center gap-2"><Truck size={16} /> Free delivery above Rs.499</span>
            <span className="flex items-center gap-2"><Leaf size={16} /> No preservatives</span>
          </div>
        </div>
      </section>

      {/* ---- Product details: image + tabbed info ---- */}
      <section className="reveal mt-20 grid overflow-hidden rounded-3xl bg-[#f6f4ee] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[320px]">
          <img src={`/images/${p.gallery[1] ?? p.image}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/10 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-xs font-bold tracking-[.25em] text-lime">THE DETAILS</p>
            <p className="heading mt-2 text-3xl md:text-4xl">{p.name}</p>
            <p className="mt-2 max-w-sm text-sm text-white/85">{p.short}</p>
          </div>
        </div>
        <div className="p-6 md:p-12">
          <div className="grid gap-8 md:grid-cols-[190px_1fr]">
          <div role="tablist" aria-orientation="vertical" className="flex gap-2 overflow-x-auto md:flex-col md:gap-0 md:border-l md:border-brand/15">
            {tabs.map((t, i) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`group -ml-px flex shrink-0 items-center gap-3 border-l-2 px-4 py-3 text-left text-sm transition max-md:rounded-full max-md:border max-md:py-2 ${tab === t ? 'border-brand font-semibold text-brand max-md:bg-brand max-md:text-white' : 'border-transparent text-gray-500 hover:text-brand max-md:border-gray-300'}`}>
              <span className={`heading text-xs max-md:hidden ${tab === t ? 'text-[#8C1C2B]' : 'text-gray-400'}`}>0{i + 1}</span>{t}</button>)}
          </div>
          <div key={tab} className="hero-text min-h-[200px] text-gray-700">
            {tab === 'Description' && <><h3 className="heading text-2xl text-brand">About this product</h3><p className="mt-3 text-[17px] leading-relaxed">{p.description}</p></>}
            {tab === 'Ingredients' && <><h3 className="heading text-2xl text-brand">What goes in</h3>
              <div className="mt-4 flex flex-wrap gap-2">{p.ingredients.replace(/\.$/, '').split(/,\s*/).map(i => <span key={i} className="rounded-full border border-brand/20 bg-white px-3 py-1.5 text-sm">{i}</span>)}</div></>}
            {tab === 'Nutrition' && <><h3 className="heading text-2xl text-brand">Nutrition facts</h3><p className="text-xs text-gray-500">Approx. values per 100 g</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{p.nutrition.map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-4"><p className="heading text-2xl text-brand">{v}</p><p className="text-xs uppercase tracking-wider text-gray-500">{k}</p></div>)}</div></>}
            {tab === 'Shipping & Storage' && <><h3 className="heading text-2xl text-brand">Shipping &amp; storage</h3>
              <ul className="mt-4 space-y-3 text-[15px]">
                <li className="flex gap-3"><Truck className="mt-0.5 shrink-0 text-brand" size={18} />Ships within 24 hours from Mysore; arrives in 2–5 working days across India.</li>
                <li className="flex gap-3"><Leaf className="mt-0.5 shrink-0 text-brand" size={18} />Free delivery on orders above Rs.499.</li>
                <li className="flex gap-3"><ShieldCheck className="mt-0.5 shrink-0 text-brand" size={18} />{p.shelfLife}</li>
              </ul></>}
          </div>
          </div>
        </div>
      </section>

      {/* ---- Promise strip ---- */}
      <section className="reveal mt-6 grid gap-px overflow-hidden rounded-3xl bg-[#2c6650] sm:grid-cols-2 lg:grid-cols-4">
        {[[Leaf, 'Pure ingredients', 'Cold-pressed oils, real ghee, no preservatives.'], [Store, 'Small-batch fresh', 'Made in small batches in our Mysore kitchen.'], [ShieldCheck, 'Hygienic packing', 'Sealed, food-grade pouches that lock in crunch.'], [RotateCcw, 'Easy returns', 'Damaged in transit? We’ll replace it, no fuss.']].map(([Icon, t, d]) => {
          const I = Icon as typeof Leaf; return <div key={t as string} className="group flex items-start gap-4 bg-brand p-6 text-white transition hover:bg-[#0d3a29]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-brand transition group-hover:scale-110"><I size={22} /></span>
            <div><p className="heading text-lg">{t as string}</p><p className="mt-1 text-sm text-white/75">{d as string}</p></div></div>; })}
      </section>

      {/* ---- Reviews ---- */}
      <section id="reviews" className="reveal mt-16 grid gap-10 lg:grid-cols-[320px_1fr]">
        <div>
          <h2 className="heading text-2xl font-bold">Customer reviews</h2>
          <div className="mt-4 flex items-center gap-3"><span className="text-5xl font-bold">{p.rating}</span><div><Stars value={p.rating} /><p className="mt-1 text-sm text-gray-500">{p.reviewCount} reviews</p></div></div>
          {[5, 4, 3, 2, 1].map((n, i) => { const pct = [78, 15, 5, 1, 1][i]; return <div key={n} className="mt-2 flex items-center gap-2 text-sm"><span className="w-4">{n}</span><Star size={12} className="text-[#F5B700]" fill="currentColor" /><div className="h-2 flex-1 rounded bg-gray-100"><div className="h-full rounded bg-brand" style={{width: `${pct}%`}} /></div><span className="w-8 text-right text-gray-500">{pct}%</span></div>; })}
        </div>
        <div className="divide-y">
          {p.reviews.map(r => <article key={r.name} className="py-5 first:pt-0">
            <div className="flex items-center justify-between"><p className="font-semibold">{r.name}</p><span className="text-xs text-gray-500">{r.date}</span></div>
            <div className="mt-1"><Stars value={r.rating} size={14} /></div>
            <p className="mt-2 text-gray-700">{r.text}</p></article>)}
        </div>
      </section>

      {/* ---- Related products ---- */}
      <section className="reveal mt-16 pb-12">
        <h2 className="heading text-2xl font-bold">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {related.map(r => <article key={r.slug} className="lift">
            <Link href={`/product/${r.slug}`} className="block aspect-[329/408] overflow-hidden rounded-xl"><img src={`/images/${r.image}`} alt={r.name} className="zoom h-full w-full object-cover" /></Link>
            <Link href={`/product/${r.slug}`}><h3 className="heading mt-2 text-lg font-bold hover:underline">{r.name}</h3></Link>
            <div className="flex items-center gap-2 text-xs"><Stars value={r.rating} size={12} /><span className="text-gray-500">({r.reviewCount})</span></div>
            <div className="mt-1 flex gap-3 text-sm font-bold"><span>{inr(r.sizes[0].price)}</span><del className="text-gray-300">{inr(r.sizes[0].mrp)}</del></div>
            <button onClick={() => addToCart(r, r.sizes[0], 1)} className="mt-2 h-9 w-full rounded-full border border-gray-300 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white">Add to cart</button>
          </article>)}
        </div>
      </section>
    </div>
    <Footer />
  </main>;
}
