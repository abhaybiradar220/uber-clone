"use client";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const center = {
  lat: 12.9716, // Bengaluru
  lng: 77.5946,
};

export default function MapPreview() {
  return (
    <section className="px-6 py-12 bg-white">
      <h2 className="text-2xl font-semibold mb-4">Map Preview</h2>
      <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={12}>
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </section>
  );
}
