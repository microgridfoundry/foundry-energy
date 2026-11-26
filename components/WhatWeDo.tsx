export const offers = [
  {
    title: "Partner with impact investors",
    short: "Agree the outcomes their capital should achieve.",
    lead: true,
    body:
      "We work with a small group of impact investors whose goals go beyond financial return: lower carbon, lower energy bills, less poverty, regeneration. Together we agree the outcomes their capital should achieve.",
  },
  {
    title: "Develop projects with communities",
    short: "Clean energy projects owned locally, where it matters most.",
    lead: false,
    body:
      "We find and develop projects with the communities that have the most to gain: renewables, batteries, electrification and smart local energy systems, owned locally through a community energy company.",
  },
  {
    title: "Run them for the long term",
    short: "Day-to-day operation and battery optimisation.",
    lead: false,
    body:
      "We operate each community energy company day to day (metering, billing, compliance and suppliers) and optimise its batteries, so the value stays in the community.",
  },
  {
    title: "Report lasting outcomes",
    short: "Clean energy delivered, measured in megawatt hours.",
    lead: false,
    body:
      "We measure the clean energy delivered to each community in megawatt hours, and report it with the other outcomes to investors and communities for the life of each investment.",
  },
];

export default function WhatWeDo(
  { showHeading = true }: { showHeading?: boolean },
) {
  return (
    <div id="how-we-work" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              How we work
            </h2>
          </div>
        )}
        <p className="text-xl text-gray-700 max-w-3xl mx-auto text-center mb-12">
          We are focused on one thing: securing impact capital and managing its
          deployment with communities, from first project to lasting outcomes.
        </p>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {offers.map((offer, i) => (
            <li key={offer.title} className="p-8 rounded-2xl bg-white shadow">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {offer.title}
              </h3>
              <p className="text-gray-600">{offer.body}</p>
            </li>
          ))}
        </ol>

        {/* Paying for outcomes */}
        <div className="rounded-2xl bg-blue-600 text-white shadow-lg p-8 sm:p-10 max-w-5xl mx-auto mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Paying for outcomes
          </h3>
          <p className="text-lg text-blue-50 mb-3">
            Impact investors pay for results, not overheads: for each megawatt
            hour of clean energy delivered to communities that have the most to
            gain. Every megawatt hour is measured, attributable and reported.
          </p>
          <p className="text-lg text-blue-50">
            Because investors pay for the outcome, the communities themselves
            pay less for our support, and keep more of what their energy earns.
          </p>
        </div>

        {/* Who we work with */}
        <div className="bg-white rounded-2xl shadow p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Who we work with
          </h3>
          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Impact investors:</span>{" "}
            a small group of investors who want their capital to deliver lasting
            outcomes for people and places.
          </p>
          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Communities:</span>{" "}
            each project is owned locally by a community energy company
            (community benefit societies, co-operatives and Community Interest
            Companies) in{" "}
            <span className="whitespace-nowrap">England and Wales</span>.
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Partners:</span>{" "}
            local authorities and housing associations join us alongside the
            communities they serve.
          </p>
        </div>
      </div>
    </div>
  );
}
