/** Full-width photo of the Hazelmead project team. */
export default function PhotoBand() {
  return (
    <figure className="bg-ink">
      <img
        src="/hazelmead-people.jpg"
        alt="The Hazelmead project team on site in hard hats and hi-vis"
        className="w-full max-h-[620px] object-cover"
        style={{ objectPosition: "center 35%" }}
      />
      <figcaption className="wrap py-3 text-sm text-mist">
        The project team at Hazelmead, Bridport.
      </figcaption>
    </figure>
  );
}
