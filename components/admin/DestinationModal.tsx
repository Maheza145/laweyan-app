"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { X } from "lucide-react";
import {
  Destination,
  DestinationCategory,
  DestinationStatus,
  Manager,
} from "../../types/tourism";

const MiniMapPicker = dynamic(() => import("./MiniMapPicker"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-48 rounded-lg bg-[#faf7f2] border border-[#e7e5e4] grid place-items-center text-xs text-[#78716c]">
      Memuat peta mini...
    </div>
  ),
});

interface DestinationModalProps {
  initialData: Destination | null;
  managers: Manager[];
  onClose: () => void;
  onSave: (data: Destination) => void;
}

export default function DestinationModal({
  initialData,
  managers,
  onClose,
  onSave,
}: DestinationModalProps) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [category, setCategory] = useState<DestinationCategory>(
    initialData?.category ?? "Sejarah"
  );
  const [district, setDistrict] = useState(
    initialData?.district ?? "Laweyan, Surakarta"
  );
  const [address, setAddress] = useState(initialData?.address ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? ""
  );
  const [openingHours, setOpeningHours] = useState(
    initialData?.openingHours ?? "08:00 - 17:00 WIB"
  );
  const [ticketPrice, setTicketPrice] = useState(
    initialData?.ticketPrice ?? "Gratis"
  );
  const [imageUrl, setImageUrl] = useState(
    initialData?.images[0] ?? "/images/gerbang-laweyan.jpg"
  );
  const [latitude, setLatitude] = useState(initialData?.latitude ?? -7.5709);
  const [longitude, setLongitude] = useState(initialData?.longitude ?? 110.7972);
  const [managerId, setManagerId] = useState(
    initialData?.managerId ?? managers[0]?.id ?? "mgr-1"
  );
  const [status, setStatus] = useState<DestinationStatus>(
    initialData?.status ?? "Aktif"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedManager = managers.find((m) => m.id === managerId);
    onSave({
      id: initialData?.id ?? `dest-${Date.now()}`,
      name: name.trim(),
      category,
      district: district.trim(),
      address: address.trim(),
      description: description.trim(),
      openingHours: openingHours.trim(),
      ticketPrice: ticketPrice.trim(),
      images: [imageUrl.trim() || "/images/gerbang-laweyan.jpg"],
      latitude,
      longitude,
      managerId,
      managerName: selectedManager?.name ?? "Raden Mas Satria",
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#e7e5e4] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-[#e7e5e4] px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1c1917]">
              {initialData ? "Edit Destinasi Wisata" : "Tambah Destinasi Baru"}
            </h2>
            <p className="text-xs text-[#78716c]">
              Lengkapi informasi lokasi dan koordinat peta Kampoeng Batik Laweyan
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78716c] hover:bg-[#faf7f2] hover:text-[#1c1917]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Nama Destinasi
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Masjid Laweyan"
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as DestinationCategory)
                }
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white focus:outline-none focus:border-[#c5a059]"
              >
                <option value="Sejarah">Sejarah</option>
                <option value="Kuliner">Kuliner</option>
                <option value="Alam">Alam</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Kecamatan / Wilayah
              </label>
              <input
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Pengelola Lokasi
              </label>
              <select
                value={managerId}
                onChange={(e) => setManagerId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white focus:outline-none focus:border-[#c5a059]"
              >
                {managers.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Jam Operasional
              </label>
              <input
                required
                value={openingHours}
                onChange={(e) => setOpeningHours(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Harga Tiket
              </label>
              <input
                required
                value={ticketPrice}
                onChange={(e) => setTicketPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1c1917] mb-1">
              Alamat Lengkap
            </label>
            <input
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1c1917] mb-1">
              Deskripsi
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                URL Foto Galeri
              </label>
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/images/gerbang-laweyan.jpg"
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1c1917] mb-1">
                Status Publikasi
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as DestinationStatus)
                }
                className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white focus:outline-none focus:border-[#c5a059]"
              >
                <option value="Aktif">Aktif</option>
                <option value="Draft">Draft</option>
                <option value="Tutup Sementara">Tutup Sementara</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-[#1c1917]">
                Pilih Titik Lokasi di Peta Mini (Klik Peta)
              </label>
              <span className="text-[11px] text-[#78716c]">
                Lat: {latitude}, Lng: {longitude}
              </span>
            </div>
            <MiniMapPicker
              latitude={latitude}
              longitude={longitude}
              onChange={(lat, lng) => {
                setLatitude(lat);
                setLongitude(lng);
              }}
            />
          </div>

          <div className="pt-3 border-t border-[#e7e5e4] flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#e7e5e4] text-xs font-semibold text-[#57534e] hover:bg-[#faf7f2]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors"
            >
              Simpan Destinasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
