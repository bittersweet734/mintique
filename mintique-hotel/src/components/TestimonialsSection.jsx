import { useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck, Quote } from 'lucide-react';
import { testimonials } from '../data/hotelData';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const guest = testimonials[index];
  function move(step) {
    setIndex((current) => (current + step + testimonials.length) % testimonials.length);
  }

  return (
    <section aria-labelledby="testimonials-title" aria-roledescription="carousel" className="border-t border-line bg-white py-20 lg:py-24">
      <div className="wrap text-center">
        <h2 id="testimonials-title" className="eyebrow">Guest stories</h2>
        <figure aria-live="polite" aria-atomic="true" className="mx-auto mt-5 max-w-3xl">
          <Quote aria-hidden="true" size={30} className="mx-auto mb-4 text-eucalyptus" />
          <blockquote className="font-serif text-3xl leading-tight font-semibold sm:text-5xl">“{guest.quote}”</blockquote>
          <figcaption className="mt-6 text-sm text-sage">
            <p className="font-bold text-ink">{guest.name} · {guest.origin}</p>
            <p className="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5">
              <BadgeCheck size={16} aria-hidden="true" className="text-eucalyptus" /> Verified stay · {guest.room}
            </p>
          </figcaption>
        </figure>
        <div className="mt-7 flex items-center justify-center gap-4">
          <button type="button" className="icon-button" aria-label="Previous testimonial" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
          <span className="min-w-10 text-xs font-bold text-sage">{index + 1} / {testimonials.length}</span>
          <button type="button" className="icon-button" aria-label="Next testimonial" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
