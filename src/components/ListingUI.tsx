'use client';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {Plus, Star, ChevronDown, Check} from 'lucide-react';

/** Shared page header for listing pages (Shop All, Gifting). */
export function ListingHeader({crumb, title, accent, text, image}: {crumb: string; title: string; accent: string; text: string; image: string}) {
  return <section className="mt-3 grid items-center overflow-hidden rounded-xl bg-[#f6f4ee] md:grid-cols-[1.1fr_0.9fr]">
    <div className="hero-text px-[6%] py-12 md:py-16">
      <p className="text-xs tracking-[.2em] text-gray-500"><a href="/" className="hover:text-brand">HOME</a> <span className="mx-1">/</span> <span className="text-brand">{crumb.toUpperCase()}</span></p>
      <h1 className="heading mt-4 text-5xl leading-[1.05] text-brand md:text-6xl">{title} <span className="italic text-[#8C1C2B]">{accent}</span></h1>
      <p className="mt-5 max-w-md text-[15px] leading-relaxed text-gray-600">{text}</p>
    </div>
    <div className="h-56 md:h-full md:min-h-[340px]"><img src={`/images/${image}`} alt="" className="h-full w-full object-cover" /></div>
  </section>;
}

/** Underline filter tabs with counts. */
export function FilterTabs({items, value, onChange}: {items: [string, number][]; value: string; onChange: (v: string) => void}) {
  return <div role="tablist" className="strip flex gap-7 overflow-x-auto border-b border-gray-200">
    {items.map(([label, n]) => <button key={label} role="tab" aria-selected={value === label} onClick={() => onChange(label)}
      className={`-mb-px shrink-0 border-b-2 pb-3 text-sm transition ${value === label ? 'border-brand font-semibold text-brand' : 'border-transparent text-gray-500 hover:text-brand'}`}>
      {label} <span className="ml-1 text-xs text-gray-400">{n}</span></button>)}
  </div>;
}

/** Image-first product card used on both listing pages. */
export function ShopCard({href, image, name, meta, tag, off, rating, price, mrp, children, onAdd, addLabel = 'Add to cart'}: {
  href?: string; image: string; name: string; meta: string; tag?: string; off: number; rating: number; price: string; mrp: string;
  children?: React.ReactNode; onAdd: () => void; addLabel?: string;
}) {
  const Img = <img src={`/images/${image}`} alt={name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />;
  return <article className="group flex flex-col">
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#f6f4ee]">
      {href ? <Link href={href} className="block h-full">{Img}</Link> : Img}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-between">
        {tag ? <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand backdrop-blur">{tag}</span> : <span />}
        <span className="rounded-full bg-[#8C1C2B] px-2.5 py-1 text-[11px] font-semibold text-white">−{off}%</span>
      </div>
      <button onClick={onAdd} aria-label={`${addLabel}: ${name}`}
        className="absolute bottom-3 right-3 flex h-11 min-w-11 items-center justify-center rounded-full bg-brand px-3 text-sm font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-[#0d3a29]">
        <Plus size={18} className="shrink-0" />
        <span className="grid grid-cols-[0fr] overflow-hidden transition-all duration-300 group-hover:grid-cols-[1fr]"><span className="min-w-0 overflow-hidden whitespace-nowrap pl-0 transition-all duration-300 group-hover:pl-2">{addLabel}</span></span>
      </button>
    </div>
    <div className="flex flex-1 flex-col pt-4">
      <div className="flex items-start justify-between gap-3">
        {href ? <Link href={href} className="heading text-xl leading-snug text-brand hover:underline">{name}</Link> : <h3 className="heading text-xl leading-snug text-brand">{name}</h3>}
        <span className="mt-1 flex shrink-0 items-center gap-1 text-xs font-semibold text-gray-700"><Star size={13} className="text-[#F5B700]" fill="currentColor" />{rating}</span>
      </div>
      <p className="mt-1 text-xs text-gray-500">{meta}</p>
      {children}
      <div className="mt-auto flex items-baseline gap-2 pt-3"><span className="text-lg font-bold text-brand">{price}</span><del className="text-sm text-gray-400">{mrp}</del></div>
    </div>
  </article>;
}

/** Custom dropdown (replaces the native <select>). */
export function Dropdown<T extends string>({label, value, options, onChange}: {label: string; value: T; options: Record<T, string>; onChange: (v: T) => void}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  return <div ref={ref} className="relative">
    <button onClick={() => setOpen(o => !o)} aria-haspopup="listbox" aria-expanded={open}
      className={`flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition ${open ? 'border-brand bg-white' : 'border-gray-200 bg-white hover:border-brand'}`}>
      <span className="text-gray-400">{label}:</span><span className="font-semibold text-brand">{options[value]}</span>
      <ChevronDown size={16} className={`text-brand transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
    {open && <ul role="listbox" className="absolute right-0 top-12 z-30 w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white p-1.5 shadow-xl">
      {(Object.keys(options) as T[]).map(k => <li key={k}><button role="option" aria-selected={k === value} onClick={() => { onChange(k); setOpen(false); }}
        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${k === value ? 'bg-[#f6f4ee] font-semibold text-brand' : 'text-gray-600 hover:bg-gray-50 hover:text-brand'}`}>
        {options[k]}{k === value && <Check size={16} />}</button></li>)}
    </ul>}
  </div>;
}
