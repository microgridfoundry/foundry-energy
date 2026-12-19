/**
 * The business model, in solid yellow. Told in words, never prices (see
 * CLAUDE.md). Shared by the homepage, /how-we-work and /impact.
 * `slant` cuts the top edge on the diagonal and overlaps the section above
 * (which needs .slant-room).
 */
export default function PayingForOutcomes(
  { slant = false, outcome = false }: { slant?: boolean; outcome?: boolean },
) {
  return (
    <section
      id="paying-for-outcomes"
      className={`relative z-20 bg-sun text-ink pb-20 ${
        slant ? "slant-top" : "pt-20"
      }`}
    >
      <div className="wrap grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-end">
        <h2 className="font-bold leading-none tracking-tight text-[clamp(38px,5.4vw,76px)]">
          Investors pay for outcomes. Communities keep more.
        </h2>
        <div className="text-lg font-medium space-y-3.5">
          <p>
            Impact investors and grant makers pay for each megawatt hour of
            clean energy delivered to communities that have the most to gain. We
            deliver it, measure it and report it.
          </p>
          <p>
            Their capital goes directly into the projects and the outcomes they
            deliver, and communities keep more of what their energy earns.
          </p>
        </div>
      </div>
      {outcome && (
        <div className="wrap mt-12">
          <div className="border-t-2 border-ink pt-6 grid lg:grid-cols-[1.2fr_1fr] gap-4 lg:gap-16">
            <h3 className="text-2xl sm:text-3xl font-bold">
              The outcome: clean energy where it matters most
            </h3>
            <p className="text-lg font-medium">
              Megawatt hours of clean, locally generated energy delivered to
              communities that have the most to gain, often left out of the
              energy transition.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
