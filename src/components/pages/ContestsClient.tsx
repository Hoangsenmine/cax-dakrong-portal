"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Calendar, ChevronRight, ExternalLink, Search, Trophy, X } from "lucide-react";
import type { ContestItem } from "@/data/contests";

export function ContestsClient({ contests }: { contests: ContestItem[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ContestItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contests.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.organizer.toLowerCase().includes(q)
    );
  }, [contests, query]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e5e7eb] pb-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold uppercase tracking-wide text-[#991b1b]">
            <Trophy className="h-6 w-6" />
            CUỘC THI TRỰC TUYẾN
          </h1>
          <p className="mt-1 text-sm text-[#4b5563]">
            Các cuộc thi tìm hiểu pháp luật, kỹ năng an toàn giao thông và an ninh mạng.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm cuộc thi..."
            className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] shadow-sm outline-none focus:border-[#991b1b]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e5e7eb] bg-white py-12 text-center text-sm text-[#6b7280]">
          Không tìm thấy cuộc thi phù hợp.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((contest) => (
            <article
              key={contest.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#f3f4f6]">
                <Image
                  src={contest.image}
                  alt={contest.title}
                  width={800}
                  height={450}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow ${
                    contest.status === "Đang diễn ra"
                      ? "bg-[#16a34a] text-white"
                      : "bg-[#f59e0b] text-white"
                  }`}
                >
                  {contest.status}
                </span>
                {contest.imageSource && (
                  <span className="absolute bottom-1.5 right-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white/95">
                    Nguồn: {contest.imageSource}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="line-clamp-2 text-[17px] font-bold leading-snug text-[#111827]">
                    {contest.title}
                  </h2>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#991b1b]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{contest.period}</span>
                  </div>
                  <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-[#4b5563]">
                    {contest.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3f4f6] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelected(contest)}
                    className="inline-flex items-center gap-0.5 text-sm font-bold text-[#991b1b] hover:underline"
                  >
                    <span>Xem chi tiết</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <a
                    href={contest.joinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#7f1d1d]"
                  >
                    <span>Tham gia cuộc thi</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#991b1b] px-5 py-3.5 text-white">
              <span className="text-sm font-bold uppercase text-[#fde047]">
                Thể lệ &amp; Thông tin cuộc thi
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <h2 className="text-lg font-extrabold text-[#111827]">{selected.title}</h2>
              <div className="rounded-xl bg-[#fafafa] p-3.5 text-xs text-[#374151]">
                <div>
                  <span className="font-semibold">Đơn vị tổ chức:</span> {selected.organizer}
                </div>
                <div className="mt-1">
                  <span className="font-semibold">Thời gian:</span> {selected.period}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#4b5563]">{selected.description}</p>
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase text-[#991b1b]">Thể lệ chính</h3>
                {selected.rules.map((r, i) => (
                  <p key={i} className="text-sm text-[#1f2937]">
                    • {r}
                  </p>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <a
                  href={selected.joinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#991b1b] px-4 py-2 text-sm font-bold text-white hover:bg-[#7f1d1d]"
                >
                  <span>Tham gia ngay</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl border border-[#e5e7eb] px-4 py-2 text-sm font-semibold text-[#374151] hover:bg-[#f3f4f6]"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
