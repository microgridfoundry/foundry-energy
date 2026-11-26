import Logo from "./Logo.tsx";

const links = [
  { href: "/projects", label: "Our projects" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/impact", label: "Our impact" },
  { href: "/about", label: "About" },
];

/** Sits over the dark photo header that opens every page. */
export default function Nav() {
  return (
    <nav className="absolute top-0 inset-x-0 z-30">
      <div className="wrap flex items-center justify-between py-5">
        <Logo />
        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium text-white">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:underline underline-offset-8 [text-shadow:0_1px_8px_rgb(15_30_61/0.7)]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/contact" className="btn btn-sun">Get in touch</a>
          </li>
        </ul>

        {/* Small screens: a menu that needs no script */}
        <details className="md:hidden relative">
          <summary className="list-none cursor-pointer rounded-md border-2 border-white px-4 py-2 text-white font-semibold [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <ul className="absolute right-0 mt-2 w-56 rounded-md bg-ink p-2 shadow-xl ring-1 ring-white/15 text-white font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded px-3 py-2.5 hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="p-1 pt-2">
              <a href="/contact" className="btn btn-sun block text-center">
                Get in touch
              </a>
            </li>
          </ul>
        </details>
      </div>
    </nav>
  );
}
