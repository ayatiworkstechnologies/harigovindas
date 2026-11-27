import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {products, getProduct} from '@/lib/catalog';
import ProductDetail from '@/components/ProductDetail';

export const generateStaticParams = () => products.map(p => ({slug: p.slug}));
export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return {title: p ? `${p.name} | Hari Govinda’s` : 'Product | Hari Govinda’s', description: p?.short};
}
export default async function Page({params}: {params: Promise<{slug: string}>}) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return <ProductDetail slug={p.slug} />;
}
