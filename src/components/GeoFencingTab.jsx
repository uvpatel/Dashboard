// /components/GeoFencingTab.jsx
import React, { useState } from "react";
import { MapContainer, TileLayer, Polygon } from "react-leaflet";

function GeoFencingTab() {
  const [zones, setZones] = useState([
    {
      id: 1,
      name: "Restricted Zone A",
      coordinates: [
        [22.3039, 70.8022],
        [22.3045, 70.8050],
        [22.3025, 70.8060],
      ],
    },
  ]);

  const addZone = () => {
    const newZone = {
      id: zones.length + 1,
      name: `Zone ${zones.length + 1}`,
      coordinates: [
        [22.305, 70.801],
        [22.306, 70.804],
        [22.304, 70.805],
      ],
    };
    setZones([...zones, newZone]);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">GeoFencing Zones</h2>

      {/* Map Container */}
      <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-lg">
        <MapContainer
          center={[22.3039, 70.8022]}
          zoom={14}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          {/* Render all defined zones */}
          {zones.map((zone) => (
            <Polygon
              key={zone.id}
              positions={zone.coordinates}
              pathOptions={{ color: "red" }}
            />
          ))}
        </MapContainer>
      </div>

      {/* Controls */}
      <div className="mt-6 flex gap-4">
        <button
          onClick={addZone}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          + Add Zone
        </button>
      </div>

      {/* List of Zones */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold">Defined Zones</h3>
        <ul className="list-disc pl-6 mt-2 text-gray-700">
          {zones.map((zone) => (
            <li key={zone.id}>{zone.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default GeoFencingTab;
