import { Head } from "fresh/runtime";
import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import Hero from "../components/Hero.tsx";
import Communities from "../components/Communities.tsx";
import OfferTiles from "../components/OfferTiles.tsx";
import CtaBand from "../components/CtaBand.tsx";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Head>
        <title>The Foundry | Building community energy infrastructure</title>
        <meta
          name="description"
          content="The Foundry is a Community Interest Company helping local community energy companies in England and Wales build and run smart local energy systems, and keep more of what they earn."
        />
      </Head>
      <Nav />
      <Hero />
      <Communities />
      <OfferTiles />
      <CtaBand />
      <Footer />
    </div>
  );
}
