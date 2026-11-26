import { useEffect, useRef } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { destinations } from '../data/destinations';
import { money, nightsBetween } from '../data/booking';

const dateLabel = new Intl.DateTimeFormat('en-PH', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

export default function BookingConfirmation({ confirmation, onReturn }) {
  const heading = useRef(null);
  const { room, stay, reference, trip } = confirmation;
  const nights = stay && nightsBetween(stay.checkIn, stay.checkOut);
  const guests = stay && stay.adults + stay.children;
  const details = stay ? [
    ['Demo reference', reference],
    ['Guests', guests + (guests === 1 ? ' guest' : ' guests')],
    ['Check-in', dateLabel.format(new Date(stay.checkIn))],
    ['Check-out', dateLabel.format(new Date(stay.checkOut))],
  ] : [];
  const image = trip ? destinations.find((place) => place.name === trip.destination)?.image : room.image;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current.focus({ preventScroll: true });
  }, []);

  return (
    <main className="wrap grid min-h-screen max-w-3xl place-items-center py-12" aria-labelledby="confirmation-title">
      <article className="w-full overflow-hidden rounded-lg border border-line bg-white shadow-sm">
        <div className="relative isolate grid min-h-64 place-items-center overflow-hidden bg-eucalyptus p-6 text-center text-white">
          <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-[#142e27]/80" />
          <div>
            <span className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-[#C1EFDF] text-eucalyptus"><Check aria-hidden="true" /></span>
            <p className="mb-2 text-xs font-bold tracking-widest uppercase">{trip ? 'Trip plan complete' : 'Demo booking complete'}</p>
            <h1 id="confirmation-title" ref={heading} tabIndex={-1} className="font-serif text-5xl font-semibold sm:text-6xl">Thank you for booking!</h1>
            <p className="mt-2 text-sm">Mintique Hotel · El Nido, Palawan</p>
          </div>
        </div>
        <div className="p-5 sm:p-8">
          {trip ? (
            <div className="mb-5">
              <h2 className="font-serif text-3xl font-semibold">{trip.service}</h2>
              <p className="mt-3 font-bold">{trip.detail}</p>
              <p className="mt-3 text-sm text-sage">This is a trip plan. Confirm availability and book directly with your provider.</p>
              <a className="mt-3 inline-block text-sm font-bold text-eucalyptus underline" href={trip.link} target="_blank" rel="noreferrer">{trip.label} (opens in a new tab)</a>
            </div>
          ) : (<>
          <h2 className="font-serif text-3xl font-semibold">{room.name}</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-line py-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-sage">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
            <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              <dt className="text-sm text-sage">Estimated total · {nights} {nights === 1 ? 'night' : 'nights'}</dt>
              <dd className="text-xl font-bold text-eucalyptus">{money(room.rate * nights)}</dd>
            </div>
          </dl>
          <p className="my-5 text-sm leading-6 text-sage">This demo does not reserve a room or collect payment. For a real stay, confirm availability directly with the hotel.</p>
          </>)}
          <button className="button" onClick={onReturn}><ArrowLeft size={17} aria-hidden="true" /> Back to page</button>
        </div>
      </article>
    </main>
  );
}
