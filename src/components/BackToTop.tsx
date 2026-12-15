'use client';
import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {useCart} from './CartProvider';

/** Floating "back to top" button — appears after scrolling, bottom-right, below the floating reel and above the cart bar. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const {count} = useCart();
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on(); window.addEventListener('scroll', on, {passive: true});
    return () => window.removeEventListener('scroll', on);
  }, []);
  const top = () => window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  return <button onClick={top} aria-label="Back to top"
    className={`intro-hide fixed right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-xl ring-2 ring-white transition-all duration-300 hover:-translate-y-1 hover:bg-lime hover:text-brand ${count > 0 ? 'bottom-24' : 'bottom-4'} ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
    <ArrowUp size={20} />
  </button>;
}
