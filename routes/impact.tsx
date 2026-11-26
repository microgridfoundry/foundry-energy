import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Impact from "../components/Impact.tsx";
import PayingForOutcomes from "../components/PayingForOutcomes.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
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
        alt="A car-club electric car charging at Hazelmead's community EV chargers"
        position="center 60%"
        slantRoom
      />
      <PayingForOutcomes slant outcome />
      <Impact />
      <CtaBand />
      <Footer />
    </div>
  );
}
