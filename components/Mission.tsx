import SimtricityLink from "./SimtricityLink.tsx";

/** /about: the mission, the insight and the context (see _business_model/VISION.md). */
export default function Mission() {
  return (
    <section id="mission" className="bg-white py-24">
      <div className="wrap">
        <h2 className="text-ink font-bold tracking-tight leading-[1.04] text-[clamp(30px,3.8vw,52px)] max-w-[20em]">
          Our mission is to help communities found, finance, build, own and
          operate smart local energy systems.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-6 text-lg leading-relaxed">
          <p>
            Community energy and smart local energy projects let people
            generate, store and share their own clean power. This keeps the
            wealth from energy local: lowering household bills and funding local
            initiatives and warm spaces. It means tackling climate change is
            something communities can take part in and benefit from.
          </p>
          <p>
            But these projects are hard to deliver. They are tricky to plan,
            expensive to build, difficult to make profitable, and they need
            specialist software to run. Batteries, where much of a project's
            earning potential sits, must be actively managed to reach it. So
            many community energy projects struggle to secure investment, stall
            before they start, or never earn the money they could.
          </p>
          <p>
            Impact investors have the capital; communities have the local trust.
            Both are needed. Foundry brings them together and works with
            communities across the whole life of their systems, so they don't
            have to become energy experts themselves.
          </p>
          <p className="font-semibold text-ink">
            Foundry is a not-for-profit Community Interest Company: the smart
            local energy operator for communities. Smart local energy systems
            need an operator and a software platform; we are the operator, and
            {" "}
            <SimtricityLink /> is the platform.
          </p>
        </div>
      </div>
    </section>
  );
}
