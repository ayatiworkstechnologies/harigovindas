type Props={id?:string};

export function Heritage({id}:Props){return <section id={id} className="reveal relative mt-3 overflow-hidden rounded-xl">
  <img src="/images/heritage.png" alt="" className="block w-full min-h-[220px] object-cover object-right"/>
  <div className="absolute inset-y-0 left-0 flex w-[55%] md:w-[42%] flex-col justify-center gap-3 p-5 md:pl-[3.5%] pb-[6%] text-[#4a3b1c]">
    <h2 className="heading text-xl sm:text-3xl lg:text-4xl leading-snug">Where Mysore’s Sweet &amp; Savoury Heritage Lives</h2>
    <p className="text-xs md:text-base">Crafted with tradition, served with love and freshness.</p>
  </div></section>}

/** Desktop: the 1440×500 artwork, with live text placed and scaled to match it. Phones: text above, packs below. */
export function Promo({id}:Props){return <section id={id} className="munch reveal relative mt-3 overflow-hidden rounded-xl">
  <img src="/images/munch-banner.webp" alt="Hari Govinda’s murukku, sev and khakhra packs on a cane tray" width={1440} height={500} className="munch-art"/>
  <div className="munch-copy grid justify-items-start">
    <h2 className="heading uppercase">Munch for moods.<br/>Not just for cravings.</h2>
    <p>Authentic taste, premium ingredients, unforgettable experiences</p>
    <a href="/products" className="heading">Shop Now</a>
  </div></section>}
