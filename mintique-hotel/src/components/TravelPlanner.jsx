import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CarFront, Plane, Route } from 'lucide-react';
import { destinations } from '../data/destinations';
import { localDate, nextDay, nightsBetween } from '../data/booking';

const services = [
  { id: 'flight', label: 'Flights', icon: Plane, provider: 'Airline schedules', link: 'https://www.google.com/travel/flights' },
  { id: 'car', label: 'Car rentals', icon: CarFront, provider: 'Local car rentals' },
  { id: 'taxi', label: 'Airport taxis', icon: Route, provider: 'Local airport transfers' },
];

export default function TravelPlanner({ destination, onDestinationChange, onConfirm }) {
  const [mode, setMode] = useState('flight');
  const [origin, setOrigin] = useState('Manila');
  const [date, setDate] = useState(localDate);
  const [end, setEnd] = useState(() => nextDay(localDate()));
  const [passengers, setPassengers] = useState('2');
  const [dropoff, setDropoff] = useState('');
  const [error, setError] = useState('');
  const feedback = useRef(null);

  useEffect(() => {
    if (error) feedback.current?.focus();
  }, [error]);

  const service = services.find((item) => item.id === mode);
  const place = destinations.find((item) => item.name === destination);
  const departure = destinations.find((item) => item.name === origin);
  const maps = (query) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);

  function plan(event) {
    event.preventDefault();
    setError('');
    if (!date || !Number.isFinite(Date.parse(date)) || date < localDate()) {
      setError('Choose a travel date from today onward.');
      return;
    }
    if (mode === 'car' && !(nightsBetween(date, end) >= 1)) {
      setError('Choose a return date after your pickup date.');
      return;
    }
    if (mode === 'flight' && origin === destination) {
      setError('Choose a different departure and arrival airport.');
      return;
    }
    if (mode === 'taxi' && !dropoff.trim()) {
      setError('Enter your hotel or drop-off address.');
      return;
    }
    const count = passengers + (passengers === '1' ? ' traveler' : ' travelers');
    const detail = mode === 'flight'
      ? `${departure.airport} → ${place.airport} · ${date} · ${count}`
      : mode === 'car'
        ? `${place.name} · ${date} to ${end} · ${count}`
        : `${place.airport} → ${dropoff.trim()} · ${date} · ${count}`;
    onConfirm({ service: service.label, destination, detail, link: service.link ?? maps(`${service.provider} near ${place.airport}, Philippines`), label: service.provider });
  }

  return (
    <section id="travel" aria-labelledby="travel-title" className="bg-[#F0F7F4] py-20">
      <div className="wrap">
        <p className="eyebrow mb-4">Flights & ground transport</p>
        <h2 id="travel-title" tabIndex={-1} className="heading">Plan how you’ll get there.</h2>
        <div className="mt-8 rounded-lg border border-line bg-white p-4 shadow-sm sm:p-7">
          <div role="group" aria-label="Travel service" className="mb-6 flex flex-wrap gap-2">
            {services.map(({ id, label, icon: Icon }) => (
              <button key={id} type="button" aria-pressed={mode === id} onClick={() => { setMode(id); setError(''); }}
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line px-3 py-2 text-sm font-bold text-eucalyptus hover:bg-[#F0F7F4] aria-pressed:border-eucalyptus aria-pressed:bg-eucalyptus aria-pressed:text-white">
                <Icon size={17} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <form aria-label={'Plan ' + service.label.toLowerCase()} noValidate onSubmit={plan} className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4"
            onChange={() => { setError(''); }}>
            {mode === 'flight' && (
              <label className="grid gap-2 text-sm font-bold">From
                <select className="field" value={origin} onChange={(event) => setOrigin(event.target.value)}>
                  {destinations.map((item) => <option key={item.name} value={item.name}>{item.airport}</option>)}
                </select>
              </label>
            )}
            <label className="grid gap-2 text-sm font-bold">{mode === 'flight' ? 'To' : mode === 'taxi' ? 'Pickup airport' : 'Pickup destination'}
              <select className="field" value={destination} onChange={(event) => onDestinationChange(event.target.value)}>
                {destinations.map((item) => <option key={item.name} value={item.name}>{mode === 'car' ? item.name : item.airport}</option>)}
              </select>
            </label>
            {mode === 'taxi' && (
              <label className="grid gap-2 text-sm font-bold">Drop-off
                <input className="field" value={dropoff} onChange={(event) => setDropoff(event.target.value)} required maxLength={120} placeholder="Hotel or address" />
              </label>
            )}
            <label className="grid gap-2 text-sm font-bold">{mode === 'flight' ? 'Departure date' : 'Pickup date'}
              <input className="field" type="date" value={date} min={localDate()} required onChange={(event) => {
                const value = event.target.value;
                setDate(value);
                if (value && end <= value) setEnd(nextDay(value));
              }} />
            </label>
            {mode === 'car' && (
              <label className="grid gap-2 text-sm font-bold">Return date
                <input className="field" type="date" value={end} min={date ? nextDay(date) : nextDay(localDate())} required onChange={(event) => setEnd(event.target.value)} />
              </label>
            )}
            <label className="grid gap-2 text-sm font-bold">Travelers
              <select className="field" value={passengers} onChange={(event) => setPassengers(event.target.value)}>
                {[1, 2, 3, 4, 5, 6].map((number) => <option key={number}>{number}</option>)}
              </select>
            </label>
            <button type="submit" className="button">Review trip <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
          {error && <p ref={feedback} tabIndex={-1} role="alert" className="mt-4 scroll-mt-24 text-sm text-red-800">{error}</p>}
        </div>
      </div>
    </section>
  );
}
