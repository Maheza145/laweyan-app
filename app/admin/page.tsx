import Link from "next/link";
import { MapPin, FileText, Users, Clock, ArrowUpRight } from "lucide-react";
import {
  INITIAL_ARTICLES,
  INITIAL_DESTINATIONS,
  INITIAL_MANAGERS,
} from "../../data/mockData";
import { CategoryBadge, StatusBadge } from "../../components/admin/StatusBadge";

export default function AdminDashboardPage() {
  const activeDestinations = INITIAL_DESTINATIONS.filter(
    (d) => d.status === "Aktif"
  ).length;
  const publishedArticles = INITIAL_ARTICLES.filter(
    (a) => a.status === "Published"
  ).length;
  const totalManagers = INITIAL_MANAGERS.length;
  const pendingDestinations = INITIAL_DESTINATIONS.filter(
    (d) => d.status === "Draft"
  ).length;

  const kpis = [
    {
      label: "Total Destinasi Aktif",
      value: activeDestinations,
      icon: MapPin,
      accent: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Total Artikel Diterbitkan",
      value: publishedArticles,
      icon: FileText,
      accent: "bg-[#c5a059]/15 text-[#8a6a2b]",
    },
    {
      label: "Jumlah Pengelola Terdaftar",
      value: totalManagers,
      icon: Users,
      accent: "bg-sky-50 text-sky-700",
    },
    {
      label: "Destinasi Menunggu Persetujuan",
      value: pendingDestinations,
      icon: Clock,
      accent: "bg-amber-50 text-amber-700",
    },
  ];

  const recentDestinations = [...INITIAL_DESTINATIONS]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#1c1917]">
          Ringkasan Portal
        </h2>
        <p className="text-sm text-[#57534e]">
          Pantau aktivitas terbaru destinasi wisata, artikel, dan pengelola Kampoeng Batik Laweyan.
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white border border-[#e7e5e4] rounded-xl p-5 shadow-xs flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#78716c]">
                  {kpi.label}
                </p>
                <p className="font-serif text-3xl font-bold text-[#1c1917] mt-2">
                  {kpi.value}
                </p>
              </div>
              <div className={`p-2.5 rounded-lg ${kpi.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Destinations */}
      <div className="bg-white border border-[#e7e5e4] rounded-xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-[#e7e5e4] flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1c1917]">
              Destinasi Baru Ditambahkan &amp; Diperbarui
            </h3>
            <p className="text-xs text-[#78716c]">
              5 pembaruan terakhir di direktori wisata
            </p>
          </div>
          <Link
            href="/admin/destinations"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#8a6a2b] hover:text-[#1c1917]"
          >
            Kelola Semua <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-[#e7e5e4]">
          {recentDestinations.map((dest) => (
            <div
              key={dest.id}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#faf7f2]/60 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img
                  src={dest.images[0]}
                  alt={dest.name}
                  className="w-12 h-12 rounded-lg object-cover border border-[#e7e5e4]"
                />
                <div>
                  <h4 className="font-semibold text-sm text-[#1c1917]">
                    {dest.name}
                  </h4>
                  <p className="text-xs text-[#78716c]">
                    {dest.district} • Pengelola: {dest.managerName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <CategoryBadge category={dest.category} />
                <StatusBadge status={dest.status} />
                <span className="text-[11px] text-[#78716c] ml-1">
                  {dest.updatedAt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
