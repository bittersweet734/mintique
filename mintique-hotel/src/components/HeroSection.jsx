import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { destinations } from '../data/destinations';

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const count = destinations.length;
  const place = destinations[index];

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setTimeout(() => setIndex((current) => (current + 1) % count), 5500);
    return () => clearTimeout(timer);
  }, [count, hovered, index, playing]);

  function selectSlide(position) {
    if (position === index) {
      setPlaying((current) => !current);
      return;
    }
    setIndex(position);
    setPlaying(false);
  }

  return (
    <section aria-labelledby="hero-title" className="relative isolate grid min-h-[85vh] place-items-center bg-[#344941] text-center text-white">
      {destinations.map((slide, position) => (
        <img key={slide.name} src={slide.image} alt="" fetchPriority={position === 0 ? 'high' : 'low'}
          className={`absolute inset-0 -z-20 size-full object-cover object-center transition-opacity duration-1000 ${position === index ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#142e27]/10 via-[#142e27]/55 to-[#142e27]/75" />
      <div className="wrap hero-intro pt-24 pb-44">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] uppercase">
          <MapPin size={15} aria-hidden="true" /> El Nido, Palawan
        </p>
        <h1 id="hero-title" tabIndex={-1} className="font-serif text-6xl leading-[0.88] font-semibold tracking-tight sm:text-8xl lg:text-9xl">
          A quieter kind<br />of <em className="font-medium text-[#C1EFDF]">luxury.</em>
        </h1>
        <p className="mx-auto mt-7 max-w-md text-sm leading-relaxed text-white/95 sm:text-base">
          Stay in El Nido and plan the rest of your Philippine adventure, from island flights to airport pickups.
        </p>
      </div>
      <div className="absolute inset-x-4 bottom-16 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Destination slideshow"
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <span aria-live={playing ? 'off' : 'polite'} className="basis-full pb-1 text-sm font-semibold">{place.highlight}, {place.name} · {index + 1}/{count}</span>
        <div className="flex">
          {destinations.map((slide, position) => {
            const active = position === index;
            return (
              <button key={slide.name} type="button" aria-current={active ? 'true' : undefined}
                aria-label={active ? (playing ? 'Pause slideshow' : 'Play slideshow') + ' — ' + slide.name : 'Show ' + slide.name + ' photo'}
                onClick={() => selectSlide(position)} className="group grid size-10 place-items-center rounded-full">
                <span aria-hidden="true" className={`size-2.5 rounded-full border border-white transition-colors group-hover:bg-white ${active ? 'bg-[#C1EFDF]' : 'bg-black/35'}`} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
