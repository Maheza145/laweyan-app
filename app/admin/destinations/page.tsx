"use client";

import { useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { INITIAL_DESTINATIONS, INITIAL_MANAGERS } from "../../../data/mockData";
import {
  Destination,
  DestinationCategory,
  DestinationStatus,
} from "../../../types/tourism";
import { CategoryBadge, StatusBadge } from "../../../components/admin/StatusBadge";
import DestinationModal from "../../../components/admin/DestinationModal";

export default function DestinationsPage() {
  const [destinations, setDestinations] =
    useState<Destination[]>(INITIAL_DESTINATIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "Semua" | DestinationCategory
  >("Semua");
  const [statusFilter, setStatusFilter] = useState<"Semua" | DestinationStatus>(
    "Semua"
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Destination | null>(null);

  const filteredDestinations = destinations.filter((d) => {
    const matchName = d.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory =
      categoryFilter === "Semua" || d.category === categoryFilter;
    const matchStatus = statusFilter === "Semua" || d.status === statusFilter;
    return matchName && matchCategory && matchStatus;
  });

  const handleSave = (saved: Destination) => {
    setDestinations((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      if (exists) {
        return prev.map((item) => (item.id === saved.id ? saved : item));
      }
      return [saved, ...prev];
    });
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    setDestinations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
            Manajemen Destinasi Wisata
          </h2>
          <p className="text-sm text-[#57534e]">
            Kelola daftar cagar budaya, kuliner, dan ruang terbuka hijau Laweyan.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Tambah Destinasi
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#e7e5e4] rounded-xl p-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#78716c] absolute left-3 top-2.5" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama destinasi..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#e7e5e4] focus:outline-none focus:border-[#c5a059]"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as "Semua" | DestinationCategory)
          }
          className="px-3 py-2 text-sm rounded-lg border border-[#e7e5e4] bg-white focus:outline-none focus:border-[#c5a059]"
        >
          <option value="Semua">Semua Kategori</option>
          <option value="Alam">Alam</option>
          <option value="Kuliner">Kuliner</option>
          <option value="Sejarah">Sejarah</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as "Semua" | DestinationStatus)
          }
          className="px-3 py-2 text-sm rounded-lg border border-[#e7e5e4] bg-white focus:outline-none focus:border-[#c5a059]"
        >
          <option value="Semua">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Draft">Draft</option>
          <option value="Tutup Sementara">Tutup Sementara</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#e7e5e4] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#faf7f2] border-b border-[#e7e5e4] text-[11px] uppercase tracking-wider text-[#78716c]">
                <th className="py-3.5 px-4 font-semibold">Destinasi</th>
                <th className="py-3.5 px-4 font-semibold">Kategori</th>
                <th className="py-3.5 px-4 font-semibold">Lokasi / Kecamatan</th>
                <th className="py-3.5 px-4 font-semibold">Pengelola</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e7e5e4] text-sm">
              {filteredDestinations.map((dest) => (
                <tr
                  key={dest.id}
                  className="hover:bg-[#faf7f2]/50 transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={dest.images[0]}
                        alt={dest.name}
                        className="w-11 h-11 rounded-lg object-cover border border-[#e7e5e4] shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-[#1c1917]">
                          {dest.name}
                        </p>
                        <p className="text-xs text-[#78716c]">
                          {dest.openingHours}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <CategoryBadge category={dest.category} />
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#57534e]">
                    {dest.district}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium text-[#1c1917]">
                    {dest.managerName}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={dest.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingItem(dest);
                          setModalOpen(true);
                        }}
                        className="p-2 rounded-lg border border-[#e7e5e4] text-[#57534e] hover:text-[#1c1917] hover:border-[#c5a059]"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(dest.id)}
                        className="p-2 rounded-lg border border-[#e7e5e4] text-rose-600 hover:bg-rose-50 hover:border-rose-200"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredDestinations.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-[#78716c]"
                  >
                    Tidak ada destinasi yang sesuai dengan filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <DestinationModal
          initialData={editingItem}
          managers={INITIAL_MANAGERS}
          onClose={() => {
            setModalOpen(false);
            setEditingItem(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
