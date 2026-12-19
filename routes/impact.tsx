import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Impact from "../components/Impact.tsx";
import ImpactRoute from "../components/ImpactRoute.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>Our impact | Foundry</title>
        <meta
          name="description"
          content="What Foundry reports, for communities and for impact investors."
        />
      </Head>
      <Nav />
      <PageHeader
        title="Our impact"
        intro="What communities gain, and what we report to the investors who fund them."
        image="/hazelmead-ev-chargers.jpg"
        alt="A car-club electric car charging at Hazelmead's community EV chargers"
        position="25% 55%"
      />
      <Impact />
      <ImpactRoute />
      <CtaBand />
      <Footer />
    </div>
  );
}
