import {ArrowRight} from 'lucide-react';

// NOTE: email is a placeholder (see ContactPage) — replace with the real address.
const cols = [
  ['Shop', [['All Products', '/products'], ['Best Sellers', '/#bestsellers'], ['Signature Sweets', '/#collection'], ['Gift Boxes', '/gifting']]],
  ['Quick Links', [['About Us', '/about'], ['Contact Us', '/contact'], ['Corporate Gifting', '/gifting'], ['Visit Our Store', '/contact']]],
] as const;
const socials = [['Facebook', 'Facebook'], ['X', 'x'], ['Instagram', 'Instagram'], ['YouTube', 'Youtube'], ['LinkedIn', 'linkedIn']];

export default function Footer() {
  return <footer className="reveal mt-3 rounded-xl bg-lime px-[6%] pb-20 pt-14 min-[1440px]:pb-7 md:px-[4%] md:pt-20">
    <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[2.1fr_1fr_1fr_auto]">
      <div className="col-span-2 lg:col-span-1">
        <p className="text-base uppercase tracking-wide">Get in Touch</p>
        <a href="mailto:hello@harigovindas.example" className="group mt-6 flex h-14 max-w-[400px] items-center justify-between gap-3 rounded-full border border-brand pl-6 pr-2 text-[15px] transition-colors hover:bg-brand hover:text-white">
          <span className="truncate">hello@harigovindas.example</span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors group-hover:bg-lime group-hover:text-brand"><ArrowRight size={18} /></span>
        </a>
        <a href="tel:+918167825665" className="mt-6 inline-block text-[15px] hover:underline">+91 8167825665</a>
        <p className="mt-2 max-w-[340px] text-[15px] leading-relaxed">Mysore - Bangalore Highway, Kalasthavadi (Payana), Mandya, Karnataka - 571477</p>
      </div>
      {cols.map(([title, links]) => <nav key={title} aria-label={title}>
        <p className="text-base font-bold uppercase tracking-wide">{title}</p>
        <ul className="mt-6 space-y-2 text-[15px]">{links.map(([l, h]) => <li key={l}><a href={h} className="hover:underline">{l}</a></li>)}</ul>
      </nav>)}
      <ul className="col-span-2 flex items-center gap-5 self-start lg:col-span-1" aria-label="Social channels">{socials.map(([label, file]) => <li key={file}><a href="#" aria-label={label} className="block transition hover:opacity-70"><img src={`/images/${file}.svg`} alt="" className="h-6 w-6" /></a></li>)}</ul>
    </div>

    <div className="mt-16 flex flex-col gap-12 md:mt-24 md:flex-row md:items-end md:justify-between">
      <p className="heading max-w-[680px] text-[2rem] font-light leading-[1.15] md:text-[2.6rem] lg:text-5xl lg:leading-[1.12]">Mysore’s sweet and savoury heritage — <strong className="font-bold">crafted with tradition, served with love and freshness.</strong> <span className="mt-5 block font-sans text-[15px] font-normal leading-relaxed tracking-normal">Delivering across India.</span></p>
      <a href="/" className="shrink-0"><img src="/images/logo.svg" alt="Hari Govinda’s" className="h-28 w-auto md:h-36 lg:h-44" /></a>
    </div>

    <div className="mt-14 flex flex-col gap-2 text-[13px] md:mt-20 md:flex-row md:justify-between md:gap-6">
      <p>Design &amp; Developed by Ayatiworks</p>
      <p>Copyright @ 2026 by hari govinda’s - All Right Reserved</p>
    </div>
  </footer>;
}
