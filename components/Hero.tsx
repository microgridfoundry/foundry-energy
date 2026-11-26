export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink flex flex-col min-h-[min(92vh,860px)]">
      <img
        src="/wlce-droneshot.jpg"
        alt="Water Lilies from the air: terraced homes with solar roofs"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="cut-panel absolute inset-0 bg-ink" />
      <div className="cut-strike absolute inset-0 bg-sun" />
      <div className="wrap relative z-10 w-full mt-auto pt-36 slant-room">
        <h1 className="text-white font-bold leading-[0.98] tracking-tight text-[clamp(42px,5.6vw,80px)] max-w-[7.2em]">
          Impact capital, working for local communities
        </h1>
        <p className="mt-6 text-lg sm:text-[19px] text-mist max-w-[25em]">
          A not-for-profit Community Interest Company, focused on securing
          impact capital and putting it to work in clean energy with communities
          that have the most to gain.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <a href="/contact" className="btn btn-sun">Work with us</a>
          <a href="/projects" className="btn btn-line">See our projects</a>
        </div>
      </div>
    </section>
  );
}
