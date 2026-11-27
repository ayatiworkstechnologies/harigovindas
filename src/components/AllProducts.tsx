'use client';
import {useMemo, useState} from 'react';
import Link from 'next/link';
import {Search, Gift, ArrowRight} from 'lucide-react';
import PageShell from './PageShell';
import {useCart} from './CartProvider';
import {ListingHeader, FilterTabs, ShopCard, Dropdown} from './ListingUI';
import {products, inr, type Product} from '@/lib/catalog';

const sorts = {featured: 'Featured', low: 'Price: low to high', high: 'Price: high to low', rating: 'Top rated'} as const;

function Card({p}: {p: Product}) {
  const [size, setSize] = useState(p.sizes[0]); const cart = useCart();
  return <ShopCard href={`/product/${p.slug}`} image={p.image} name={p.name} meta={p.category} tag={p.badge} rating={p.rating}
    off={Math.round((1 - size.price / size.mrp) * 100)} price={inr(size.price)} mrp={inr(size.mrp)}
    onAdd={() => cart.add({slug: p.slug, name: p.name, weight: size.weight, price: size.price, qty: 1, image: p.image})}>
    <div className="mt-3 flex gap-1.5">{p.sizes.map(s => <button key={s.weight} onClick={() => setSize(s)} aria-pressed={size.weight === s.weight}
      className={`h-7 rounded-full px-3 text-[11px] font-semibold transition ${size.weight === s.weight ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{s.weight}</button>)}</div>
  </ShopCard>;
}

export default function AllProducts() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<keyof typeof sorts>('featured');
  const [cat, setCat] = useState('All');
  const cats: [string, number][] = [['All', products.length], ...[...new Set(products.map(p => p.category))].map(c => [c, products.filter(p => p.category === c).length] as [string, number])];
  const list = useMemo(() => {
    const l = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) && (cat === 'All' || p.category === cat));
    if (sort === 'low') l.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    if (sort === 'high') l.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    if (sort === 'rating') l.sort((a, b) => b.rating - a.rating);
    return l;
  }, [query, sort, cat]);

  return <PageShell onSearch={setQuery}>
    <ListingHeader crumb="Shop" title="Shop" accent="All" image="band-murukku.jpg" text="Handcrafted sweets and crispy savouries made with authentic recipes, premium ingredients and the rich taste of Mysore tradition." />

    <section className="px-[4%] py-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1"><FilterTabs items={cats} value={cat} onChange={setCat} /></div>
        <div className="flex items-center gap-3">
          <label className="relative"><Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search" aria-label="Search products" className="h-10 w-48 rounded-full border border-gray-200 bg-white pl-10 pr-4 text-sm hover:border-brand focus:border-brand focus:outline-none" /></label>
          <Dropdown label="Sort" value={sort} options={sorts} onChange={setSort} />
        </div>
      </div>
      <p className="mt-6 text-sm text-gray-500">Showing {list.length} product{list.length === 1 ? '' : 's'}</p>
      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 xl:grid-cols-4">{list.map(p => <Card key={p.slug} p={p} />)}</div>
      {!list.length && <p className="py-20 text-center text-gray-500">No products match your search.</p>}
    </section>

    <section className="mx-[4%] mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-lime px-8 py-8 md:flex-row md:items-center">
      <div className="flex items-center gap-4"><Gift size={32} className="text-brand" /><div><p className="heading text-2xl text-brand">Gifting someone special?</p><p className="text-sm text-brand/80">Curated hampers for festivals, weddings and teams.</p></div></div>
      <Link href="/gifting" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:gap-3">Explore gifting <ArrowRight size={16} /></Link>
    </section>
  </PageShell>;
}
