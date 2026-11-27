'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Gift, PenLine, Truck, Building2, ArrowRight} from 'lucide-react';
import PageShell from './PageShell';
import {useCart} from './CartProvider';
import {ListingHeader, FilterTabs, ShopCard} from './ListingUI';
import {gifts, occasions, inr} from '@/lib/catalog';

const perks = [[Gift, 'Premium packaging'], [PenLine, 'Personal note'], [Truck, 'Pan India delivery'], [Building2, 'Bulk & corporate']] as const;

export default function GiftingPage() {
  const [occ, setOcc] = useState('All');
  const cart = useCart();
  const list = occ === 'All' ? gifts : gifts.filter(g => g.occasion.includes(occ));
  const tabs: [string, number][] = [['All', gifts.length], ...occasions.map(o => [o, gifts.filter(g => g.occasion.includes(o)).length] as [string, number])];

  return <PageShell>
    <ListingHeader crumb="Gifting" title="Gifts that taste like" accent="tradition" image="pakage-promo.png" text="Curated hampers of Mysore’s finest sweets and savouries — for festivals, weddings, teams and every thank-you." />

    <section className="mx-[4%] mt-6 grid grid-cols-2 divide-gray-200 border-y border-gray-200 md:grid-cols-4 md:divide-x">
      {perks.map(([I, t]) => <div key={t} className="flex items-center justify-center gap-3 py-5 text-sm font-medium text-brand"><I size={18} strokeWidth={1.6} />{t}</div>)}
    </section>

    <section id="gift-boxes" className="scroll-mt-4 px-[4%] py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="heading text-3xl text-brand md:text-4xl">Shop by occasion</h2>
        <p className="text-sm text-gray-500">{list.length} gift box{list.length === 1 ? '' : 'es'}</p>
      </div>
      <div className="mt-6"><FilterTabs items={tabs} value={occ} onChange={setOcc} /></div>
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(g => <ShopCard key={g.slug} image={g.image} name={g.name} meta={g.occasion.join(' · ')} tag={g.tag} rating={g.rating}
          off={Math.round((1 - g.price / g.mrp) * 100)} price={inr(g.price)} mrp={inr(g.mrp)} addLabel="Add box"
          onAdd={() => cart.add({slug: `gift-${g.slug}`, name: g.name, weight: 'Gift box', price: g.price, qty: 1, image: g.image})}>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-gray-600"><span className="font-semibold text-brand">{g.contents.length} items · </span>{g.contents.join(', ')}</p>
        </ShopCard>)}
      </div>
    </section>

    <section className="mx-[4%] mb-12 grid items-center gap-8 overflow-hidden rounded-2xl bg-brand text-white md:grid-cols-[1.3fr_1fr]">
      <div className="p-8 md:p-12">
        <p className="text-xs tracking-[.2em] text-lime">CUSTOM GIFTING</p>
        <h2 className="heading mt-3 text-3xl md:text-4xl">Planning a wedding or corporate order?</h2>
        <p className="mt-4 max-w-md text-sm text-white/80">Custom hampers with your choice of sweets, savouries, branding and notes.</p>
        <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:gap-3 hover:bg-lime">Request a quote <ArrowRight size={16} /></Link>
      </div>
      <img src="/images/sav.png" alt="" className="h-full max-h-[320px] w-full object-cover" />
    </section>
  </PageShell>;
}
