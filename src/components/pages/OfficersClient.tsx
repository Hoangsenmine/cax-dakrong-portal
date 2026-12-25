"use client";

import { useMemo, useState } from "react";
import { Phone, Search, Users } from "lucide-react";
import type { Officer } from "@/data/officers";

export function OfficersClient({
  hamlets,
  officers,
}: {
  hamlets: string[];
  officers: Officer[];
}) {
  const [selectedArea, setSelectedArea] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return officers.filter((o) => {
      const matchArea = selectedArea === "ALL" || o.area === selectedArea;
      const matchQ =
        !q ||
        o.fullName.toLowerCase().includes(q) ||
        o.division.toLowerCase().includes(q) ||
        o.position.toLowerCase().includes(q) ||
        o.area.toLowerCase().includes(q) ||
        o.note.toLowerCase().includes(q);
      return matchArea && matchQ;
    });
  }, [officers, selectedArea, query]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold uppercase tracking-wide text-[#991b1b]">
            <Users className="h-6 w-6" />
            DANH SÁCH CÁN BỘ, CHIẾN SĨ
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Dữ liệu được quản trị viên cập nhật trực tiếp tại trang quản trị{" "}
            <code className="rounded bg-[#f3f4f6] px-1.5 py-0.5 text-xs text-[#991b1b]">
              /admin
            </code>
            .
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên, bộ phận, thôn/bản hoặc lĩnh vực..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] shadow-sm outline-none focus:border-[#991b1b]"
          />
        </div>
      </div>

      {/* Hamlet Filter Chips */}
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm">
        <span className="mr-1 text-xs font-bold uppercase tracking-wide text-[#6b7280]">
          Lọc theo địa bàn:
        </span>
        <button
          type="button"
          onClick={() => setSelectedArea("ALL")}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedArea === "ALL"
              ? "bg-[#991b1b] text-white shadow-sm"
              : "bg-[#f3f4f6] text-[#374151] hover:bg-[#fef2f2] hover:text-[#991b1b]"
          }`}
        >
          Tất cả ({officers.length})
        </button>
        {hamlets.map((h) => (
          <button
            key={h}
            type="button"
            onClick={() => setSelectedArea(h)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedArea === h
                ? "bg-[#991b1b] text-white shadow-sm"
                : "bg-[#f3f4f6] text-[#374151] hover:bg-[#fef2f2] hover:text-[#991b1b]"
            }`}
          >
            {h}
          </button>
        ))}
      </div>

      {/* Directory Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#fecaca] bg-[#fef2f2] text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                <th className="w-14 px-4 py-3.5 text-center">STT</th>
                <th className="px-4 py-3.5">Họ và tên</th>
                <th className="px-4 py-3.5">Chức vụ</th>
                <th className="px-4 py-3.5">Bộ phận</th>
                <th className="w-40 px-4 py-3.5">Số điện thoại</th>
                <th className="px-4 py-3.5">Phụ trách / Ghi chú</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#6b7280]">
                    Không tìm thấy cán bộ phù hợp.
                  </td>
                </tr>
              ) : (
                filtered.map((o, idx) => (
                  <tr key={o.id} className="transition hover:bg-[#fafafa]">
                    <td className="px-4 py-3.5 text-center font-medium text-[#6b7280]">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#111827]">{o.fullName}</div>
                      <div className="text-xs text-[#6b7280]">{o.rank}</div>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#991b1b]">{o.position}</td>
                    <td className="px-4 py-3.5 text-[#374151]">{o.division}</td>
                    <td className="px-4 py-3.5">
                      <a
                        href={`tel:${o.phone.replace(/\D/g, "")}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1d4ed8] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {o.phone}
                      </a>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="mr-2 inline-block rounded-full bg-[#fefce8] px-2.5 py-0.5 text-[11px] font-bold text-[#854d0e]">
                        {o.area}
                      </span>
                      <span className="text-xs text-[#4b5563]">{o.note}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
