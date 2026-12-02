"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { INITIAL_DESTINATIONS } from "../../../data/mockData";
import { DestinationCategory } from "../../../types/tourism";

const MapView = dynamic(() => import("../../../components/admin/MapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[520px] rounded-xl bg-white border border-[#e7e5e4] grid place-items-center text-sm text-[#78716c]">
      Memuat peta interaktif Laweyan...
    </div>
  ),
});

const CATEGORIES: {
  key: DestinationCategory;
  label: string;
  dotClass: string;
}[] = [
  { key: "Sejarah", label: "Sejarah", dotClass: "bg-[#c5a059]" },
  { key: "Kuliner", label: "Kuliner", dotClass: "bg-orange-600" },
  { key: "Alam", label: "Alam", dotClass: "bg-teal-600" },
];

export default function AdminMapPage() {
  const [visibleCategories, setVisibleCategories] = useState<
    DestinationCategory[]
  >(["Sejarah", "Kuliner", "Alam"]);

  const toggleCategory = (cat: DestinationCategory) => {
    setVisibleCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filteredDestinations = INITIAL_DESTINATIONS.filter((d) =>
    visibleCategories.includes(d.category)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
            Peta Sebaran Wisata
          </h2>
          <p className="text-sm text-[#57534e]">
            Klik pin pada peta untuk melihat detail ringkas dan akses cepat edit destinasi.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          {CATEGORIES.map((cat) => {
            const active = visibleCategories.includes(cat.key);
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => toggleCategory(cat.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[#1c1917] text-white border-[#1c1917]"
                    : "bg-white text-[#57534e] border-[#e7e5e4] hover:border-[#c5a059]"
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${cat.dotClass}`} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <MapView destinations={filteredDestinations} />
    </div>
  );
}
