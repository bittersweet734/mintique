import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { StayFields } from './BookingWidget';
import { rooms } from '../data/hotelData';
import { money, nightsBetween, updateStay, validateStay } from '../data/booking';

export default function RoomModal({ initialRoom, initialStay, onClose, onConfirm }) {
  const dialog = useRef(null);
  const [stay, setStay] = useState(initialStay);
  const [room, setRoom] = useState(() => initialRoom ?? rooms.find((item) => item.guests >= initialStay.adults + initialStay.children));
  const [submitted, setSubmitted] = useState(false);
  const feedback = useRef(null);
  const guests = stay.adults + stay.children;
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const stayError = validateStay(stay);
  const error = stayError || (!room ? 'Choose a room.' : guests > room.guests ? `This room sleeps up to ${room.guests} guests.` : '');

  useEffect(() => {
    const modal = dialog.current;
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      modal.close();
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (submitted && error) feedback.current?.focus();
  }, [submitted, error]);

  return (
    <dialog ref={dialog} aria-labelledby="reservation-title" onCancel={(event) => {
      event.preventDefault();
      onClose();
    }} onClick={(event) => {
      if (event.target === event.currentTarget) onClose();
    }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-sm border border-line bg-white text-ink shadow-2xl backdrop:bg-ink/65">
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-2">
          <div>
            <p className="eyebrow mb-2">Mintique Hotel</p>
            <h2 id="reservation-title" className="font-serif text-4xl leading-none font-semibold">Booking summary</h2>
          </div>
          <button className="icon-button" aria-label="Close booking summary" onClick={onClose} autoFocus>
            <X size={19} aria-hidden="true" />
          </button>
        </div>
          <form className="grid gap-4" noValidate onChange={() => setSubmitted(false)} onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
            if (!error) onConfirm(room, stay);
          }}>
            <label className="grid gap-2 text-xs font-bold">
              Room
              <select className="field" value={room?.id ?? ''} required
                onChange={(event) => setRoom(rooms.find((item) => item.id === event.target.value))}>
                <option value="">Choose a room</option>
                {rooms.map((item) => <option key={item.id} value={item.id}>{item.name} · {money(item.rate)}/night</option>)}
              </select>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <StayFields stay={stay} onChange={(key, value) => setStay((current) => updateStay(current, key, value))} />
            </div>
            <div aria-live="polite" className="flex flex-wrap items-center justify-between gap-2 rounded-sm bg-[#F0F7F4] p-4 text-sm">
              <span>{room && !stayError ? `${money(room.rate)} × ${nights} ${nights === 1 ? 'night' : 'nights'}` : 'Estimated room total'}</span>
              <strong className="text-lg text-eucalyptus">{room && !stayError ? money(room.rate * nights) : '—'}</strong>
            </div>
            {(submitted && error || room && guests > room.guests) && <p ref={feedback} tabIndex={-1} role="alert" className="text-sm text-red-800">{error}</p>}
            <p className="text-sm text-sage">Thank you for choosing us.</p>
            <button type="submit" className="button">Review stay <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
      </div>
    </dialog>
  );
}
