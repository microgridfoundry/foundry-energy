type Project = {
  name: string;
  image: string;
  alt: string;
  description: string;
  place: string;
  website: string;
  roles: string[];
};

const projects: Project[] = [
  {
    name: "Water Lilies Community",
    image: "/wlce-droneshot.jpg",
    alt: "Water Lilies Community - Aerial view of sustainable homes",
    description:
      "A 33-home sustainable development in Bristol with 120kW solar, 444kWh battery storage and 7 EV charge points, sharing its energy through a local smart grid owned by the community.",
    place: "Bristol, UK",
    website: "https://www.waterlilies.energy/",
    roles: ["Developing the project", "Running the community energy company"],
  },
  {
    name: "Hazelmead Development",
    image: "/hazelmead-people.jpg",
    alt: "Hazelmead Development - Community housing with solar panels",
    description:
      "A 54-home community in Bridport, Dorset, with 210kW solar generation, 1,609kWh battery storage and 10 community EV charging posts. Nearly £1 million invested in sustainable infrastructure.",
    place: "Bridport, UK",
    website: "https://www.hazelmead.energy/",
    roles: [
      "Developing the project",
      "Running the community energy company",
      "Optimising the battery",
    ],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
      <div className="bg-gray-200">
        <img
          src={project.image}
          alt={project.alt}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          {project.name}
        </h3>
        <p className="text-gray-600 mb-5">{project.description}</p>
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
            What the Foundry does
          </p>
          <ul className="flex flex-wrap gap-2">
            {project.roles.map((role) => (
              <li
                key={role}
                className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium"
              >
                {role}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center text-gray-500">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>{project.place}</span>
          </div>
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            Visit Website
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Communities(
  { showHeading = true }: { showHeading?: boolean },
) {
  return (
    <div id="projects" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Building community energy infrastructure
            </h2>
            <p className="text-xl text-gray-600 text-balance">
              Capital deployed and run with communities across{" "}
              <span className="whitespace-nowrap">England and Wales</span>
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
