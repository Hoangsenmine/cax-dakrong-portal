"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Newspaper,
  Scale,
  Search,
  Trophy,
  Users,
  X,
} from "lucide-react";
import type { NewsArticle } from "@/data/news";
import type { ProcedureItem } from "@/data/procedures";
import type { LegalDocument } from "@/data/legalDocs";
import type { Officer } from "@/data/officers";
import type { ContestItem } from "@/data/contests";

interface SearchResults {
  news: NewsArticle[];
  procedures: ProcedureItem[];
  legalDocs: LegalDocument[];
  officers: Officer[];
  contests: ContestItem[];
  total: number;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setResults(null);
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && open) onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(null);
      setLoading(false);
      return;
    }
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const data = (await res.json()) as SearchResults;
        setResults(data);
      } catch {
        setResults(null);
      } finally {
        setLoading(false);
      }
    }, 200);
    return () => window.clearTimeout(timer);
  }, [query]);

  if (!open) return null;

  const normalized = query.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm toàn bộ website"
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e5e7eb] px-5 py-4">
          <h2 className="text-lg font-bold text-[#991b1b]">Tìm kiếm</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp tìm kiếm"
            className="rounded-lg p-1.5 text-[#6b7280] transition hover:bg-[#f3f4f6] hover:text-[#111827]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nhập từ khóa: tin tức, cư trú, căn cước, tên cán bộ, số hiệu văn bản..."
                className="w-full rounded-xl border-2 border-[#991b1b] bg-white py-2.5 pl-10 pr-4 text-sm text-[#111827] placeholder-[#9ca3af] outline-none focus:ring-2 focus:ring-[#991b1b]/20"
              />
            </div>
            <button
              type="button"
              disabled={!normalized}
              onClick={() => inputRef.current?.focus()}
              className="shrink-0 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#7f1d1d] disabled:cursor-not-allowed disabled:bg-[#d1d5db]"
            >
              Tìm kiếm
            </button>
          </div>

          {!normalized && (
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#6b7280]">
              <span>Gợi ý:</span>
              {["VNeID", "Cư trú", "Căn cước", "An ninh mạng", "Vùng Kho"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-full border border-[#e5e7eb] bg-[#f9fafb] px-3 py-1 font-medium text-[#374151] transition hover:border-[#991b1b] hover:bg-[#fef2f2] hover:text-[#991b1b]"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <p className="mt-5 text-center text-xs text-[#6b7280]">Đang tìm kiếm dữ liệu...</p>
          )}

          {!loading && results && (
            <div className="custom-scroll mt-5 max-h-[55vh] space-y-4 overflow-y-auto pr-1">
              {results.total === 0 ? (
                <p className="py-8 text-center text-sm text-[#6b7280]">
                  Không tìm thấy kết quả phù hợp cho &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <>
                  {results.news.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                        <Newspaper className="h-3.5 w-3.5" />
                        Tin tức ({results.news.length})
                      </h3>
                      <ul className="space-y-1.5">
                        {results.news.map((a) => (
                          <li key={a.slug}>
                            <Link
                              href={`/tin-tuc/${a.slug}`}
                              onClick={onClose}
                              className="block rounded-lg border border-[#e5e7eb] bg-[#fafafa] px-3 py-2 transition hover:border-[#991b1b]/50 hover:bg-[#fef2f2]"
                            >
                              <div className="text-sm font-medium text-[#111827]">{a.title}</div>
                              <div className="mt-0.5 text-xs text-[#6b7280]">{a.date}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {results.procedures.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                        <FileText className="h-3.5 w-3.5" />
                        Thủ tục hành chính ({results.procedures.length})
                      </h3>
                      <ul className="space-y-1.5">
                        {results.procedures.map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/thu-tuc-hanh-chinh/${p.slug}`}
                              onClick={onClose}
                              className="block rounded-lg border border-[#e5e7eb] bg-[#fafafa] px-3 py-2 transition hover:border-[#991b1b]/50 hover:bg-[#fef2f2]"
                            >
                              <div className="text-sm font-medium text-[#111827]">{p.title}</div>
                              <div className="mt-0.5 text-xs text-[#6b7280]">
                                Mã: {p.code} • {p.domainLabel}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {results.legalDocs.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                        <Scale className="h-3.5 w-3.5" />
                        Văn bản pháp luật ({results.legalDocs.length})
                      </h3>
                      <ul className="space-y-1.5">
                        {results.legalDocs.map((d) => (
                          <li key={d.id}>
                            <Link
                              href="/van-ban-phap-luat"
                              onClick={onClose}
                              className="block rounded-lg border border-[#e5e7eb] bg-[#fafafa] px-3 py-2 transition hover:border-[#991b1b]/50 hover:bg-[#fef2f2]"
                            >
                              <div className="text-sm font-medium text-[#111827]">
                                {d.number}: {d.title}
                              </div>
                              <div className="mt-0.5 text-xs text-[#6b7280]">{d.issuer}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {results.officers.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                        <Users className="h-3.5 w-3.5" />
                        Cán bộ, chiến sĩ ({results.officers.length})
                      </h3>
                      <ul className="space-y-1.5">
                        {results.officers.map((o) => (
                          <li key={o.id}>
                            <Link
                              href="/danh-sach-can-bo"
                              onClick={onClose}
                              className="block rounded-lg border border-[#e5e7eb] bg-[#fafafa] px-3 py-2 transition hover:border-[#991b1b]/50 hover:bg-[#fef2f2]"
                            >
                              <div className="text-sm font-medium text-[#111827]">
                                {o.rank} {o.fullName} — {o.position}
                              </div>
                              <div className="mt-0.5 text-xs text-[#6b7280]">
                                Phụ trách: {o.area} • {o.phone}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {results.contests.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#991b1b]">
                        <Trophy className="h-3.5 w-3.5" />
                        Cuộc thi trực tuyến ({results.contests.length})
                      </h3>
                      <ul className="space-y-1.5">
                        {results.contests.map((c) => (
                          <li key={c.id}>
                            <Link
                              href="/cuoc-thi"
                              onClick={onClose}
                              className="block rounded-lg border border-[#e5e7eb] bg-[#fafafa] px-3 py-2 transition hover:border-[#991b1b]/50 hover:bg-[#fef2f2]"
                            >
                              <div className="text-sm font-medium text-[#111827]">{c.title}</div>
                              <div className="mt-0.5 text-xs text-[#6b7280]">{c.period}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
