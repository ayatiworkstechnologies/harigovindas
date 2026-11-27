'use client';
import {useState} from 'react';
import {useCart} from '@/components/CartProvider';
import Reveal from '@/components/Reveal';
import Header from '@/components/Header';
import {Hero,Heritage,Promo} from '@/components/Banner';
import Collection from '@/components/Collection';
import Products from '@/components/Products';
import Footer from '@/components/Footer';
import FeatureCarousel from '@/components/FeatureCarousel';
import ReelsSlider from '@/components/ReelsSlider';
import FloatingReel from '@/components/FloatingReel';

// Section: "Feature Carousel" (GSAP product slider — src/components/FeatureCarousel.tsx).
// Hidden for now; set to true to show it again.
const SHOW_FEATURE_CAROUSEL = false;
export default function Home(){const cart=useCart();const [query,setQuery]=useState('');return <main className="mx-auto flex max-w-[1600px] flex-col gap-8 px-[1%] pb-2 md:gap-14"><Reveal/><div><Header count={cart.count} onCart={cart.open} onSearch={setQuery}/><Hero/></div><Heritage id="about"/><Collection/><Products query={query}/><ReelsSlider/>{SHOW_FEATURE_CAROUSEL&&<FeatureCarousel/>}<Promo id="gifting"/><Footer/><FloatingReel/></main>}
