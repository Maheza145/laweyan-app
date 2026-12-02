"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  MapPin,
  Map as MapIcon,
  FileText,
  Users,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/destinations", label: "Destinasi", icon: MapPin },
  { href: "/admin/map", label: "Peta Sebaran", icon: MapIcon },
  { href: "/admin/articles", label: "Artikel", icon: FileText },
  { href: "/admin/managers", label: "Pengelola", icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1c1917] flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-[#e7e5e4] flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          <div className="px-6 py-5 border-b border-[#e7e5e4] flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#1c1917] grid place-items-center text-[#c5a059] text-sm">
                ✦
              </span>
              <div>
                <b className="font-serif text-base tracking-wider block leading-tight text-[#1c1917]">
                  LAWEYAN
                </b>
                <small className="text-[10px] tracking-[0.2em] uppercase text-[#78716c] block">
                  Admin Portal
                </small>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-[#78716c]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#1c1917] text-[#c5a059]"
                      : "text-[#57534e] hover:bg-[#faf7f2] hover:text-[#1c1917]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#e7e5e4]">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#57534e] hover:bg-[#faf7f2] hover:text-[#1c1917] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Portal Utama
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#e7e5e4] px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#e7e5e4] text-[#1c1917]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <h1 className="font-serif text-lg font-bold text-[#1c1917]">
                Portal Direktori Wisata Laweyan
              </h1>
              <p className="text-xs text-[#78716c] hidden sm:block">
                Panel Manajemen Destinasi, Peta, Artikel &amp; Pengelola
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-[#1c1917]">
                Raden Mas Satria
              </p>
              <p className="text-[11px] text-[#78716c]">Super Admin</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#1c1917] text-[#c5a059] grid place-items-center text-xs font-bold">
              RS
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
