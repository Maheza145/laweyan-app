import {
  ArticleStatus,
  DestinationCategory,
  DestinationStatus,
  ManagerStatus,
} from "../../types/tourism";

type BadgeStatus = DestinationStatus | ArticleStatus | ManagerStatus;

interface StatusBadgeProps {
  status: BadgeStatus;
}

const STATUS_STYLES: Record<BadgeStatus, string> = {
  Aktif: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Draft: "bg-amber-50 text-amber-700 border-amber-200",
  "Tutup Sementara": "bg-rose-50 text-rose-700 border-rose-200",
  Nonaktif: "bg-stone-100 text-stone-600 border-stone-200",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_STYLES[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

const CATEGORY_STYLES: Record<DestinationCategory, string> = {
  Alam: "bg-teal-50 text-teal-700 border-teal-200",
  Kuliner: "bg-orange-50 text-orange-700 border-orange-200",
  Sejarah: "bg-[#c5a059]/15 text-[#8a6a2b] border-[#c5a059]/30",
};

export function CategoryBadge({ category }: { category: DestinationCategory }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded text-[11px] font-semibold border ${CATEGORY_STYLES[category]}`}
    >
      {category}
    </span>
  );
}
