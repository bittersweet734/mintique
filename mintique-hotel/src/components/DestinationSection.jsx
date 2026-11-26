import { ArrowUpRight, MapPin } from 'lucide-react';
import { destinations } from '../data/destinations';

export default function DestinationSection({ onPlan }) {
  return (
    <section id="destinations" className="wrap py-20 lg:py-28" aria-labelledby="destinations-title">
      <p className="eyebrow mb-4">Explore the Philippines</p>
      <h2 id="destinations-title" className="heading">Where do you want to go?</h2>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((place) => (
          <article key={place.name} className="destination-card group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-lg bg-[#20372F] text-white shadow-sm">
            <img src={place.image} alt={place.alt} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-110 group-focus-within:scale-110" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />
            <div className="p-6">
              <p className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase"><MapPin size={14} aria-hidden="true" /> {place.highlight}</p>
              <h3 className="mt-1 font-serif text-5xl font-semibold">{place.name}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/95">{place.description}</p>
              <button onClick={() => onPlan(place.name)} aria-label={'Plan a trip to ' + place.name} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#C1EFDF] hover:underline">
                Plan this trip <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
