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

export default function Impact(
  { showHeading = true }: { showHeading?: boolean },
) {
  return (
    <div id="impact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Outcomes we measure and report to investors and communities.
            </p>
          </div>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {measures.map((m) => (
            <div key={m.title} className="p-6 rounded-xl bg-white shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {m.title}
              </h3>
              <p className="text-gray-600">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
