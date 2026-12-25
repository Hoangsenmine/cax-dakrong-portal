"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, ExternalLink, FileText, Search } from "lucide-react";
import {
  PROCEDURE_DOMAINS,
  type ProcedureDomainKey,
  type ProcedureItem,
} from "@/data/procedures";

export function ProceduresClient({ procedures }: { procedures: ProcedureItem[] }) {
  const [domain, setDomain] = useState<ProcedureDomainKey>("ALL");
  const [query, setQuery] = useState("");

  const getCount = (key: ProcedureDomainKey) =>
    key === "ALL" ? procedures.length : procedures.filter((p) => p.domain === key).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return procedures.filter((p) => {
      const matchDomain = domain === "ALL" || p.domain === domain;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.domainLabel.toLowerCase().includes(q);
      return matchDomain && matchQ;
    });
  }, [procedures, domain, query]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Heading + Search */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-extrabold uppercase tracking-wide text-[#991b1b]">
            THỦ TỤC HÀNH CHÍNH TẠI CÔNG AN XÃ
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Tra cứu quy trình, hồ sơ, lệ phí và nộp thủ tục hành chính trực tuyến.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm thủ tục..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] shadow-sm outline-none focus:border-[#991b1b]"
          />
        </div>
      </div>

      {/* 5x2 Domain Filter Cards */}
      <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {PROCEDURE_DOMAINS.map((d) => {
          const count = getCount(d.key);
          const active = domain === d.key;
          return (
            <button
              key={d.key}
              type="button"
              onClick={() => setDomain(d.key)}
              className={`flex flex-col items-start justify-between rounded-xl border p-3.5 text-left transition ${
                active
                  ? "border-[#991b1b] bg-[#991b1b] text-white shadow-sm"
                  : "border-[#e5e7eb] bg-white text-[#1f2937] hover:border-[#991b1b] hover:bg-[#fef2f2]"
              }`}
            >
              <span className="line-clamp-2 text-[13px] font-bold leading-snug">{d.label}</span>
              <span
                className={`mt-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  active ? "bg-white/20 text-[#fde047]" : "bg-[#f3f4f6] text-[#4b5563]"
                }`}
              >
                {count} thủ tục
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Procedure Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white py-12 text-center text-sm text-[#6b7280]">
          Không tìm thấy thủ tục hành chính phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((proc) => (
            <article
              key={proc.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm transition hover:border-[#991b1b]/40 hover:shadow-md"
            >
              <div>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[11px] font-bold text-[#991b1b]">
                    <FileText className="h-3 w-3" />
                    {proc.domainLabel}
                  </span>
                  <span className="rounded-md bg-[#f3f4f6] px-2 py-0.5 text-[11px] font-semibold text-[#4b5563]">
                    Mã: {proc.code}
                  </span>
                </div>

                <h2 className="text-[17px] font-bold leading-snug text-[#111827]">
                  {proc.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#4b5563]">{proc.summary}</p>

                <div className="mt-4 space-y-1.5 rounded-xl border border-[#f3f4f6] bg-[#fafafa] p-3.5 text-[13px]">
                  <div>
                    <span className="font-semibold text-[#374151]">Thời hạn giải quyết:</span>{" "}
                    <span className="text-[#111827]">{proc.duration}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#374151]">Lệ phí:</span>{" "}
                    <span className="text-[#111827]">{proc.fee}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#374151]">Cơ quan thực hiện:</span>{" "}
                    <span className="text-[#111827]">{proc.agency}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href={`/thu-tuc-hanh-chinh/${proc.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#991b1b] hover:underline"
                >
                  <span>Xem hướng dẫn chi tiết</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <a
                  href={proc.onlineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
                >
                  <span>Nộp trực tuyến</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
