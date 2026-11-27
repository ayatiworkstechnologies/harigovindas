import HeroVideo from './HeroVideo';
type Props={id?:string};
const btn="heading inline-block rounded-full bg-white px-5 py-1.5 text-brand text-sm md:text-base shadow hover:bg-lime transition";

export function Hero(){return <section className="relative mt-3 h-[480px] overflow-hidden rounded-xl bg-brand md:h-[600px]">
  <h1 className="sr-only">Hari Govinda’s — The Royal Mysore Pak</h1>
  <HeroVideo/>
</section>}

export function Heritage({id}:Props){return <section id={id} className="reveal relative mt-3 overflow-hidden rounded-xl">
  <img src="/images/heritage.png" alt="" className="block w-full min-h-[220px] object-cover object-right"/>
  <div className="absolute inset-y-0 left-0 flex w-[55%] md:w-[42%] flex-col justify-center gap-3 p-5 md:pl-[3.5%] pb-[6%] text-[#4a3b1c]">
    <h2 className="heading text-xl sm:text-3xl lg:text-4xl leading-snug">Where Mysore’s Sweet &amp; Savoury Heritage Lives</h2>
    <p className="text-xs md:text-base">Crafted with tradition, served with love and freshness.</p>
  </div></section>}

export function Promo({id}:Props){return <section id={id} className="reveal relative mt-3 overflow-hidden rounded-xl bg-[#1a2621]">
  <img src="/images/promo.png" alt="" className="absolute inset-0 h-full w-full object-cover object-left"/>
  <div className="relative grid items-center gap-6 p-6 md:grid-cols-2 md:p-[4%]">
    <div className="flex flex-col gap-4 text-[#e8d58a]">
      <h2 className="heading text-3xl lg:text-5xl uppercase leading-tight">Munch for moods.<br/>Not just for cravings.</h2>
      <p className="text-sm md:text-lg text-white/90">Authentic taste, premium ingredients, unforgettable experiences</p>
      <div><a href="/products" className={btn}>Shop Now</a></div>
    </div>
    <img src="/images/pakage-promo.png" alt="Royal Namkeen, Crispy Spiral Murukku and Premium Crunchy Khakhra packs" className="mx-auto w-full max-w-[480px] transition duration-500 hover:scale-105 hover:-rotate-1"/>
  </div></section>}
