import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import WhatWeDo from "../components/WhatWeDo.tsx";
import ImpactRoute from "../components/ImpactRoute.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>How we work | Foundry</title>
        <meta
          name="description"
          content="How Foundry helps communities found, finance, build, own and operate smart local energy systems."
        />
      </Head>
      <Nav />
      <PageHeader
        title="How we work"
        intro="We work with communities across the whole life of their smart local energy systems."
        image="/wlce-droneshot.jpg"
        alt="Water Lilies from the air: terraced homes with solar roofs"
        position="center"
      />
      <WhatWeDo />
      <ImpactRoute />
      <CtaBand />
      <Footer />
    </div>
  );
}
