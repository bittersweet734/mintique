import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Facebook, Leaf, Mail, Phone } from 'lucide-react';
import { contact, navigation } from '../data/hotelData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="location" className="bg-[#20372F] text-white">
      <div className="wrap grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.7fr_1fr_1.25fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2 font-serif text-3xl font-bold">
            <Leaf className="text-mint" size={24} aria-hidden="true" /> Mintique Hotel
          </a>
          <p className="mt-4 max-w-52 text-sm leading-6 text-[#D8E8E1]">A boutique retreat in El Nido, Palawan.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mb-4 text-sm font-bold text-mint">Explore</h2>
          <ul className="space-y-2 text-sm">
            {navigation.map(([label, href]) => <li key={href}><a className="hover:underline" href={href}>{label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-bold text-mint">Contact & location</h2>
          <address className="text-sm leading-6 not-italic text-[#D8E8E1]">El Nido, Palawan<br />Philippines</address>
          <ul className="mt-3 space-y-2 text-sm text-[#D8E8E1]">
            <li className="flex items-center gap-2"><Mail size={15} aria-hidden="true" /> {contact.email}</li>
            <li className="flex items-center gap-2"><Phone size={15} aria-hidden="true" /> {contact.phone}</li>
            <li>
              <a href={contact.facebookPage || contact.facebookSearch} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 underline underline-offset-4">
                <Facebook size={15} aria-hidden="true" /> {contact.facebookPage ? 'Mintique Hotel on Facebook' : 'Search for Mintique Hotel on Facebook'}
              </a>
            </li>
          </ul>
          {!contact.facebookPage && <p className="mt-2 text-xs text-[#D8E8E1]">Sample contact details</p>}
          <a className="mt-3 inline-flex items-center gap-1 text-sm underline underline-offset-4"
            href="https://www.google.com/maps/search/?api=1&query=El+Nido%2C+Palawan">Find El Nido on Maps <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold text-mint">Newsletter</h2>
          <form aria-label="Newsletter signup" onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
            setEmail('');
          }} className="flex items-stretch gap-2">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input className="field min-w-0 flex-1" type="email" id="newsletter-email" name="email" autoComplete="email" placeholder="Email address"
              required value={email} onChange={(event) => { setEmail(event.target.value); setSubscribed(false); }} />
            <button className="grid w-11 shrink-0 place-items-center rounded-sm bg-mint text-ink hover:bg-[#BBE8DD]" aria-label="Subscribe to newsletter">
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
          <p role="status" className="mt-3 text-sm text-[#D8E8E1]">{subscribed && <>Thank you for subscribing — use code <strong>MINT10</strong></>}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="wrap py-5 text-xs text-[#D8E8E1]">© {new Date().getFullYear()} Mintique Hotel
          <a className="ml-4 underline underline-offset-4" href={import.meta.env.BASE_URL + 'photo-credits.txt'}>Destination photo credits</a>
        </p>
      </div>
    </footer>
  );
}
