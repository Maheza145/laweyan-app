"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  INITIAL_DESTINATIONS,
  INITIAL_MANAGERS,
} from "../../../data/mockData";
import {
  Manager,
  ManagerRole,
  ManagerStatus,
} from "../../../types/tourism";
import { StatusBadge } from "../../../components/admin/StatusBadge";

export default function AdminManagersPage() {
  const [managers, setManagers] = useState<Manager[]>(INITIAL_MANAGERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Manager | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<ManagerRole>("Pengelola Lokasi");
  const [status, setStatus] = useState<ManagerStatus>("Aktif");
  const [managedIds, setManagedIds] = useState<string[]>([]);

  const openModal = (manager: Manager | null) => {
    setEditing(manager);
    setName(manager?.name ?? "");
    setEmail(manager?.email ?? "");
    setRole(manager?.role ?? "Pengelola Lokasi");
    setStatus(manager?.status ?? "Aktif");
    setManagedIds(manager?.managedDestinationIds ?? []);
    setModalOpen(true);
  };

  const toggleDestination = (destId: string) => {
    setManagedIds((prev) =>
      prev.includes(destId)
        ? prev.filter((id) => id !== destId)
        : [...prev, destId]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const saved: Manager = {
      id: editing?.id ?? `mgr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role,
      status,
      managedDestinationIds: managedIds,
      joinedAt: editing?.joinedAt ?? new Date().toISOString().slice(0, 10),
    };

    setManagers((prev) =>
      editing
        ? prev.map((m) => (m.id === saved.id ? saved : m))
        : [saved, ...prev]
    );
    setModalOpen(false);
  };

  const getDestinationName = (id: string) =>
    INITIAL_DESTINATIONS.find((d) => d.id === id)?.name ?? id;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
            Manajemen Pengelola Lokasi
          </h2>
          <p className="text-sm text-[#57534e]">
            Atur akun Super Admin dan hak akses Pengelola Lokasi untuk tiap destinasi.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors"
        >
          <Plus className="w-4 h-4" />
          Tambah Pengelola
        </button>
      </div>

      <div className="bg-white border border-[#e7e5e4] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#faf7f2] border-b border-[#e7e5e4] text-[11px] uppercase tracking-wider text-[#78716c]">
                <th className="py-3.5 px-4 font-semibold">Nama &amp; Email</th>
                <th className="py-3.5 px-4 font-semibold">Role</th>
                <th className="py-3.5 px-4 font-semibold">
                  Destinasi yang Dikelola
                </th>
                <th className="py-3.5 px-4 font-semibold">Status Akun</th>
                <th className="py-3.5 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e7e5e4] text-sm">
              {managers.map((mgr) => (
                <tr key={mgr.id} className="hover:bg-[#faf7f2]/50">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#1c1917]">{mgr.name}</p>
                    <p className="text-xs text-[#78716c]">{mgr.email}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded text-[11px] font-semibold border ${
                        mgr.role === "Super Admin"
                          ? "bg-[#1c1917] text-[#c5a059] border-[#1c1917]"
                          : "bg-[#faf7f2] text-[#57534e] border-[#e7e5e4]"
                      }`}
                    >
                      {mgr.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-sm">
                      {mgr.managedDestinationIds.length > 0 ? (
                        mgr.managedDestinationIds.map((id) => (
                          <span
                            key={id}
                            className="px-2 py-0.5 rounded bg-[#faf7f2] border border-[#e7e5e4] text-[11px] text-[#57534e]"
                          >
                            {getDestinationName(id)}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-[#78716c]">
                          Belum ada destinasi
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={mgr.status} />
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openModal(mgr)}
                        className="p-2 rounded-lg border border-[#e7e5e4] text-[#57534e] hover:text-[#1c1917] hover:border-[#c5a059]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setManagers((prev) =>
                            prev.filter((m) => m.id !== mgr.id)
                          )
                        }
                        className="p-2 rounded-lg border border-[#e7e5e4] text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#e7e5e4] rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="px-6 py-4 border-b border-[#e7e5e4] flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#1c1917]">
                {editing ? "Edit Pengelola" : "Tambah Pengelola Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-[#78716c] hover:bg-[#faf7f2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Nama Lengkap
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as ManagerRole)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white"
                  >
                    <option value="Pengelola Lokasi">Pengelola Lokasi</option>
                    <option value="Super Admin">Super Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Status Akun
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ManagerStatus)}
                    className="w-full px-3 py-2 rounded-lg border border-[#e7e5e4] bg-white"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-2">
                  Hak Kelola Destinasi (Multi-select)
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto p-3 rounded-lg border border-[#e7e5e4] bg-[#faf7f2]">
                  {INITIAL_DESTINATIONS.map((dest) => (
                    <label
                      key={dest.id}
                      className="flex items-center gap-2 text-xs text-[#1c1917] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={managedIds.includes(dest.id)}
                        onChange={() => toggleDestination(dest.id)}
                        className="accent-[#1c1917]"
                      />
                      <span>{dest.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#e7e5e4] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#e7e5e4] text-xs font-semibold text-[#57534e]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#1c1917] text-[#c5a059] text-xs font-semibold hover:bg-[#c5a059] hover:text-white transition-colors"
                >
                  Simpan Pengelola
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
