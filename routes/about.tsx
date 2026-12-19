import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import PageHeader from "../components/PageHeader.tsx";
import CtaBand from "../components/CtaBand.tsx";
import Mission from "../components/Mission.tsx";
import Team from "../components/Team.tsx";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>About us | Foundry</title>
        <meta
          name="description"
          content="Foundry is a not-for-profit Community Interest Company: the smart local energy operator for communities, helping them secure impact capital and run their smart local energy systems."
        />
      </Head>
      <Nav />
      <PageHeader
        title="About Foundry"
        intro="A not-for-profit Community Interest Company: the smart local energy operator for communities."
        image="/hazelmead-people.jpg"
        alt="The Hazelmead project team on site in hard hats and hi-vis"
        position="center 30%"
      />
      <Mission />
      <Team />
      <CtaBand />
      <Footer />
    </div>
  );
}
