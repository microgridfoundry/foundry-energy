type Props = {
  title: string;
  intro?: string;
  image: string;
  alt?: string;
  /** CSS object-position for the photo, e.g. "center 40%" */
  position?: string;
  /** Leave room for a .slant-top section to overlap the bottom edge */
  slantRoom?: boolean;
};

/** Photo header for inner pages: navy panel cut on the bolt's diagonal. */
export default function PageHeader(
  { title, intro, image, alt = "", position = "center", slantRoom = false }:
    Props,
) {
  return (
    <section className="relative overflow-hidden bg-ink flex flex-col min-h-[440px]">
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div className="cut-panel absolute inset-0 bg-ink" />
      <div className="cut-strike absolute inset-0 bg-sun" />
      <div
        className={`wrap relative z-10 w-full mt-auto pt-36 ${
          slantRoom ? "slant-room" : "pb-16"
        }`}
      >
        <h1 className="text-white font-bold leading-none tracking-tight text-[clamp(40px,5vw,68px)] max-w-[9em]">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 text-lg sm:text-[19px] text-mist max-w-[26em]">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
