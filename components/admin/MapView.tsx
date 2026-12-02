"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import Link from "next/link";
import { Destination, DestinationCategory } from "../../types/tourism";
import { CategoryBadge, StatusBadge } from "./StatusBadge";

interface MapViewProps {
  destinations: Destination[];
}

const CATEGORY_COLORS: Record<DestinationCategory, string> = {
  Alam: "#0d9488",
  Kuliner: "#ea580c",
  Sejarah: "#c5a059",
};

function createCategoryIcon(category: DestinationCategory): L.DivIcon {
  const color = CATEGORY_COLORS[category];
  return L.divIcon({
    className: "custom-laweyan-marker",
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:${color};border:3px solid #ffffff;box-shadow:0 4px 10px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
      <span style="width:8px;height:8px;border-radius:9999px;background:#ffffff;"></span>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

export default function MapView({ destinations }: MapViewProps) {
  const center: [number, number] = [-7.5709, 110.7972];

  return (
    <MapContainer
      center={center}
      zoom={16}
      scrollWheelZoom
      className="w-full h-[520px] rounded-xl z-0 border border-[#e7e5e4]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {destinations.map((dest) => (
        <Marker
          key={dest.id}
          position={[dest.latitude, dest.longitude]}
          icon={createCategoryIcon(dest.category)}
        >
          <Popup minWidth={230}>
            <div className="space-y-2 py-1">
              <img
                src={dest.images[0] || "/images/gerbang-laweyan.jpg"}
                alt={dest.name}
                className="w-full h-24 object-cover rounded-md border border-[#e7e5e4]"
              />
              <div>
                <h4 className="font-serif font-bold text-sm text-[#1c1917] leading-snug">
                  {dest.name}
                </h4>
                <p className="text-[11px] text-[#78716c] mt-0.5">{dest.district}</p>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <CategoryBadge category={dest.category} />
                <StatusBadge status={dest.status} />
              </div>
              <Link
                href={`/admin/destinations?edit=${dest.id}`}
                className="block text-center text-xs font-semibold py-1.5 px-3 rounded bg-[#1c1917] text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
              >
                Edit Destinasi
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
