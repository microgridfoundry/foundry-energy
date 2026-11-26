export const title = "The Foundry - Building Community Energy Infrastructure";
export const description =
  "The Foundry is a Community Interest Company helping local community energy companies in England and Wales build and run smart local energy systems, and keep more of what they earn.";

import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import Hero from "../components/Hero.tsx";
import WhatWeDo from "../components/WhatWeDo.tsx";
import Communities from "../components/Communities.tsx";
import Contact from "../components/Contact.tsx";
import Mission from "../components/Mission.tsx";
import Impact from "../components/Impact.tsx";
import Team from "../components/Team.tsx";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Nav />
      <Hero />
      <Mission />
      <WhatWeDo />
      <Communities />
      <Impact />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}
