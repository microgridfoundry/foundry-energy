import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Impact from "../components/Impact.tsx";
import PayingForOutcomes from "../components/PayingForOutcomes.tsx";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Head>
        <title>Our impact | The Foundry</title>
        <meta
          name="description"
          content="What the Foundry measures and reports for every community it serves."
        />
      </Head>
      <Nav />
      <PageHeader
        title="Our impact"
        intro="Measurable, attributable outcomes, reported to investors and communities for the life of each investment."
        image="/hazelmead-ev-chargers.jpg"
        position="center 60%"
      />
      <div className="pt-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PayingForOutcomes />
        </div>
      </div>
      <Impact showHeading={false} />
      <CtaBand />
      <Footer />
    </div>
  );
}
