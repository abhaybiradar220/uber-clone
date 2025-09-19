"use client";

import { useState, useRef } from "react";

type RideFormProps = {
  setPickupCoords: (coords: { lat: number; lng: number }) => void;
  setDropCoords: (coords: { lat: number; lng: number }) => void;
  setRoute: (route: string) => void;
};

export default function RideForm({
  setPickupCoords,
  setDropCoords,
  setRoute,
}: RideFormProps) {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [type, setType] = useState("uberx");
  const [fare, setFare] = useState<number | null>(null);
  const autocompleteRef = useRef(null);

  const getCoordinates = async (address: string) => {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        address
      )}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    );
    const data = await res.json();
    return data.results[0]?.geometry.location;
  };

  const getRoute = async (
    pickupCoords: { lat: number; lng: number },
    dropCoords: { lat: number; lng: number }
  ) => {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/directions/json?origin=${pickupCoords.lat},${pickupCoords.lng}&destination=${dropCoords.lat},${dropCoords.lng}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`
    );
    const data = await res.json();
    const route = data.routes[0];
    const polyline = route?.overview_polyline?.points;
    const distanceMeters = route?.legs[0]?.distance?.value || 0;
    return { polyline, distanceMeters };
  };

  const handleSubmit = async () => {
    if (!pickup || !drop || !date || !time) {
      alert("Please fill all fields.");
      return;
    }

    const pickupLocation = await getCoordinates(pickup);
    const dropLocation = await getCoordinates(drop);

    if (!pickupLocation || !dropLocation) {
      alert("Could not find location. Please enter valid addresses.");
      return;
    }

    setPickupCoords(pickupLocation);
    setDropCoords(dropLocation);

    const { polyline, distanceMeters } = await getRoute(
      pickupLocation,
      dropLocation
    );
    setRoute(polyline);

    const distanceKm = distanceMeters / 1000;

    const fareRates: Record<string, number> = {
      uberx: 12,
      reserve: 15,
      intercity: 18,
      shuttle: 10,
      courier: 20,
      rentals: 25,
    };

    const baseFare = 50;
    const perKmRate = fareRates[type] || 12;
    const estimatedFare = baseFare + distanceKm * perKmRate;

    setFare(estimatedFare);

    alert(`Ride requested:
From: ${pickup}
To: ${drop}
On: ${date} at ${time}
Type: ${type}
Estimated Fare: ₹${estimatedFare.toFixed(2)}`);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <input
        type="text"
        placeholder="Enter pickup location"
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="text"
        placeholder="Enter drop location"
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="border p-2 rounded"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 rounded col-span-2"
      >
        <option value="uberx">UberX</option>
        <option value="reserve">Reserve</option>
        <option value="intercity">Intercity</option>
        <option value="shuttle">Shuttle</option>
        <option value="courier">Courier</option>
        <option value="rentals">Rentals</option>
      </select>
      <button
        onClick={handleSubmit}
        className="bg-black text-white py-2 px-4 rounded col-span-2"
      >
        Reserve a Ride
      </button>
      {fare !== null && (
        <div className="col-span-2 text-lg font-semibold text-green-700 mt-2">
          Estimated Fare: ₹{fare.toFixed(2)}
        </div>
      )}
    </div>
  );
}
