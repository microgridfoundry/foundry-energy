/** Closing photo band: blue panel cut on the diagonal, one call to action. */
export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src="/hazelmead-ev-chargers.jpg"
        alt="A car-club electric car charging at Hazelmead's community EV chargers"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 60%" }}
      />
      <div className="cut-panel-cta absolute inset-0 bg-brand" />
      <div className="wrap relative z-10 py-24">
        <h2 className="text-white font-bold tracking-tight leading-[1.02] text-[clamp(34px,4.4vw,60px)] max-w-[9em]">
          Put impact capital to work with communities
        </h2>
        <p className="mt-4 mb-8 text-lg text-brand-light max-w-[24em]">
          Talk to us about the outcomes you want your capital to achieve.
          Community energy groups are welcome too.
        </p>
        <a href="/contact" className="btn btn-sun">Work with us</a>
      </div>
    </section>
  );
}
