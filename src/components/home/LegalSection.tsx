import Link from "next/link";
import { ChevronRight, Scale } from "lucide-react";
import type { LegalDocument } from "@/data/legalDocs";

export function LegalSection({ docs }: { docs: LegalDocument[] }) {
  const recentDocs = docs.slice(0, 5);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#e5e7eb] px-5 py-4">
        <div className="relative flex items-center gap-2.5">
          <Scale className="h-5 w-5 text-[#991b1b]" />
          <h2 className="text-[15px] font-extrabold uppercase tracking-wide text-[#991b1b] sm:text-base">
            PHỔ BIẾN, GIÁO DỤC PHÁP LUẬT
          </h2>
          <span className="absolute -bottom-[17px] left-0 h-[3px] w-24 rounded-full bg-[#991b1b]" />
        </div>
        <Link
          href="/van-ban-phap-luat"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#991b1b] transition hover:text-[#7f1d1d] hover:underline sm:text-[13px]"
        >
          <span>Xem tất cả</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <ul className="divide-y divide-[#f3f4f6] px-5 py-2">
        {recentDocs.map((doc) => (
          <li key={doc.id}>
            <Link
              href="/van-ban-phap-luat"
              className="group flex items-start gap-3 py-3.5 transition hover:text-[#991b1b]"
            >
              <span className="mt-2 h-2 w-2 shrink-0 rounded-[2px] bg-[#dc2626]" />
              <div className="min-w-0 flex-1">
                <p className="text-[14.5px] font-semibold leading-snug text-[#111827] transition group-hover:text-[#991b1b]">
                  <span className="text-[#991b1b]">{doc.number}:</span> {doc.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#6b7280]">
                  <span>Ban hành: {doc.issuedDate}</span>
                  <span>•</span>
                  <span>Cơ quan: {doc.issuer}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      doc.status === "Đang có hiệu lực"
                        ? "bg-[#dcfce7] text-[#15803d]"
                        : "bg-[#fef3c7] text-[#b45309]"
                    }`}
                  >
                    {doc.status}
                  </span>
                </div>
              </div>
              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#9ca3af] transition group-hover:translate-x-0.5 group-hover:text-[#991b1b]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
