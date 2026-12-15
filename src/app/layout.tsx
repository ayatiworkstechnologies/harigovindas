import type { Metadata } from 'next';
import {Playfair, Manrope, League_Gothic} from 'next/font/google';
import './globals.css';
import {CartProvider} from '@/components/CartProvider';
import BackToTop from '@/components/BackToTop';

// Primary font — Playfair (variable: weight 300–900, optical size auto, width 100).
const playfair = Playfair({subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz', 'wdth'], variable: '--font-playfair', display: 'swap'});

// Secondary font — Manrope (variable: weight 200–800) for body text, buttons and UI.
const manrope = Manrope({subsets: ['latin'], variable: '--font-manrope', display: 'swap'});

// Poster font — only for the “Rich. Rooted. Real.” banner headline.
const gothic = League_Gothic({subsets: ['latin'], variable: '--font-gothic', display: 'swap'});

export const metadata: Metadata = {
  title: "Hari Govinda’s | Sweets & Savouries",
  description: 'Traditional sweets and savouries from Mysore.',
  icons: {
    icon: [{url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png'}, {url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png'}],
    apple: [{url: '/apple-touch-icon.png', sizes: '180x180'}],
  },
  manifest: '/site.webmanifest',
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en" className={`${playfair.variable} ${manrope.variable} ${gothic.variable}`}><body><CartProvider>{children}<BackToTop/></CartProvider></body></html>}
