import Logo from "./Logo.tsx";

const links = [
  { href: "/projects", label: "Our projects" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/impact", label: "Our impact" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Get in touch" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-[#c7cfdf] text-sm">
      <div className="wrap py-14 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
        <div>
          <Logo small />
          <p className="mt-4 max-w-[38ch]">
            A not-for-profit Community Interest Company putting impact capital
            to work with communities.
          </p>
        </div>
        <ul className="space-y-2.5">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-2.5">
          <li>
            <a href="#" className="hover:text-white hover:underline">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-white hover:underline">
              Terms of Service
            </a>
          </li>
          <li>
            Powered by the{" "}
            <a
              href="https://simtricity.ai"
              className="text-white underline underline-offset-4"
            >
              Simtricity platform
            </a>
          </li>
        </ul>
      </div>
      <div className="wrap pb-10">
        <p className="border-t border-white/15 pt-6 text-[13px]">
          © 2026 Microgrid Foundry Limited (CIC),{" "}
          <span className="whitespace-nowrap">trading as the Foundry.</span>
          {" "}
          Company number 11780032.
        </p>
      </div>
    </footer>
  );
}
