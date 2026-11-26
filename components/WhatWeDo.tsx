export const offers = [
  {
    title: "Partner with impact investors",
    short: "Agree the outcomes their capital should achieve.",
    body:
      "We work with a small group of impact investors whose goals go beyond financial return: lower carbon, lower energy bills, less poverty, regeneration. Together we agree the outcomes their capital should achieve.",
  },
  {
    title: "Develop projects with communities",
    short: "Clean energy owned locally, where it matters most.",
    body:
      "We find and develop projects with the communities that have the most to gain: renewables, batteries, electrification and smart local energy systems, owned locally through a community energy company.",
  },
  {
    title: "Run them for the long term",
    short: "Day-to-day operation and battery optimisation.",
    body:
      "We operate each community energy company day to day (metering, billing, compliance and suppliers) and optimise its batteries, so the value stays in the community.",
  },
  {
    title: "Report lasting outcomes",
    short: "Clean energy delivered, measured in megawatt hours.",
    body:
      "We measure the clean energy delivered to each community in megawatt hours, and report it with the other outcomes to investors and communities for the life of each investment.",
  },
];

const rules = ["border-ink", "border-brand", "border-brand", "border-sun"];

/** The four steps. `detail` shows the full text (on /how-we-work). */
export function Steps({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {offers.map((offer, i) => (
        <li key={offer.title} className={`border-t-[6px] pt-4 ${rules[i]}`}>
          <span className="block font-display font-bold text-ink text-[84px] leading-[0.9]">
            {i + 1}
          </span>
          <h3 className="mt-3.5 text-[23px] font-bold text-ink leading-tight">
            {offer.title}
          </h3>
          <p className="mt-2 text-base">{detail ? offer.body : offer.short}</p>
        </li>
      ))}
    </ol>
  );
}

const who = [
  {
    title: "Impact investors",
    body:
      "A small group of investors who want their capital to deliver lasting outcomes for people and places.",
  },
  {
    title: "Communities",
    body:
      "Each project is owned locally by a community energy company (community benefit societies, co-operatives and Community Interest Companies) in England and Wales.",
  },
  {
    title: "Partners",
    body:
      "Local authorities and housing associations join us alongside the communities they serve.",
  },
];

export default function WhatWeDo() {
  return (
    <>
      <section id="how-we-work" className="bg-white py-24">
        <div className="wrap">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
            <p className="text-ink font-display font-semibold leading-tight text-[clamp(26px,3vw,40px)]">
              We are focused on one thing: securing impact capital and managing
              its deployment with communities, from first project to lasting
              outcomes.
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
          <div className="mt-16">
            <Steps detail />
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
