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
          The Foundry | Impact capital, working for local communities
        </title>
        <meta
          name="description"
          content="The Foundry is a not-for-profit Community Interest Company. We secure impact capital and manage its deployment in clean energy with communities that have the most to gain, so the outcomes last."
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
