import Image from "next/image";
import Link from "next/link";
import { Store, Clock, ArrowUpRight } from "lucide-react";

export interface GeraiCardProps {
  name: string;
  category: string;
  desc: string;
  image: string;
  hours?: string;
  href?: string;
}

export default function GeraiCard({
  name,
  category,
  desc,
  image,
  hours,
  href = "/gerai",
}: GeraiCardProps) {
  return (
    <article className="group bg-white border border-[#e7e5e4] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      <div className="relative h-52 w-full overflow-hidden bg-[#f5f5f4]">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8b5a2b] mb-2">
          <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{category}</span>
        </div>
        <h3 className="font-serif text-xl text-[#1c1917] mb-2 leading-snug">
          {name}
        </h3>
        <p className="text-sm text-[#57534e] leading-relaxed line-clamp-3 flex-1">
          {desc}
        </p>
        {hours && (
          <div className="flex items-center gap-1.5 text-xs text-[#78716c] mt-3">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{hours}</span>
          </div>
        )}
        <div className="mt-4 pt-3 border-t border-[#e7e5e4]">
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#8b5a2b] hover:text-[#1c1917] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a059]/40 rounded px-1 py-0.5"
          >
            <span>Kunjungi Gerai</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
