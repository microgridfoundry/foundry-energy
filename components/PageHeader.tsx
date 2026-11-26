type Props = {
  title: string;
  intro?: string;
  image: string;
  /** CSS object-position for the background photo, e.g. "center 40%" */
  position?: string;
};

/** Photo-led header for inner pages: the image carries the page, text stays short. */
export default function PageHeader(
  { title, intro, image, position = "center" }: Props,
) {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900">
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-900/85 via-gray-900/60 to-gray-900/20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <h1 className="text-4xl sm:text-5xl font-bold text-white max-w-2xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 text-xl text-gray-100 max-w-2xl text-balance">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
