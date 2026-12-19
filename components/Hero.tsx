export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink flex flex-col min-h-[min(92vh,860px)]">
      <img
        src="/wlce-droneshot.jpg"
        alt="Water Lilies from the air: terraced homes with solar roofs"
        className="cut-photo"
      />
      <div className="cut-panel absolute inset-0 bg-ink" />
      <div className="cut-strike absolute inset-0 bg-sun" />
      <div className="wrap relative z-10 w-full mt-auto pt-36 slant-room">
        <h1 className="text-white font-bold leading-[0.98] tracking-tight text-[clamp(42px,5.6vw,80px)] max-w-[7.2em]">
          Smart local energy, run for communities
        </h1>
        <p className="mt-6 text-lg sm:text-[19px] text-mist max-w-[25em]">
          Foundry is a not-for-profit Community Interest Company. We help
          communities across the whole life of their smart local energy systems,
          from securing the impact capital to operating the system for the long
          term.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <a href="/contact" className="btn btn-sun">Work with us</a>
          <a href="/projects" className="btn btn-line">See our projects</a>
        </div>
      </div>
    </section>
  );
}
