"use client";

import { useState } from "react";
import Header from "./Header";
import HeroSection from "./components/HeroSection";
import MapPreview from "./components/MapPreview";
import Footer from "./components/Footer";
import RideForm from "./components/RideForm";

export default function Home() {
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropCoords, setDropCoords] = useState(null);
  const [route, setRoute] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow px-6 py-4 space-y-4">
        <RideForm
          setPickupCoords={setPickupCoords}
          setDropCoords={setDropCoords}
          setRoute={setRoute}
        />
        <HeroSection />
        <MapPreview
          pickupCoords={pickupCoords}
          dropCoords={dropCoords}
          route={route}
        />
      </main>
      <Footer />
    </div>
  );
}
