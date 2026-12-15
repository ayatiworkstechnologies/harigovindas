'use client';
import {useState} from 'react';
import {useCart} from '@/components/CartProvider';
import HomeMotion from '@/components/HomeMotion';
import IntroHero from '@/components/IntroHero';
import {Promo} from '@/components/Banner';
import Collection from '@/components/Collection';
import Products from '@/components/Products';
import Footer from '@/components/Footer';
import FeatureCarousel from '@/components/FeatureCarousel';
import ReelsSlider from '@/components/ReelsSlider';
import FloatingReel from '@/components/FloatingReel';
import {TrustStrip,ShopByCategory,GiftBoxes,Testimonials,BrandValues,VisitUs} from '@/components/HomeSections';

// Section: "Feature Carousel" (GSAP product slider — src/components/FeatureCarousel.tsx).
// Hidden for now; set to true to show it again.
const SHOW_FEATURE_CAROUSEL = false;
export default function Home(){const cart=useCart();const [query,setQuery]=useState('');return <main className="home mx-auto flex max-w-[1600px] flex-col gap-8 px-[1%] pb-2 md:gap-14"><IntroHero count={cart.count} onCart={cart.open} onSearch={setQuery}/><TrustStrip/><ShopByCategory/><Products query={query}/><Collection/><Promo id="gifting"/><GiftBoxes/><ReelsSlider/>{SHOW_FEATURE_CAROUSEL&&<FeatureCarousel/>}<Testimonials/><BrandValues/><VisitUs/><Footer/><FloatingReel/><HomeMotion/></main>}
