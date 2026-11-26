import { useId, useRef } from 'react';
import { ArrowRight, ChevronDown, Minus, Plus, Users } from 'lucide-react';
import { localDate, nextDay } from '../data/booking';

export function StayFields({ stay, onChange }) {
  const id = useId();
  const guests = useRef(null);
  const trigger = useRef(null);

  return (
    <>
      <label className="grid min-w-0 gap-2 text-xs font-bold" htmlFor={id + '-arrival'}>
        Check-in
        <input className="field" id={id + '-arrival'} type="date" required value={stay.checkIn} min={localDate()}
          onChange={(event) => onChange('checkIn', event.target.value)} />
      </label>
      <label className="grid min-w-0 gap-2 text-xs font-bold" htmlFor={id + '-departure'}>
        Check-out
        <input className="field" id={id + '-departure'} type="date" required value={stay.checkOut}
          min={stay.checkIn ? nextDay(stay.checkIn) : nextDay(localDate())}
          onChange={(event) => onChange('checkOut', event.target.value)} />
      </label>
      <div className="min-w-0">
        <span className="mb-2 block text-xs font-bold" id={id + '-guests'}>Guests</span>
        <details ref={guests} className="relative" onKeyDown={(event) => {
          if (event.key === 'Escape' && guests.current.open) {
            event.preventDefault();
            event.stopPropagation();
            guests.current.open = false;
            trigger.current.focus();
          }
        }} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) guests.current.open = false;
        }}>
          <summary ref={trigger} aria-labelledby={id + '-guests ' + id + '-count'}
            className="field flex min-h-11 cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
            <Users size={16} className="shrink-0 text-eucalyptus" aria-hidden="true" />
            <span id={id + '-count'}>{stay.adults + stay.children} guests</span>
            <ChevronDown size={15} className="ml-auto shrink-0" aria-hidden="true" />
          </summary>
          <div className="absolute left-0 z-20 mt-2 w-full min-w-52 space-y-3 rounded-sm border border-line bg-white p-3 shadow-xl sm:left-auto sm:right-0">
            {[['adults', 'Adults', 1, 4], ['children', 'Children', 0, 3]].map(([key, label, min, max]) => (
              <div className="flex items-center justify-between gap-2" key={key}>
                <span className="text-sm font-semibold">{label}</span>
                <div className="flex items-center gap-2">
                  <button type="button" className="icon-button size-8" aria-label={'Decrease ' + key}
                    disabled={stay[key] <= min} onClick={() => onChange(key, stay[key] - 1)}><Minus size={14} aria-hidden="true" /></button>
                  <span aria-live="polite" className="w-3 text-center text-sm">{stay[key]}</span>
                  <button type="button" className="icon-button size-8" aria-label={'Increase ' + key}
                    disabled={stay[key] >= max || stay.adults + stay.children >= 4}
                    onClick={() => onChange(key, stay[key] + 1)}><Plus size={14} aria-hidden="true" /></button>
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </>
  );
}

export default function BookingWidget({ stay, onChange, onSearch, error }) {
  return (
    <div className="wrap relative z-20 -mt-12">
      <form aria-label="Check room availability" noValidate onSubmit={onSearch}
        className="mx-auto max-w-5xl rounded-sm border border-line bg-white p-4 shadow-[0_14px_45px_#142f241a] sm:p-6 lg:px-8">
        <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <StayFields stay={stay} onChange={onChange} />
          <button type="submit" className="button min-h-11">Check Availability <ArrowRight size={17} aria-hidden="true" /></button>
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
      </form>
    </div>
  );
}
