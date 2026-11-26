import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Communities from "../components/Communities.tsx";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Head>
        <title>Our projects | The Foundry</title>
        <meta
          name="description"
          content="Community energy projects the Foundry develops and runs in England and Wales."
        />
      </Head>
      <Nav />
      <PageHeader
        title="Our projects"
        intro="Capital deployed and run with communities across England and Wales."
        image="/hazelmead-people.jpg"
        position="center 35%"
      />
      <Communities showHeading={false} />
      <CtaBand />
      <Footer />
    </div>
  );
}
