/** What Foundry reports, in words (see _business_model/BUSINESS-MODEL.md). */
const groups = [
  {
    title: "For communities",
    rule: "border-brand",
    items: [
      {
        title: "Upskilled local teams",
        body:
          "We help communities' own local teams build the skills to run their energy systems.",
      },
      {
        title: "Solar and storage",
        body: "Solar and batteries brought into the programme and run well.",
      },
      {
        title: "Flexibility",
        body: "Community batteries aggregated and traded for flexibility.",
      },
      {
        title: "Earnings kept locally",
        body:
          "Most of what batteries and other flexible energy assets earn goes back to the community.",
      },
    ],
  },
  {
    title: "For impact investors",
    rule: "border-sun",
    items: [
      {
        title: "Clean energy delivered",
        body:
          "Megawatt hours of clean energy delivered to communities that have the most to gain.",
      },
      {
        title: "Household savings",
        body: "Lower energy bills for the people who live there.",
      },
      {
        title: "Value kept locally",
        body:
          "Surplus that stays in the community, funding local initiatives and warm spaces.",
      },
    ],
  },
];

export default function Impact() {
  return (
    <section id="impact" className="bg-white py-24">
      <div className="wrap space-y-20">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="text-ink font-bold tracking-tight leading-none text-[clamp(30px,3.6vw,48px)]">
              {g.title}
            </h2>
            <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {g.items.map((m) => (
                <div key={m.title} className={`border-t-[6px] pt-4 ${g.rule}`}>
                  <dt className="font-display font-bold text-ink text-[22px] leading-tight">
                    {m.title}
                  </dt>
                  <dd className="mt-2.5 text-base">{m.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
