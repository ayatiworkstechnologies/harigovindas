'use client';
import {createContext, useContext, useEffect, useState} from 'react';
import {Minus, Plus, X} from 'lucide-react';
import {inr} from '@/lib/catalog';

export type CartItem = {slug: string; name: string; weight: string; price: number; qty: number; image: string};
type Ctx = {items: CartItem[]; count: number; add: (i: CartItem) => void; setQty: (k: string, q: number) => void; remove: (k: string) => void; open: () => void};
const CartCtx = createContext<Ctx | null>(null);
const key = (i: {slug: string; weight: string}) => `${i.slug}|${i.weight}`;

export function CartProvider({children}: {children: React.ReactNode}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [show, setShow] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem('hg-cart') || '[]')); } catch {} }, []);
  useEffect(() => { localStorage.setItem('hg-cart', JSON.stringify(items)); }, [items]);

  const add = (i: CartItem) => { setItems(c => { const f = c.find(x => key(x) === key(i)); return f ? c.map(x => key(x) === key(i) ? {...x, qty: x.qty + i.qty} : x) : [...c, i]; }); setLast(i.name); setTimeout(() => setLast(l => l === i.name ? null : l), 2500); };
  const setQty = (k: string, q: number) => setItems(c => c.map(x => key(x) === k ? {...x, qty: Math.max(1, q)} : x));
  const remove = (k: string) => setItems(c => c.filter(x => key(x) !== k));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return <CartCtx.Provider value={{items, count, add, setQty, remove, open: () => setShow(true)}}>
    {children}
    {count > 0 && <div aria-hidden className="h-20" />}
    {/* Sticky bottom cart bar — appears once something is in the cart */}
    {count > 0 && !show && <div className="intro-hide fixed inset-x-0 bottom-0 z-40 border-t border-brand/10 bg-white/95 shadow-[0_-6px_24px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 md:px-8">
        <div className="flex -space-x-3">{items.slice(0, 3).map(i => <img key={key(i)} src={`/images/${i.image}`} alt="" className="h-10 w-10 rounded-full border-2 border-white object-cover" />)}</div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-brand">{last ? `✓ ${last} added to cart` : `${count} item${count > 1 ? 's' : ''} in your cart`}</p>
          <p className="text-xs text-gray-500">Subtotal <b className="text-brand">{inr(total)}</b></p>
        </div>
        <button onClick={() => setShow(true)} className="h-11 rounded-full border border-brand px-5 text-sm font-bold text-brand transition hover:bg-brand/5">View cart</button>
        <button onClick={() => alert('Checkout is not connected yet.')} className="hidden h-11 rounded-full bg-brand px-6 text-sm font-bold text-white transition hover:bg-[#0d3a29] sm:block">Checkout</button>
      </div>
    </div>}
    {show && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShow(false)}>
      <aside role="dialog" aria-label="Shopping cart" className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl bg-white p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between"><h2 className="heading text-2xl">Your cart</h2><button onClick={() => setShow(false)} aria-label="Close cart"><X /></button></div>
        <div className="mt-4 min-h-0 flex-1 overflow-auto">
          {!items.length && <p className="mt-6">Your cart is empty.</p>}
          {items.map(i => <div key={key(i)} className="flex gap-3 border-b py-4">
            <img src={`/images/${i.image}`} alt="" className="h-16 w-14 rounded-lg object-cover" />
            <div className="flex-1"><p className="heading font-bold">{i.name}</p><p className="text-xs text-gray-500">{i.weight} · {inr(i.price)}</p>
              <div className="mt-2 flex items-center gap-2"><button aria-label="Decrease" onClick={() => setQty(key(i), i.qty - 1)} className="flex h-6 w-6 items-center justify-center rounded border"><Minus size={12} /></button><span className="w-5 text-center text-sm">{i.qty}</span><button aria-label="Increase" onClick={() => setQty(key(i), i.qty + 1)} className="flex h-6 w-6 items-center justify-center rounded border"><Plus size={12} /></button></div></div>
            <div className="flex flex-col items-end justify-between"><span className="text-sm font-bold">{inr(i.qty * i.price)}</span><button onClick={() => remove(key(i))} className="text-xs underline">Remove</button></div>
          </div>)}
        </div>
        {!!items.length && <div className="border-t pt-4"><div className="flex justify-between font-bold"><span>Subtotal</span><span>{inr(total)}</span></div>
          <button className="mt-4 h-11 w-full rounded-lg bg-brand font-bold text-white" onClick={() => alert('Checkout is not connected yet.')}>Checkout</button></div>}
        <p className="mt-3 text-xs text-gray-500">Demo cart — checkout is not connected.</p>
      </aside></div>}
  </CartCtx.Provider>;
}
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error('useCart outside CartProvider'); return c; };
