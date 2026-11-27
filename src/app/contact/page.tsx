import type {Metadata} from 'next';
import ContactPage from '@/components/ContactPage';
export const metadata: Metadata = {title: 'Contact Us | Hari Govinda’s', description: 'Get in touch with Hari Govinda’s for orders, gifting and enquiries.'};
export default function Page() { return <ContactPage />; }
