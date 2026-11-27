'use client';
import Header from './Header';
import Footer from './Footer';
import Reveal from './Reveal';
import {useCart} from './CartProvider';
/** Shared header + footer wrapper for inner pages. */
export default function PageShell({children, onSearch = () => {}}: {children: React.ReactNode; onSearch?: (s: string) => void}) {
  const cart = useCart();
  return <main className="mx-auto max-w-[1600px] px-[1%] pb-2"><Reveal /><Header count={cart.count} onCart={cart.open} onSearch={onSearch} />{children}<Footer /></main>;
}
export function PageHero({title, text, crumb}: {title: string; text: string; crumb: string}) {
  return <section className="relative mt-3 overflow-hidden rounded-xl bg-brand px-[4%] py-14 text-white md:py-20">
    <img src="/images/promo.png" alt="" className="absolute inset-0 h-full w-full object-cover object-left opacity-60" />
    <div className="relative">
      <p className="text-xs tracking-[.2em] text-lime"><a href="/" className="hover:underline">HOME</a> / {crumb.toUpperCase()}</p>
      <h1 className="heading mt-3 text-4xl md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-xl text-sm text-white/85 md:text-base">{text}</p>
    </div>
  </section>;
}
