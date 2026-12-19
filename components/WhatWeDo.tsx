/** What Foundry does: the four streams of the business model, in words only. */
export const streams = [
  {
    title: "Operator services",
    short: "Running a community's smart local energy system, day to day.",
    body:
      "We run a community's smart local energy system and energy company day to day: metering, billing, compliance and suppliers, in the community's name.",
  },
  {
    title: "Flex aggregation",
    short: "Community batteries traded for flexibility.",
    body:
      "We aggregate and trade communities' batteries for flexibility. Most of what they earn goes to the community.",
  },
  {
    title: "Capacity building",
    short: "Helping community energy organisations grow their own teams.",
    body:
      "We help community energy organisations build their own capacity, with training and ongoing support from first steps to a running programme.",
  },
  {
    title: "Data and research",
    short: "Studies for communities and partners.",
    body:
      "Studies and analysis for communities and partners planning smart local energy systems.",
  },
];

const rules = ["border-ink", "border-brand", "border-brand", "border-sun"];

/** The four streams as cards. `detail` shows the full text (on /how-we-work). */
export function StreamCards({ detail = false }: { detail?: boolean }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {streams.map((s, i) => (
        <li key={s.title} className={`border-t-[6px] pt-5 ${rules[i]}`}>
          <h3 className="text-[23px] font-bold text-ink leading-tight">
            {s.title}
          </h3>
          <p className="mt-2 text-base">{detail ? s.body : s.short}</p>
        </li>
      ))}
    </ul>
  );
}

const who = [
  {
    title: "Communities",
    body:
      "Community energy organisations in England and Wales: community benefit societies, co-operatives and Community Interest Companies, each rooted in a place.",
  },
  {
    title: "Partners",
    body:
      "Local authorities and housing associations, working alongside the communities they serve.",
  },
  {
    title: "Funders",
    body:
      "Impact investors and corporates who want clean energy to reach communities that have the most to gain, with the outcomes reported.",
  },
];

export default function WhatWeDo() {
  return (
    <>
      <section id="how-we-work" className="bg-white py-24">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
            <p className="text-ink font-display font-semibold leading-tight text-[clamp(26px,3vw,40px)]">
              Our mission is to help communities found, finance, build, own and
              operate smart local energy systems.
            </p>
            <figure>
              <img
                src="/wlce-battery-install.jpg"
                alt="A community battery being craned into place at Water Lilies"
                className="w-full aspect-[16/10] object-cover rounded-md"
              />
              <figcaption className="mt-2 text-sm text-gray-500">
                Installing the community battery at Water Lilies, Bristol.
              </figcaption>
            </figure>
          </div>
          <h2 className="mt-20 text-ink font-bold tracking-tight leading-none text-[clamp(30px,3.6vw,48px)]">
            What we do
          </h2>
          <div className="mt-10">
            <StreamCards detail />
          </div>
        </div>
      </section>

      <section className="bg-ink text-mist py-24">
        <div className="wrap">
          <h2 className="text-white font-bold tracking-tight text-[clamp(34px,4.4vw,60px)] leading-none">
            Who we work with
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-10">
            {who.map((w) => (
              <div key={w.title} className="border-t-2 border-sun pt-5">
                <h3 className="text-white text-2xl font-bold">{w.title}</h3>
                <p className="mt-2.5">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
