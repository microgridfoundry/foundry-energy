const people = [
  {
    name: "Damon Rand",
    role: "Director",
    line:
      "Leads the Foundry's operations and technology, and founded the Simtricity platform the communities run on.",
  },
  {
    name: "Anna Hickman",
    role: "Partnerships and funding",
    line:
      "Works with community energy groups and impact funders to get projects funded, built and delivered.",
  },
];

export default function Team() {
  return (
    <div id="who-we-are" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Who we are
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            The Foundry is a Community Interest Company. Our purpose is to help
            communities own, run and benefit from their local energy, and what
            we earn serves that purpose. Our platform supplier is Simtricity,
            whose software runs the metering, billing and battery trading for
            the communities we serve.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {people.map((p) => (
            <div key={p.name} className="p-6 rounded-xl bg-blue-50">
              <h3 className="text-xl font-bold text-gray-900">{p.name}</h3>
              <p className="text-blue-700 font-medium mb-3">{p.role}</p>
              <p className="text-gray-700">{p.line}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
