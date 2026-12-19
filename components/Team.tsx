const people = [
  {
    name: "Damon Rand",
    role: "Platform and Operations",
    line:
      "Leads the Foundry's operations and technology, and founded the Simtricity platform the communities run on.",
  },
  {
    name: "Anna Hickman",
    role: "Partnerships and funding",
    line:
      "Works with impact investors and community energy groups to secure capital and get projects delivered.",
  },
];

export default function Team() {
  return (
    <section id="who-we-are" className="bg-ink text-mist py-24">
      <div className="wrap grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
        <div>
          <h2 className="text-white font-bold tracking-tight leading-none text-[clamp(34px,4.4vw,60px)]">
            Who we are
          </h2>
          <p className="mt-6 text-lg">
            The Foundry is a not-for-profit Community Interest Company. Our
            purpose is to put impact capital to work for communities, and what
            we earn serves that purpose.
          </p>
          <p className="mt-4 text-lg">
            Our platform supplier is Simtricity, whose software runs the
            metering, billing and battery trading for the communities we serve.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-10 content-start">
          {people.map((p) => (
            <div key={p.name} className="border-t-2 border-sun pt-5">
              <h3 className="text-white text-[28px] font-bold leading-tight">
                {p.name}
              </h3>
              <p className="mt-1 font-semibold text-sun">{p.role}</p>
              <p className="mt-3">{p.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
