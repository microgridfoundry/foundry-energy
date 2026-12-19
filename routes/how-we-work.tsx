import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import WhatWeDo from "../components/WhatWeDo.tsx";
import PayingForOutcomes from "../components/PayingForOutcomes.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>How we work | The Foundry</title>
        <meta
          name="description"
          content="How the Foundry secures impact capital and manages its deployment with communities, from first project to lasting outcomes."
        />
      </Head>
      <Nav />
      <PageHeader
        title="How we work"
        intro="From impact capital to lasting outcomes, with the communities that have the most to gain."
        image="/wlce-droneshot.jpg"
        alt="Water Lilies from the air: terraced homes with solar roofs"
        position="center"
      />
      <WhatWeDo />
      <PayingForOutcomes />
      <CtaBand />
      <Footer />
    </div>
  );
}
