import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BookingWidget from './components/BookingWidget';
import PhilosophySection from './components/PhilosophySection';
import RoomsSection from './components/RoomsSection';
import BookingConfirmation from './components/BookingConfirmation';
import RoomModal from './components/RoomModal';
import AmenitiesSection from './components/AmenitiesSection';
import DiningSection from './components/DiningSection';
import TestimonialsSection from './components/TestimonialsSection';
import DestinationSection from './components/DestinationSection';
import TravelPlanner from './components/TravelPlanner';
import Footer from './components/Footer';
import { initialStay, updateStay, validateStay } from './data/booking';

export default function App() {
  const [destination, setDestination] = useState('Palawan');
  const [stay, setStay] = useState(initialStay);
  const [search, setSearch] = useState(null);
  const [booking, setBooking] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!search) return;
    const heading = document.getElementById('rooms-title');
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [search]);

  function changeStay(key, value) {
    setStay((current) => updateStay(current, key, value));
    setError('');
  }

  function searchRooms(event) {
    event.preventDefault();
    const message = validateStay(stay);
    setError(message);
    if (message) return;
    setSearch({ ...stay });
  }

  if (confirmation) {
    return <BookingConfirmation confirmation={confirmation} onReturn={() => {
      setConfirmation(null);
      requestAnimationFrame(() => {
        const target = document.getElementById(confirmation.trip ? 'travel-title' : 'rooms-title');
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    }} />;
  }

  const roomsSection = (
    <RoomsSection search={search} onClear={() => {
      setSearch(null);
      requestAnimationFrame(() => {
        const heading = document.getElementById('rooms-title');
        heading?.focus({ preventScroll: true });
        heading?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    }} onSelect={(room) => setBooking({ room, stay: search ?? stay })} />
  );

  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Navbar onBook={() => setBooking({ room: null, stay })} />
      <main id="main">
        <HeroSection />
        <BookingWidget stay={stay} onChange={changeStay} onSearch={searchRooms} error={error} />
        {search && roomsSection}
        <DestinationSection onPlan={(name) => {
          setDestination(name);
          document.getElementById('travel-title').focus({ preventScroll: true });
          document.getElementById('travel').scrollIntoView();
        }} />
        <TravelPlanner destination={destination} onDestinationChange={setDestination} onConfirm={(trip) => setConfirmation({ trip })} />
        <PhilosophySection />
        {!search && roomsSection}
        <AmenitiesSection />
        <DiningSection />
        <TestimonialsSection />
      </main>
      <Footer />
      {booking && <RoomModal initialRoom={booking.room} initialStay={booking.stay}
        onClose={() => setBooking(null)} onConfirm={(room, updated) => {
          const random = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, '0').toUpperCase();
          setConfirmation({ room, stay: updated, reference: 'MNT-' + random });
          setStay(updated);
          if (search) setSearch(updated);
          setError('');
          setBooking(null);
        }} />}
    </div>
  );
}
