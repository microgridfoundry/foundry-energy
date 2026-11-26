import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import WhatWeDo from "../components/WhatWeDo.tsx";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Head>
        <title>What we do | The Foundry</title>
        <meta
          name="description"
          content="Four ways the Foundry makes community energy work, starting with paying for outcomes."
        />
      </Head>
      <Nav />
      <PageHeader
        title="What we do"
        intro="Four ways we make community energy work, for the communities that own it and the funders who back it."
        image="/wlce-droneshot.jpg"
        position="center"
      />
      <WhatWeDo showHeading={false} />
      <CtaBand />
      <Footer />
    </div>
  );
}
