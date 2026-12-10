import { StoreProvider } from "@/components/Store";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SixMoods from "@/components/SixMoods";
import TryTheLook from "@/components/TryTheLook";
import PickASilk from "@/components/PickASilk";
import Rack from "@/components/Rack";
import MuseFilm from "@/components/MuseFilm";
import MuseReels from "@/components/MuseReels";
import Bridal from "@/components/Bridal";
import Weave from "@/components/Weave";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <StoreProvider>
      <Navbar />
      <main>
        <Hero />
        <SixMoods />
        <TryTheLook />
        <PickASilk />
        <Rack />
        <MuseFilm />
        <MuseReels />
        <Bridal />
        <Weave />
      </main>
      <Visit />
    </StoreProvider>
  );
}
