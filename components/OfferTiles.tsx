import { offers } from "./WhatWeDo.tsx";

/** Homepage summary of how we work: four steps, one line each, linking to /how-we-work. */
export default function OfferTiles() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            How we work
          </h2>
          <a
            href="/how-we-work"
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            More on how we work →
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, i) => (
            <a
              key={offer.title}
              href="/how-we-work"
              className={offer.lead
                ? "block p-6 rounded-xl bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition"
                : "block p-6 rounded-xl bg-white shadow hover:shadow-md transition"}
            >
              <div
                className={offer.lead
                  ? "w-9 h-9 rounded-full bg-white text-blue-600 font-bold flex items-center justify-center mb-4"
                  : "w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-4"}
              >
                {i + 1}
              </div>
              <h3
                className={offer.lead
                  ? "text-lg font-bold mb-2"
                  : "text-lg font-semibold text-gray-900 mb-2"}
              >
                {offer.title}
              </h3>
              <p className={offer.lead ? "text-blue-50" : "text-gray-600"}>
                {offer.short}
              </p>
            </a>
          ))}
        </div>
        <p className="mt-10 text-gray-700">
          <span className="font-semibold text-gray-900">
            Paying for outcomes:
          </span>{" "}
          impact investors pay for each megawatt hour of clean energy delivered
          to communities that have the most to gain, so communities pay less and
          keep more.{" "}
          <a
            href="/how-we-work#paying-for-outcomes"
            className="text-blue-600 font-semibold hover:text-blue-700 whitespace-nowrap"
          >
            Our business model →
          </a>
        </p>
      </div>
    </div>
  );
}
