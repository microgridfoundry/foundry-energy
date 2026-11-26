import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Communities from "../components/Communities.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>Our projects | The Foundry</title>
        <meta
          name="description"
          content="Community energy projects the Foundry develops and runs in England and Wales."
        />
      </Head>
      <Nav />
      <PageHeader
        title="Building community energy infrastructure"
        intro="Capital deployed and run with communities across England and Wales."
        image="/hazelmead-energy-centre.jpg"
        alt="Hazelmead's community battery compound beside its EV chargers"
        position="center 45%"
      />
      <Communities showHeading={false} />
      <CtaBand />
      <Footer />
    </div>
  );
}
