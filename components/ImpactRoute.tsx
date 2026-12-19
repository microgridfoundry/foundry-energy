/**
 * Foundry as a delivery vehicle for impact: secondary to the operator story
 * (see _business_model/BUSINESS-MODEL.md). Words only: never a price.
 */
export default function ImpactRoute() {
  return (
    <section id="impact-investors" className="bg-sun text-ink py-20">
      <div className="wrap grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
        <h2 className="font-bold leading-none tracking-tight text-[clamp(34px,4.4vw,60px)]">
          For corporates and impact investors
        </h2>
        <div className="text-lg font-medium space-y-3.5">
          <p>
            Foundry is also a delivery vehicle for impact. Large corporates and
            impact investors fund clean energy for communities that have the
            most to gain, and pay for measurable, attributable outcomes:
            megawatt hours delivered, household savings and value kept locally.
            We deliver them and report them for the life of the investment.
          </p>
          <p>
            Your capital goes directly into the projects and their outcomes, and
            the communities keep the value.
          </p>
          <p className="pt-2">
            <a href="/contact" className="btn btn-ink">Talk to us</a>
          </p>
        </div>
      </div>
    </section>
  );
}
