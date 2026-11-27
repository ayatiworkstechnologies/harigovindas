'use client';
import {useState} from 'react';
import PageShell from './PageShell';
// NOTE: customer care number and head office address are real; emails and hours are placeholders — replace with real details. The form is not connected to a backend yet.
const blocks = [
  ['Customer care', ['+91 8167825665', 'Mon – Sat, 9:00 am – 8:00 pm']],
  ['Head office', ['Hotel Hari Govinda’s', 'Mysore - Bangalore Highway,', 'Kalasthavadi (Payana), Mandya,', 'Karnataka - 571477']],
  ['General enquiries', ['hello@harigovindas.example']],
  ['Bulk & corporate gifting', ['gifting@harigovindas.example']],
] as const;
const socials = [['Instagram', '#'], ['Facebook', '#'], ['YouTube', '#'], ['LinkedIn', '#']];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const field = 'w-full border-b border-gray-300 bg-transparent py-3 text-sm placeholder:text-gray-400 focus:border-b-2 focus:border-brand focus:outline-none focus-visible:outline-none';
  return <PageShell>
    {/* Contact block */}
    <section className="reveal mt-3 grid gap-12 rounded-xl border border-gray-100 bg-white px-[5%] py-14 md:py-20 lg:grid-cols-[0.9fr_1.6fr]">
      <div className="flex flex-col justify-between gap-10">
        <div>
          <h1 className="heading text-5xl text-brand md:text-7xl">Contact us</h1>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-gray-600">Get in touch with us for orders, festive gifting and any enquiries or questions.</p>
        </div>
        <nav className="flex flex-wrap gap-8">{socials.map(([l, h]) => <a key={l} href={h} className="text-sm font-semibold text-brand hover:underline">{l}</a>)}</nav>
      </div>
      <div>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {blocks.map(([t, lines]) => <div key={t}>
            <p className="text-xs text-gray-400">{t.toLowerCase()}</p>
            <div className="mt-3 space-y-1 text-sm font-semibold text-gray-900">{lines.map(l => l.includes('@') ? <a key={l} href={`mailto:${l}`} className="block hover:text-brand">{l}</a> : l.startsWith('+') ? <a key={l} href={`tel:${l.replace(/\s/g, '')}`} className="block hover:text-brand">{l}</a> : <p key={l}>{l}</p>)}</div>
          </div>)}
        </div>
        <div className="mt-12 overflow-hidden"><img src="/images/hero-video-poster.jpg" alt="Hari Govinda’s store" className="aspect-[16/7] w-full object-cover transition duration-700 hover:scale-105" /></div>
      </div>
    </section>

    {/* Minimal form */}
    <section className="reveal grid gap-12 px-[5%] py-16 lg:grid-cols-[0.9fr_1.6fr]">
      <div><h2 className="heading text-3xl text-brand md:text-4xl">Send a message</h2><p className="mt-4 max-w-xs text-sm text-gray-600">We usually reply within one working day.</p></div>
      <form onSubmit={e => { e.preventDefault(); setSent(true); (e.target as HTMLFormElement).reset(); }} className="grid gap-6 sm:grid-cols-2">
        <input required name="name" placeholder="Name" aria-label="Name" className={field} />
        <input name="phone" type="tel" placeholder="Phone" aria-label="Phone" className={field} />
        <input required name="email" type="email" placeholder="Email" aria-label="Email" className={`${field} sm:col-span-2`} />
        <select name="subject" aria-label="Subject" className={`${field} sm:col-span-2`}><option>General enquiry</option><option>Bulk / corporate gifting</option><option>Order & delivery</option><option>Feedback</option></select>
        <textarea required name="message" rows={3} placeholder="Message" aria-label="Message" className={`${field} resize-none sm:col-span-2`} />
        <div className="flex items-center gap-6 sm:col-span-2">
          <button className="h-11 rounded-full bg-brand px-8 text-sm font-semibold text-white transition hover:bg-[#0d3a29]">Send message</button>
          {sent && <p role="status" className="text-sm text-brand">Thank you! (Demo — not connected to email yet.)</p>}
        </div>
      </form>
    </section>
  </PageShell>;
}
