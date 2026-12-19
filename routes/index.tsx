import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import Hero from "../components/Hero.tsx";
import PayingForOutcomes from "../components/PayingForOutcomes.tsx";
import Communities from "../components/Communities.tsx";
import OfferTiles from "../components/OfferTiles.tsx";
import CtaBand from "../components/CtaBand.tsx";
import PhotoBand from "../components/PhotoBand.tsx";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      <Head>
        <title>
          Foundry | Smart local energy operator for communities
        </title>
        <meta
          name="description"
          content="Foundry is a not-for-profit Community Interest Company: the smart local energy operator for communities, helping them secure impact capital and run their smart local energy systems."
        />
      </Head>
      <Nav />
      <Hero />
      <PayingForOutcomes slant />
      <Communities />
      <PhotoBand />
      <OfferTiles />
      <CtaBand />
      <Footer />
    </div>
  );
}
