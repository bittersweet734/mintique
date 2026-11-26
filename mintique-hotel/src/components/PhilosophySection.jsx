import { metrics, photos } from '../data/hotelData';

export default function PhilosophySection() {
  return (
    <section aria-labelledby="philosophy-title" className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24 lg:py-32">
      <div>
        <p className="eyebrow mb-4">Our philosophy</p>
        <h2 id="philosophy-title" className="heading">Space to slow down.</h2>
        <p className="mt-6 max-w-lg text-base leading-8 text-sage">
          At Mintique, the details are deliberately simple. Open-air walkways connect the suites, locally made pieces sit beside natural textures, and breakfast can stretch well into the morning.
        </p>
        <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-line pt-6">
          {metrics.map(([value, label]) => (
            <div className="flex flex-col gap-1" key={label}>
              <dt className="order-2 text-xs font-semibold text-sage sm:text-sm">{label}</dt>
              <dd className="font-serif text-4xl font-semibold text-eucalyptus sm:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="relative isolate mr-3 after:absolute after:inset-0 after:-z-10 after:translate-x-3 after:translate-y-3 after:border after:border-mint">
        <img src={photos.philosophy} loading="lazy" alt="Sunlit interior with natural textures and a sculptural chair"
          className="aspect-[4/5] max-h-[30rem] w-full bg-[#F0F7F4] object-cover" />
      </figure>
    </section>
  );
}
