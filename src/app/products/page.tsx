import type {Metadata} from 'next';
import AllProducts from '@/components/AllProducts';
export const metadata: Metadata = {title: 'All Products | Hari Govinda’s', description: 'Shop all traditional sweets and savouries from Hari Govinda’s.'};
export default function Page() { return <AllProducts />; }
