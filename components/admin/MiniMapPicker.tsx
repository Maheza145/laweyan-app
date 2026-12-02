"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

interface MiniMapPickerProps {
  latitude: number;
  longitude: number;
  onChange: (lat: number, lng: number) => void;
}

const pinIcon = L.divIcon({
  className: "custom-mini-pin",
  html: `<div style="width:22px;height:22px;border-radius:9999px;background:#1c1917;border:3px solid #c5a059;box-shadow:0 3px 8px rgba(0,0,0,0.35);"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

function ClickHandler({ onChange }: { onChange: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onChange(
        Number(e.latlng.lat.toFixed(6)),
        Number(e.latlng.lng.toFixed(6))
      );
    },
  });
  return null;
}

export default function MiniMapPicker({
  latitude,
  longitude,
  onChange,
}: MiniMapPickerProps) {
  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={16}
      className="w-full h-48 rounded-lg border border-[#e7e5e4] z-0"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onChange={onChange} />
      <Marker position={[latitude, longitude]} icon={pinIcon} />
    </MapContainer>
  );
}
