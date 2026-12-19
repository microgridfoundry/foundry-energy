/**
 * The insight behind the mission, in solid yellow (see _business_model/VISION.md).
 * `slant` cuts the top edge on the diagonal and overlaps the section above
 * (which needs .slant-room).
 */
export default function CapitalAndTrust(
  { slant = false }: { slant?: boolean },
) {
  return (
    <section
      id="capital-and-trust"
      className={`relative z-20 bg-sun text-ink pb-20 ${
        slant ? "slant-top" : "pt-20"
      }`}
    >
      <div className="wrap grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-end">
        <h2 className="font-bold leading-none tracking-tight text-[clamp(38px,5.4vw,76px)]">
          Investors bring capital. Communities bring trust.
        </h2>
        <div className="text-lg font-medium space-y-3.5">
          <p>
            Both are needed to bring clean energy to the communities that have
            the most to gain, and Foundry brings them together.
          </p>
          <p>
            Our mission is to help communities found, finance, build, own and
            operate smart local energy systems, so the value stays with them.
          </p>
        </div>
      </div>
    </section>
  );
}
