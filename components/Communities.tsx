type Project = {
  name: string;
  place: string;
  image: string;
  alt: string;
  description: string;
  facts: { value: string; label: string }[];
  did: string;
  website: string;
  site: string;
};

const projects: Project[] = [
  {
    name: "Hazelmead",
    place: "Bridport, Dorset",
    image: "/hazelmead-aerial.jpg",
    alt: "Hazelmead from the air: rows of homes with solar roofs among fields",
    description:
      "A community sharing solar, a battery and EV charging. Nearly £1 million invested in sustainable infrastructure.",
    facts: [
      { value: "54", label: "homes" },
      { value: "210 kW", label: "solar" },
      { value: "1,609 kWh", label: "battery storage" },
      { value: "10", label: "EV charging posts" },
    ],
    did:
      "The Foundry developed the project, runs the community energy company and optimises the battery.",
    website: "https://www.hazelmead.energy/",
    site: "hazelmead.energy",
  },
  {
    name: "Water Lilies",
    place: "Bristol",
    image: "/wlce-droneshot.jpg",
    alt: "Water Lilies homes with solar roofs, seen from above",
    description:
      "A sustainable development sharing its energy through a local smart grid owned by the community.",
    facts: [
      { value: "33", label: "homes" },
      { value: "120 kW", label: "solar" },
      { value: "444 kWh", label: "battery storage" },
      { value: "7", label: "EV charge points" },
    ],
    did:
      "The Foundry developed the project and runs the community energy company.",
    website: "https://www.waterlilies.energy/",
    site: "waterlilies.energy",
  },
];

function ProjectPanel({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid md:grid-cols-2 md:min-h-[560px]">
      <div
        className={`relative min-h-[260px] overflow-hidden ${
          flip ? "md:order-2" : ""
        }`}
      >
        <img
          src={project.image}
          alt={project.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div
        className={`flex flex-col justify-center py-14 md:py-18 ${
          flip
            ? "bg-brand text-brand-light half-pad-left pr-7 md:pr-18"
            : "bg-ink text-mist half-pad-right pl-7 md:pl-18"
        }`}
      >
        <h3 className="text-white font-bold text-[clamp(34px,3.8vw,52px)] leading-none">
          {project.name}
        </h3>
        <p className="mt-2 font-semibold text-sun">{project.place}</p>
        <p className="mt-4 max-w-[30em]">{project.description}</p>
        <dl className="mt-8 grid grid-cols-2 justify-start gap-x-14 gap-y-6 w-fit">
          {project.facts.map((f) => (
            <div key={f.label}>
              <dd className="font-display font-bold text-white leading-none text-[clamp(30px,3.4vw,48px)] whitespace-nowrap">
                {f.value}
              </dd>
              <dt className="mt-1 text-sm">{f.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-8 pt-5 border-t border-white/25 text-[15px] font-medium text-white max-w-[30em]">
          {project.did}
        </p>
        <p className="mt-4">
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sun underline underline-offset-4 hover:text-white"
          >
            {project.site}
          </a>
        </p>
      </div>
    </article>
  );
}

export default function Communities(
  { showHeading = true }: { showHeading?: boolean },
) {
  return (
    <section id="projects" className="bg-white">
      {showHeading && (
        <div className="wrap pt-24 pb-12">
          <h2 className="text-ink font-bold tracking-tight leading-[1.05] text-[clamp(34px,4.4vw,60px)] max-w-[12em]">
            Building community energy infrastructure
          </h2>
          <p className="mt-3.5 text-lg sm:text-[19px]">
            Capital deployed and run with communities across{" "}
            <span className="whitespace-nowrap">England and Wales</span>.
          </p>
        </div>
      )}
      {projects.map((p, i) => (
        <ProjectPanel key={p.name} project={p} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
