import {ArrowUpRight} from 'lucide-react';

const items = [
  ['Mysore Pak', 'mysore-pak-card.jpg', '#bestsellers'],
  ['Butter Murukku', 'butter-murukku-card.jpg', '#bestsellers'],
  ['Kaju Katli', 'kaju-katli-card.jpg', '#bestsellers'],
  ['Madras Mixture', 'madras-mixture-card.jpg', '/product/madras-mixture'],
] as const;

export default function Collection() {
  return <section id="collection" className="reveal px-[6%] py-20 md:px-[4%] md:py-28 lg:py-32">
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-16">
      <h2 className="heading text-[2.1rem] font-light leading-[1.12] md:text-5xl lg:text-6xl">Explore Our <strong className="block font-bold">Signature Collection</strong></h2>
      <div className="max-w-[360px] md:pb-1.5">
        <p className="text-[15px] leading-relaxed text-gray-500">A carefully curated selection of traditional sweets and savory delights.</p>
        <a href="/products" className="group mt-5 inline-flex items-center gap-2 border-b border-brand pb-1 text-[15px] font-semibold">View All <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
      </div>
    </div>

    {/* Each photo has its name printed along the bottom edge; the 8:9 frame crops that off so the name can sit below as text. */}
    <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:gap-x-8 md:gap-y-14 lg:grid-cols-4">
      {items.map(([name, img, href]) => <a key={img} href={href} className="group block lg:even:mt-14">
        <div className="aspect-[8/9] overflow-hidden rounded-2xl bg-[#f6f4ee]"><img src={`/images/${img}`} alt="" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" /></div>
        <p className="heading mt-5 flex items-center justify-between gap-2 text-lg md:text-2xl">{name}<ArrowUpRight size={20} strokeWidth={1.5} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></p>
      </a>)}
    </div>
  </section>;
}
