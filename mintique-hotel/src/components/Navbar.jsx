import { useRef, useState } from 'react';
import { ArrowUpRight, Leaf, Menu, X } from 'lucide-react';
import { navigation } from '../data/hotelData';

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function book() {
    if (open) toggle.current.focus();
    setOpen(false);
    onBook();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[#F9FBF9]/90 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}>
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Leaf aria-hidden="true" className="size-6 text-eucalyptus" />
          <span className="font-serif text-3xl leading-none font-bold">Mintique Hotel</span>
        </a>
        <nav aria-label="Main navigation" className="hidden gap-5 lg:flex">
          {navigation.map(([label, href]) => <a key={href} href={href} className="text-sm font-semibold hover:text-eucalyptus">{label}</a>)}
        </nav>
        <button className="button hidden lg:inline-flex" onClick={book}>Book Now <ArrowUpRight size={16} aria-hidden="true" /></button>
        <button ref={toggle} className="icon-button lg:hidden" onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-lg lg:hidden">
        <div className="wrap grid gap-1 py-4">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-sm px-3 py-3 text-sm hover:bg-[#F0F7F4]">{label}</a>
          ))}
          <button className="button mt-2" onClick={book}>Book Now <ArrowUpRight size={16} aria-hidden="true" /></button>
        </div>
      </nav>
    </header>
  );
}
