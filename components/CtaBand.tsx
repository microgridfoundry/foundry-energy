/** Closing photo band: blue panel cut on the diagonal, one call to action. */
export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src="/hazelmead-ev-chargers.jpg"
        alt="A car-club electric car charging at Hazelmead's community EV chargers"
        className="cut-photo-cta"
        style={{ objectPosition: "30% 55%" }}
      />
      <div className="cut-panel-cta absolute inset-0 bg-brand" />
      <div className="wrap relative z-10 py-24">
        <h2 className="text-white font-bold tracking-tight leading-[1.02] text-[clamp(34px,4.4vw,60px)] max-w-[9em]">
          Bring smart local energy to your community
        </h2>
        <p className="mt-4 mb-8 text-lg text-brand-light max-w-[24em]">
          Whether you run a community energy organisation, are starting one, or
          want to fund outcomes in communities, we'd like to hear from you.
        </p>
        <a href="/contact" className="btn btn-sun">Get in touch</a>
      </div>
    </section>
  );
}
