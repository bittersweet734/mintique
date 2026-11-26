import { photos } from '../data/hotelData';

export default function DiningSection() {
  return (
    <section id="dining" aria-labelledby="dining-title" className="wrap grid items-center gap-8 py-20 md:grid-cols-2 lg:gap-20 lg:py-28">
      <img src={photos.dining} alt="Matcha latte with leaf-shaped foam art in a ceramic cup" loading="lazy"
        className="aspect-[4/3] max-h-[26rem] w-full bg-[#F0F7F4] object-cover" />
      <div>
        <p className="eyebrow mb-4">Dining</p>
        <h2 id="dining-title" className="heading">The Matcha Lounge.</h2>
        <p className="mt-5 max-w-md leading-8 text-sage">
          Take your time over hand-whisked matcha, pastries made in-house, and a breakfast menu built around seasonal produce.
        </p>
        <p className="mt-5 text-sm font-bold text-eucalyptus">Daily · 7:00 AM–6:00 PM</p>
      </div>
    </section>
  );
}
