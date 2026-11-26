/** Closing photo band with a single call to action. */
export default function CtaBand() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900">
      <img
        src="/hazelmead-ev-chargers.jpg"
        alt="A car-club electric car charging at Hazelmead's community EV chargers"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: "center 60%" }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-blue-900/30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-white max-w-xl">
          Put impact capital to work with communities
        </h2>
        <p className="mt-4 text-lg text-blue-50 max-w-xl">
          Talk to us about the outcomes you want your capital to achieve.
          Community energy groups are welcome to get in touch too.
        </p>
        <a
          href="/contact"
          className="mt-8 inline-block bg-yellow-400 text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 transition duration-200"
        >
          Work with us
        </a>
      </div>
    </div>
  );
}
