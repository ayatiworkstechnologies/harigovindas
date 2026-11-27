'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import {ArrowRight, Gift, Star, Sparkles, LayoutGrid} from 'lucide-react';
import {products, inr} from '@/lib/catalog';

const links = [
  [LayoutGrid, 'All products', 'Browse the full range', '/products'],
  [Star, 'Best sellers', 'Our most-loved snacks', '/#bestsellers'],
  [Sparkles, 'Signature collection', 'Mysore Pak, Kaju Katli & more', '/#collection'],
  [Gift, 'Gift boxes', 'Hampers for every occasion', '/gifting'],
] as const;

/** Mega dropdown for the header's "Shop All" item. */
export default function ShopMenu({onClose}: {onClose: () => void}) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return <div className="absolute left-1/2 top-[calc(100%-8px)] z-50 w-[min(1240px,94vw)] -translate-x-1/2 pt-3" onClick={onClose}>
    <div className="menu-in grid overflow-hidden rounded-2xl border border-gray-100 bg-white font-sans shadow-2xl md:grid-cols-[340px_1fr]">
      <div className="flex flex-col p-7">
        <p className="text-[11px] font-bold tracking-[.2em] text-gray-500">SHOP</p>
        <ul className="mt-3 flex-1 divide-y divide-gray-100">
          {links.map(([I, t, d, h], i) => <li key={t} className="menu-item" style={{animationDelay: `${80 + i * 60}ms`}}><Link href={h} className="group flex items-center gap-4 py-4">
            <span className="heading w-6 text-sm text-gray-300 transition group-hover:text-[#8C1C2B]">0{i + 1}</span>
            <span className="flex-1">
              <span className="heading flex items-center gap-2 text-xl text-brand transition group-hover:translate-x-1"><I size={16} strokeWidth={1.6} className="text-brand/60" />{t}</span>
              <span className="mt-0.5 block text-xs text-gray-500">{d}</span>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowRight size={15} className="transition group-hover:-rotate-45" /></span>
          </Link></li>)}
        </ul>
      </div>
      <div className="bg-[#f6f4ee] p-6">
        <p className="text-[11px] font-bold tracking-[.2em] text-gray-500">POPULAR RIGHT NOW</p>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.slice(0, 4).map((p, i) => <Link key={p.slug} href={`/product/${p.slug}`} style={{animationDelay: `${160 + i * 70}ms`}} className="menu-item group overflow-hidden rounded-xl bg-white transition hover:-translate-y-1 hover:shadow-lg">
            <div className="aspect-[4/5] overflow-hidden"><img src={`/images/${p.image}`} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="px-3 py-2"><p className="heading truncate text-sm text-brand">{p.name}</p><p className="text-xs text-gray-500">from {inr(p.sizes[0].price)}</p></div>
          </Link>)}
        </div>
      </div>
    </div>
  </div>;
}
