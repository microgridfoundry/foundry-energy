export const offers = [
  {
    title: "Paying for outcomes",
    short: "Impact funders pay for clean energy that reaches low-income homes.",
    lead: true,
    body:
      "Impact funders and grant makers want clean energy to reach the households that need it most. We deliver it and report the benefit, so they pay for real outcomes in low-income communities. That funding keeps our costs down, so the communities we serve pay less and keep more of what their energy earns.",
  },
  {
    title: "Running energy communities",
    short: "Day-to-day operation of the community's energy company.",
    body:
      "Day-to-day operation of a community's energy company: metering, billing, compliance and suppliers. We take on the management so volunteers and directors don't have to.",
  },
  {
    title: "Battery optimisation",
    short: "Active battery trading, with the value staying local.",
    body:
      "Community batteries earn when they are actively managed. We trade them for the community, with most of the value staying in the community.",
  },
  {
    title: "Project development, advice and training",
    short: "Modelling, planning and delivery, plus training.",
    body:
      "Modelling, planning and delivery to get smart local energy projects built, using the Simtricity platform, with advice and training that builds the community's own skills.",
  },
];

export default function WhatWeDo(
  { showHeading = true }: { showHeading?: boolean },
) {
  return (
    <div id="what-we-do" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What we do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four ways we make community energy work, for the communities that
              own it and the funders who back it.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {offers.map((offer, i) => (
            <div
              key={offer.title}
              className={offer.lead
                ? "md:col-span-3 p-8 rounded-2xl bg-blue-600 text-white shadow-lg"
                : "p-8 rounded-2xl bg-white shadow"}
            >
              <div
                className={offer.lead
                  ? "w-10 h-10 rounded-full bg-white text-blue-600 font-bold flex items-center justify-center mb-4"
                  : "w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4"}
              >
                {i + 1}
              </div>
              <h3
                className={offer.lead
                  ? "text-2xl font-bold mb-3"
                  : "text-xl font-semibold text-gray-900 mb-3"}
              >
                {offer.title}
              </h3>
              <p
                className={offer.lead
                  ? "text-lg text-blue-50 max-w-4xl"
                  : "text-gray-600"}
              >
                {offer.body}
              </p>
            </div>
          ))}
        </div>

        {/* Who we work with */}
        <div className="bg-white rounded-2xl shadow p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Who we work with
          </h3>
          <p className="text-gray-700 mb-3">
            Our customers are local community energy companies in{" "}
            <span className="whitespace-nowrap">England and Wales</span>:
            community benefit societies, co-operatives and Community Interest
            Companies, each rooted in a place.
          </p>
          <p className="text-gray-700">
            Local authorities and housing associations are welcome to work with
            us alongside a community energy group.
          </p>
        </div>
      </div>
    </div>
  );
}
