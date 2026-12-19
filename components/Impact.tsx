const measures = [
  {
    title: "Household savings",
    body: "Lower energy bills for the people who live in our communities.",
  },
  {
    title: "Value kept in the community",
    body:
      "Surplus from local energy stays local, funding community initiatives and warm spaces.",
  },
  {
    title: "Organisational savings",
    body:
      "Shared operation and tools cut the running costs of each community energy company.",
  },
  {
    title: "Energy savings and lower emissions",
    body: "Less energy wasted and less carbon emitted.",
  },
  {
    title: "Peak demand reduction",
    body:
      "Batteries and smart control ease peak demand on the local grid and avoid carbon.",
  },
];

/** What we measure alongside megawatt hours delivered. */
export default function Impact() {
  return (
    <section id="impact" className="bg-white py-24">
      <div className="wrap">
        <h2 className="text-ink font-bold tracking-tight leading-none text-[clamp(34px,4.4vw,60px)] max-w-[12em]">
          What else we measure and report
        </h2>
        <dl className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
          {measures.map((m) => (
            <div key={m.title} className="border-t-[6px] border-brand pt-4">
              <dt className="font-display font-bold text-ink text-[22px] leading-tight">
                {m.title}
              </dt>
              <dd className="mt-2.5 text-base">{m.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
