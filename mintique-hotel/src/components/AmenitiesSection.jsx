import { amenities } from '../data/hotelData';

export default function AmenitiesSection() {
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="bg-[#F0F7F4] py-20 lg:py-24">
      <div className="wrap text-center">
        <p className="eyebrow mb-4">Amenities</p>
        <h2 id="amenities-title" className="heading">Make the day yours.</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map(({ icon: Icon, name, description }) => (
            <li key={name} className="px-3">
              <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-line bg-white text-eucalyptus">
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-2xl font-bold">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-sage">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
