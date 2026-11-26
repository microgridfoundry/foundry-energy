export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900">
      <img
        src="/wlce-droneshot.jpg"
        alt="Water Lilies, a community-owned smart local energy system in Bristol, from the air"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-gray-900/10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[min(70vh,720px)] flex flex-col justify-end pb-16 pt-40">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl text-balance">
          Building community energy infrastructure
        </h1>
        <p className="mt-5 text-xl text-gray-100 max-w-2xl text-balance">
          We help community energy companies in{" "}
          <span className="whitespace-nowrap">England and Wales</span>{" "}
          build and run smart local energy systems, and keep more of what they
          earn.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="/projects"
            className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-200 text-center"
          >
            See our projects
          </a>
          <a
            href="/contact"
            className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition duration-200 text-center"
          >
            Get in touch
          </a>
        </div>
      </div>
    </div>
  );
}
