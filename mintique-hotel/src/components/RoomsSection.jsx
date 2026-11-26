import { ArrowUpRight, BedDouble, Maximize, Users } from 'lucide-react';
import { rooms } from '../data/hotelData';
import { money } from '../data/booking';

export default function RoomsSection({ search, onSelect, onClear }) {
  const visibleRooms = search ? rooms.filter((room) => room.guests >= search.adults + search.children) : rooms;
  const guestCount = search?.adults + search?.children;
  return (
    <section id="rooms" className="border-y border-line bg-[#F0F7F4]/55 py-20 lg:py-24" aria-labelledby="rooms-title">
      <div className="wrap">
        <p className="eyebrow mb-4">Rooms & suites</p>
        <h2 id="rooms-title" tabIndex={-1} className="heading">{search ? 'Matching rooms' : 'Find your room.'}</h2>
        {search && (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p role="status" className="text-sm text-sage">{visibleRooms.length} matching room types for {guestCount} {guestCount === 1 ? 'guest' : 'guests'} · {search.checkIn} to {search.checkOut}. Live availability requires hotel confirmation.</p>
            <button className="text-sm font-bold text-eucalyptus underline underline-offset-4" onClick={onClear}>Show all rooms</button>
          </div>
        )}
        {visibleRooms.length === 0 && <p className="mt-5 text-sage">No room fits this guest count. Try a smaller group.</p>}
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {visibleRooms.map((room) => (
            <article key={room.id} className="group flex flex-col overflow-hidden rounded-sm border border-line bg-white">
              <div className="overflow-hidden bg-[#E4EDE9]">
                <img src={room.image} alt={room.alt} loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="mb-2 text-sm text-sage"><strong className="text-eucalyptus">{money(room.rate)}</strong> / night</p>
                <h3 className="font-serif text-3xl leading-none font-semibold">{room.name}</h3>
                <p className="mt-3 text-sm leading-6 text-sage">{room.description}</p>
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-xs font-semibold text-sage">
                  <li className="flex items-center gap-1.5"><Maximize size={15} aria-hidden="true" /> {room.size} m²</li>
                  <li className="flex items-center gap-1.5"><BedDouble size={15} aria-hidden="true" /> {room.bed}</li>
                  <li className="flex items-center gap-1.5"><Users size={15} aria-hidden="true" /> Up to {room.guests}</li>
                </ul>
                <button onClick={() => onSelect(room)} aria-label={'Select Room: ' + room.name}
                  className="mt-5 flex min-h-11 items-center justify-between border-t border-line pt-3 text-sm font-bold text-eucalyptus hover:underline">
                  Select Room <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
